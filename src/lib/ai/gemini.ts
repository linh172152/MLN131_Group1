import { GoogleGenerativeAI } from '@google/generative-ai'

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

// Lưu model đã hoạt động để dùng lại
let cachedWorkingModel: string | null = null

export async function generateGeminiResponse(
  messages: ChatMessage[],
  apiKey: string,
  model: string = 'gemini-2.5-flash'
): Promise<string> {
  if (!apiKey) {
    throw new Error('Missing API key')
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey)
    
    // Join tất cả messages thành prompt đơn giản (giống dự án cũ)
    const prompt = messages.map(m => m.content).join('\n\n')

    // Nếu đã có model hoạt động, ưu tiên dùng model đó
    if (cachedWorkingModel) {
      try {
        console.debug(`Using cached working model: ${cachedWorkingModel}`)
        const modelInstance = genAI.getGenerativeModel({ model: cachedWorkingModel })
        const result = await modelInstance.generateContent(prompt)
        const response = await result.response
        const text = response.text()
        if (text) return text
        // Nếu không có text, throw error
        throw new Error('Empty response from cached model')
      } catch (err: any) {
        // Nếu là 503 (overloaded) hoặc 429 (rate limit), thử model khác tạm thời
        // Nhưng không reset cache (giữ cache để lần sau vẫn dùng model này)
        if (err.message?.includes('503') || err.message?.includes('overloaded') || 
            err.message?.includes('429') || err.message?.includes('quota')) {
          console.warn(`Cached model ${cachedWorkingModel} is overloaded/rate limited, trying fallback models temporarily`)
          // Không reset cache, chỉ thử model khác tạm thời
        } else {
          // Nếu là lỗi khác (404, etc.), throw error
          throw err
        }
      }
    }

    // Nếu chưa có cached model hoặc cached model bị 503/429, thử các model theo thứ tự
    // Chỉ giữ các model đang hoạt động (đã loại bỏ gemini-pro và gemini-1.0 vì 404)
    const candidateModels = [
      model,
      'gemini-2.5-flash',
      'gemini-1.5-flash',
      'gemini-1.0',
      'text-bison-001'
    ]
    
    // Nếu có cached model và đang thử fallback (do 503/429), loại bỏ cached model khỏi danh sách
    // để tránh thử lại cached model đã bị overloaded
    const modelsToTry = cachedWorkingModel 
      ? candidateModels.filter(m => m !== cachedWorkingModel)
      : candidateModels

    let lastError: any = null
    for (const m of modelsToTry) {
      try {
        console.debug(`Trying model ${m}`)
        const modelInstance = genAI.getGenerativeModel({ model: m })
        const result = await modelInstance.generateContent(prompt)
        const response = await result.response
        const text = response.text()
        if (text) {
          // Chỉ lưu model mới nếu chưa có cached model
          // Nếu đã có cached model (đang thử fallback do 503), không thay đổi cache
          if (!cachedWorkingModel) {
            cachedWorkingModel = m
            console.debug(`Model ${m} works! Caching for next time.`)
          } else {
            console.debug(`Fallback model ${m} works! But keeping cached model ${cachedWorkingModel} for next time.`)
          }
          return text
        }
        lastError = new Error('Empty response')
      } catch (err: any) {
        // capture and continue to next candidate
        console.warn(`Model ${m} failed:`, err)
        lastError = err
        // Nếu là 429 (rate limit), throw ngay để user biết
        if (err.message?.includes('429') || err.message?.includes('quota') || err.message?.includes('Quota exceeded')) {
          throw err
        }
        // If it's a 404/model-not-found error, continue to next model
        continue
      }
    }

    // If we get here, all candidate models failed
    console.error('All model attempts failed', lastError)
    
    // Nếu tất cả models đều fail, reset cache
    cachedWorkingModel = null
    
    throw lastError || new Error('No model produced a response')
  } catch (error) {
    throw error
  }
}

