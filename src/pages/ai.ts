import { GEMINI_API_KEY, SYSTEM_PROMPT } from '../config/gemini'
import { generateGeminiResponse } from '../lib/ai/gemini'

export function renderAIPage(): string {
  return `
    <div class="page-container">
      <h1 class="page-title">AI Chatbot</h1>
      <p class="page-subtitle">Hỏi đáp về nội dung bài học MLN131 - Group 1</p>
      
      <div class="chatbot-container">
        <div class="chat-messages" id="chat-messages">
          <div class="message bot">
            <strong>AI Assistant:</strong> Xin chào! Tôi là AI Chatbot hỗ trợ bạn tìm hiểu về vấn đề gia đình trong thời kỳ quá độ lên CNXH. 
            Bạn có thể hỏi tôi bất kỳ câu hỏi nào liên quan đến nội dung bài học. Ví dụ: "Gia đình là gì?", "Các vấn đề chính của gia đình hiện nay?", 
            "Làm thế nào giải quyết mâu thuẫn giữa truyền thống và hiện đại?", "Bình đẳng giới có đồng nghĩa với bình đẳng vai trò không?"...
          </div>
        </div>
        <div class="chat-input-container">
          <input type="text" class="chat-input" id="chat-input" placeholder="Nhập câu hỏi của bạn..." />
          <button class="send-btn" id="send-btn">Gửi</button>
        </div>
        <div id="api-key-warning" style="display: none; margin-top: 1rem; padding: 1rem; background: #fff3cd; border: 2px solid #ffc107; border-radius: 8px; color: #856404;">
          <strong>⚠️ Lưu ý:</strong> Vui lòng thêm API key của Gemini vào file <code>.env</code> với tên <code>VITE_GEMINI_API_KEY</code> để sử dụng AI Chatbot. 
          Lấy API key tại: <a href="https://makersuite.google.com/app/apikey" target="_blank" style="color: #0066cc;">https://makersuite.google.com/app/apikey</a>
        </div>
      </div>
    </div>
  `
}

export function initChatbot() {
  const chatInput = document.getElementById('chat-input') as HTMLInputElement
  const sendBtn = document.getElementById('send-btn') as HTMLButtonElement
  const chatMessages = document.getElementById('chat-messages')!
  const apiKeyWarning = document.getElementById('api-key-warning')!

  // Check API key
  if (!GEMINI_API_KEY) {
    apiKeyWarning.style.display = 'block'
  }

  // Conversation history để duy trì ngữ cảnh
  let conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }> = []
  
  // Load conversation history from localStorage
  try {
    const saved = localStorage.getItem('mln131-ai-chat-history')
    if (saved) {
      conversationHistory = JSON.parse(saved)
    }
  } catch (e) {
    console.warn('Could not load chat history:', e)
  }

  function addMessage(text: string, isUser: boolean) {
    const messageDiv = document.createElement('div')
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`
    messageDiv.innerHTML = isUser ? text : `<strong>AI Assistant:</strong> ${text}`
    chatMessages.appendChild(messageDiv)
    chatMessages.scrollTop = chatMessages.scrollHeight
  }

  function addLoadingMessage() {
    const loadingDiv = document.createElement('div')
    loadingDiv.className = 'message bot'
    loadingDiv.id = 'loading-message'
    loadingDiv.innerHTML = '<strong>AI Assistant:</strong> <span class="loading-dots">Đang suy nghĩ</span>'
    chatMessages.appendChild(loadingDiv)
    chatMessages.scrollTop = chatMessages.scrollHeight
  }

  function removeLoadingMessage() {
    const loadingMsg = document.getElementById('loading-message')
    if (loadingMsg) {
      loadingMsg.remove()
    }
  }

  async function sendMessage() {
    const question = chatInput.value.trim()
    if (!question) return

    addMessage(question, true)
    chatInput.value = ''
    sendBtn.disabled = true
    sendBtn.textContent = 'Đang gửi...'

    // Check if API key is available
    if (!GEMINI_API_KEY) {
      addMessage('Vui lòng cấu hình API key của Gemini để sử dụng tính năng này. Xem hướng dẫn ở phía dưới.', false)
      sendBtn.disabled = false
      sendBtn.textContent = 'Gửi'
      return
    }

    addLoadingMessage()

    try {
    // Check if API key is available
    if (!GEMINI_API_KEY || GEMINI_API_KEY.trim() === '') {
      throw new Error('API key không tồn tại. Vui lòng cấu hình VITE_GEMINI_API_KEY trong file .env')
    }

      // Build messages array with system prompt and conversation history
      const messages = [
        {
          role: 'system' as const,
          content: SYSTEM_PROMPT
        },
        // Add conversation history
        ...conversationHistory.map(msg => ({
          role: msg.role as 'user' | 'assistant',
          content: msg.content
        })),
        // Add current message
        {
          role: 'user' as const,
          content: question
        }
      ]

      // Generate response using Gemini
      const reply = await generateGeminiResponse(messages, GEMINI_API_KEY)

      // Update conversation history
      const updatedHistory = [
        ...conversationHistory,
        { role: 'user' as const, content: question },
        { role: 'assistant' as const, content: reply }
      ]

      // Keep only last 10 exchanges to prevent context from getting too long
      if (updatedHistory.length > 20) {
        updatedHistory.splice(0, updatedHistory.length - 20)
      }

      // Save to localStorage
      try {
        localStorage.setItem('mln131-ai-chat-history', JSON.stringify(updatedHistory))
      } catch (e) {
        console.warn('Could not save chat history:', e)
      }

      conversationHistory = updatedHistory

      removeLoadingMessage()
      addMessage(reply, false)
    } catch (error: any) {
      removeLoadingMessage()
      console.error('Error calling Gemini API:', error)
      
      let errorMessage = 'Xin lỗi, có lỗi xảy ra khi gọi AI. '
      
      // Xử lý lỗi quota (429)
      if (error.message?.includes('429') || error.message?.includes('quota') || error.message?.includes('Quota exceeded')) {
        const retryMatch = error.message?.match(/Please retry in ([\d.]+)s/)
        const retrySeconds = retryMatch ? Math.ceil(parseFloat(retryMatch[1])) : 0
        
        errorMessage = `⚠️ API đã vượt quá quota (giới hạn miễn phí). `
        if (retrySeconds > 0) {
          errorMessage += `Vui lòng thử lại sau ${retrySeconds} giây. `
          errorMessage += `Hoặc kiểm tra quota tại: https://ai.dev/usage?tab=rate-limit`
        } else {
          errorMessage += `Vui lòng kiểm tra quota tại: https://ai.dev/usage?tab=rate-limit`
        }
        errorMessage += `\n\n💡 Lưu ý: Free tier có giới hạn số request mỗi phút. Bạn có thể:`
        errorMessage += `\n- Đợi một chút rồi thử lại`
        errorMessage += `\n- Nâng cấp lên paid plan để có quota cao hơn`
        errorMessage += `\n- Kiểm tra usage tại: https://ai.dev/usage`
      } else if (error.message?.includes('404') || error.message?.includes('not found')) {
        errorMessage = `⚠️ Không tìm thấy model (404).\n\n`
        errorMessage += `💡 Có thể do:\n`
        errorMessage += `- API key không có quyền truy cập các model\n`
        errorMessage += `- Hoặc đã vượt quá quota (free tier có giới hạn rất thấp)\n\n`
        errorMessage += `🔧 Giải pháp:\n`
        errorMessage += `1. Đợi 5-10 phút rồi thử lại (có thể là rate limit)\n`
        errorMessage += `2. Kiểm tra quota tại: https://ai.dev/usage?tab=rate-limit\n`
        errorMessage += `3. Tạo API key mới từ project "Default Gemini Project"\n`
        errorMessage += `4. Hoặc đợi đến ngày mai (free tier reset hàng ngày)`
      } else if (error.message?.includes('API_KEY') || error.message?.includes('401')) {
        errorMessage += 'Vui lòng kiểm tra API key của bạn.'
      } else {
        errorMessage += `Lỗi: ${error.message || 'Vui lòng thử lại sau.'}`
      }
      
      addMessage(errorMessage, false)
    } finally {
      sendBtn.disabled = false
      sendBtn.textContent = 'Gửi'
    }
  }

  sendBtn.addEventListener('click', sendMessage)
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !sendBtn.disabled) {
      sendMessage()
    }
  })
}
