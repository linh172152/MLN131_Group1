# 📚 Hướng dẫn Setup AI Chatbox Gemini từ đầu đến cuối

Hướng dẫn chi tiết để tạo AI Chatbox sử dụng Gemini API cho bất kỳ dự án nào.

---

## 📋 Mục lục

1. [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
2. [Cài đặt dependencies](#cài-đặt-dependencies)
3. [Lấy API Key từ Google](#lấy-api-key-từ-google)
4. [Cấu hình file .env](#cấu-hình-file-env)
5. [Tạo cấu trúc code](#tạo-cấu-trúc-code)
6. [Code mẫu hoàn chỉnh](#code-mẫu-hoàn-chỉnh)
7. [Tích hợp vào ứng dụng](#tích-hợp-vào-ứng-dụng)
8. [Troubleshooting](#troubleshooting)
9. [Best Practices](#best-practices)

---

## 🖥️ Yêu cầu hệ thống

### Phần mềm cần thiết:

- **Node.js**: Phiên bản 18+ (khuyến nghị 20.19+ hoặc 22.12+)
- **npm**: Đi kèm với Node.js
- **Tài khoản Google**: Để lấy API key từ Google AI Studio

### Kiểm tra phiên bản:

```powershell
# Kiểm tra Node.js
node --version

# Kiểm tra npm
npm --version
```

---

## 📦 Cài đặt dependencies

### Bước 1: Cài đặt package Gemini

```powershell
npm install @google/generative-ai
```

### Bước 2: Kiểm tra package.json

Đảm bảo `package.json` có dependency:

```json
{
  "dependencies": {
    "@google/generative-ai": "^0.24.1"
  }
}
```

---

## 🔑 Lấy API Key từ Google

### Bước 1: Truy cập Google AI Studio

1. Mở trình duyệt và truy cập: **https://makersuite.google.com/app/apikey**
   - Hoặc truy cập: **https://aistudio.google.com/app/apikey**

2. Đăng nhập bằng tài khoản Google của bạn

### Bước 2: Tạo API Key mới

1. Trên trang **API Keys**, click nút **"Create API Key"** hoặc **"Get API key"**
2. Chọn project Google Cloud (hoặc tạo project mới nếu chưa có)
   - **Lưu ý**: Nên chọn project "Default Gemini Project" hoặc tạo project mới có Gemini API enabled
3. Google sẽ tạo và hiển thị API key cho bạn
4. **Copy API key** ngay lập tức (bạn sẽ không thể xem lại sau này)

### Bước 3: Lưu trữ API Key an toàn

- ⚠️ **QUAN TRỌNG**: API key này giống như mật khẩu, không được chia sẻ công khai
- Lưu API key ở nơi an toàn (password manager, notes riêng tư...)
- Mỗi thành viên trong team nên có API key riêng

---

## ⚙️ Cấu hình file .env

### Bước 1: Tạo file `.env`

Trong thư mục gốc của dự án (cùng cấp với `package.json`), tạo file mới tên `.env`:

```powershell
# Trong PowerShell
New-Item -Path .env -ItemType File
```

Hoặc tạo thủ công bằng text editor (Notepad++, VS Code, etc.).

### Bước 2: Thêm các biến môi trường vào file `.env`

**QUAN TRỌNG**: Copy chính xác nội dung sau vào file `.env` (mỗi biến một dòng):

```properties
# Gemini API Configuration
VITE_GEMINI_API_KEY=AIzaSyABA_tBLB9gCeRmapu9gqS0yN_VAunyoBM

# Chat Configuration (Optional)
VITE_MAX_TOKENS=1000
VITE_TEMPERATURE=0.7
VITE_MODEL_OPENAI=gpt-4o-mini
VITE_MODEL_GOOGLE=gemini-1.5-flash
```

**Lưu ý quan trọng**:
- ⚠️ **Mỗi biến phải nằm trên một dòng riêng**
- ⚠️ **Không có khoảng trắng trước và sau dấu `=`**
- ⚠️ **Không có dấu ngoặc kép `"` hoặc `'` bao quanh giá trị**
- ⚠️ **Thay `AIzaSyABA_tBLB9gCeRmapu9gqS0yN_VAunyoBM` bằng API key thật của bạn**

**Ví dụ đúng**:
```properties
VITE_GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_MAX_TOKENS=1000
```

**Ví dụ sai** (sẽ không hoạt động):
```properties
VITE_GEMINI_API_KEY = "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"  ❌ Có khoảng trắng và dấu ngoặc kép
VITE_GEMINI_API_KEY="AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"    ❌ Có dấu ngoặc kép
```

### Bước 3: Kiểm tra `.gitignore`

Đảm bảo file `.env` đã được thêm vào `.gitignore` để không commit lên Git:

```gitignore
# .gitignore
.env
.env.local
.env.*.local
```

### Bước 4: Khởi động lại dev server

1. Dừng server hiện tại (nếu đang chạy): Nhấn `Ctrl + C` trong terminal
2. Khởi động lại:

```powershell
npm run dev
```

**Lưu ý**: Vite chỉ đọc biến môi trường khi khởi động, nên bạn **PHẢI** khởi động lại server sau khi thêm/sửa file `.env`.

---

## 🏗️ Tạo cấu trúc code

### Cấu trúc thư mục đề xuất:

```
src/
├── config/
│   └── gemini.ts              # Cấu hình API key và system prompt
├── lib/
│   └── ai/
│       └── gemini.ts          # Wrapper sử dụng Google Generative AI SDK
└── pages/ (hoặc components/)
    └── ai.ts (hoặc ai.tsx)    # Component/page chính của AI Chatbot
```

---

## 💻 Code mẫu hoàn chỉnh

### 1. File `src/config/gemini.ts`

```typescript
// Gemini API Configuration
// Lấy API key từ: https://makersuite.google.com/app/apikey
export const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || ''

// System prompt - tùy chỉnh theo chủ đề của bạn
export const SYSTEM_PROMPT = `Bạn là AI Assistant chuyên về [CHỦ ĐỀ CỦA BẠN].

NHIỆM VỤ: Chỉ trả lời về [CHỦ ĐỀ]. Từ chối câu hỏi ngoài chủ đề. Trả lời bằng tiếng Việt, có ví dụ thực tế.

KIẾN THỨC CỐT LÕI:
1. [Điểm 1 về chủ đề]
2. [Điểm 2 về chủ đề]
3. [Điểm 3 về chủ đề]

Trả lời ngắn gọn (100-300 từ), chính xác, có ví dụ.`
```

### 2. File `src/lib/ai/gemini.ts`

```typescript
import { GoogleGenerativeAI } from '@google/generative-ai'

interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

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
    
    // Danh sách model để thử (theo thứ tự ưu tiên)
    const candidateModels = [
      model,
      'gemini-2.5-flash',
      'gemini-1.5-flash',
      'gemini-1.0',
      'text-bison-001'
    ]

    // Join tất cả messages thành prompt đơn giản
    // QUAN TRỌNG: Cách này đơn giản và hoạt động tốt nhất
    const prompt = messages.map(m => m.content).join('\n\n')

    let lastError: any = null
    for (const m of candidateModels) {
      try {
        console.debug(`Trying model ${m}`)
        const modelInstance = genAI.getGenerativeModel({ model: m })
        const result = await modelInstance.generateContent(prompt)
        const response = await result.response
        const text = response.text()
        if (text) return text
        lastError = new Error('Empty response')
      } catch (err: any) {
        // capture and continue to next candidate
        console.warn(`Model ${m} failed:`, err)
        lastError = err
        // If it's a 404/model-not-found error, continue to next model
        continue
      }
    }

    // If we get here, all candidate models failed
    console.error('All model attempts failed', lastError)
    throw lastError || new Error('No model produced a response')
  } catch (error) {
    console.error('Error calling Gemini API:', error)
    throw error
  }
}
```

**Lưu ý quan trọng về code này**:
- ✅ **Đơn giản**: Join tất cả messages thành một prompt, không tách system prompt riêng
- ✅ **Model stable**: Dùng `gemini-2.5-flash` thay vì experimental models
- ✅ **Fallback**: Tự động thử các model khác nếu model hiện tại lỗi
- ✅ **Không có retry phức tạp**: Chỉ thử model tiếp theo, không retry với delay

### 3. File `src/pages/ai.ts` (hoặc `ai.tsx` cho React)

**Cho Vanilla TypeScript (như dự án MLN131)**:

```typescript
import { GEMINI_API_KEY, SYSTEM_PROMPT } from '../config/gemini'
import { generateGeminiResponse } from '../lib/ai/gemini'

export function renderAIPage(): string {
  return `
    <div class="page-container">
      <h1 class="page-title">AI Chatbot</h1>
      <p class="page-subtitle">Hỏi đáp về [CHỦ ĐỀ CỦA BẠN]</p>
      
      <div class="chatbot-container">
        <div class="chat-messages" id="chat-messages">
          <div class="message bot">
            <strong>AI Assistant:</strong> Xin chào! Tôi là AI Chatbot hỗ trợ bạn tìm hiểu về [CHỦ ĐỀ]. 
            Bạn có thể hỏi tôi bất kỳ câu hỏi nào liên quan đến nội dung này.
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
    const saved = localStorage.getItem('ai-chat-history')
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
        localStorage.setItem('ai-chat-history', JSON.stringify(updatedHistory))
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
```

**Cho React (như dự án HCM202-Group3)**:

```tsx
import { useState, useRef } from 'react'
import { generateGeminiResponse } from '../lib/ai/gemini'

const AIChatbot = () => {
  const [messages, setMessages] = useState<Message[]>([])
  const [currentMessage, setCurrentMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || ''

  const sendMessage = async () => {
    if (!currentMessage.trim() || !apiKey) return

    const userMessage = currentMessage.trim()
    setCurrentMessage('')
    setIsTyping(true)

    // Add user message
    setMessages(prev => [...prev, { 
      id: Date.now().toString(), 
      text: userMessage, 
      isUser: true, 
      timestamp: new Date() 
    }])

    try {
      const messagesForAPI = [
        { role: 'system' as const, content: SYSTEM_PROMPT },
        ...messages.map(m => ({
          role: (m.isUser ? 'user' : 'assistant') as 'user' | 'assistant',
          content: m.text
        })),
        { role: 'user' as const, content: userMessage }
      ]

      const reply = await generateGeminiResponse(messagesForAPI, apiKey)

      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        text: reply, 
        isUser: false, 
        timestamp: new Date() 
      }])
    } catch (error: any) {
      setMessages(prev => [...prev, { 
        id: (Date.now() + 1).toString(), 
        text: `Lỗi: ${error.message || 'Không thể kết nối với AI'}`, 
        isUser: false, 
        timestamp: new Date() 
      }])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="chatbot-container">
      {/* UI của chatbox */}
    </div>
  )
}

export default AIChatbot
```

---

## 🔗 Tích hợp vào ứng dụng

### Cho Vanilla TypeScript (SPA):

Trong file routing chính (ví dụ: `src/main.ts`):

```typescript
import { renderAIPage, initChatbot } from './pages/ai'

// Trong hàm routing
case 'ai':
  import('./pages/ai').then(module => {
    mainContent.innerHTML = module.renderAIPage()
    requestAnimationFrame(() => {
      module.initChatbot()
    })
  })
  break
```

### Cho React:

```tsx
import AIChatbot from './components/AIChatbot'

function App() {
  return (
    <div>
      {/* Các component khác */}
      <AIChatbot />
    </div>
  )
}
```

---

## 🔧 Troubleshooting

### ❌ Lỗi: "API key không hợp lệ hoặc thiếu"

**Nguyên nhân**:
- File `.env` chưa được tạo
- API key chưa được thêm vào `.env`
- Format file `.env` không đúng (có khoảng trắng, dấu ngoặc kép)
- Server chưa được khởi động lại sau khi thêm `.env`

**Giải pháp**:
1. Kiểm tra file `.env` có tồn tại trong thư mục gốc không
2. Kiểm tra nội dung file `.env` có đúng format: `VITE_GEMINI_API_KEY=your_key` (không có khoảng trắng, không có dấu ngoặc kép)
3. Đảm bảo mỗi biến nằm trên một dòng riêng
4. Khởi động lại server: `Ctrl + C` rồi `npm run dev`
5. Refresh trình duyệt (F5)

### ❌ Lỗi: "429 Too Many Requests" hoặc "Quota exceeded"

**Nguyên nhân**:
- Đã vượt quá giới hạn free tier (rate limit)
- Gửi quá nhiều requests trong thời gian ngắn

**Giải pháp**:
1. Đợi 30-60 giây rồi thử lại
2. Kiểm tra quota tại: https://ai.dev/usage?tab=rate-limit
3. Đợi 5-10 phút rồi thử lại
4. Nếu cần, nạp credit vào Google Cloud để có quota cao hơn
5. Hoặc đợi đến ngày mai (free tier reset hàng ngày)

### ❌ Lỗi: "Model not found" hoặc "404"

**Nguyên nhân**:
- Model được chỉ định không tồn tại hoặc không khả dụng

**Giải pháp**:
- Code đã có cơ chế fallback tự động, sẽ thử các model khác
- Nếu vẫn lỗi, kiểm tra API key có quyền truy cập Gemini API không
- Thử đổi model mặc định trong code từ `gemini-2.5-flash` sang `gemini-1.5-flash`

### ❌ AI không trả lời hoặc trả lời sai

**Nguyên nhân**:
- System prompt chưa rõ ràng
- Câu hỏi ngoài phạm vi (off-topic)
- API key không hợp lệ

**Giải pháp**:
1. Kiểm tra và cải thiện system prompt trong `src/config/gemini.ts`
2. Kiểm tra câu hỏi có liên quan đến chủ đề không
3. Xem Console để kiểm tra lỗi API

---

## ✅ Best Practices

### 1. Code đơn giản là tốt nhất

- ✅ **Nên**: Join tất cả messages thành một prompt đơn giản
- ❌ **Không nên**: Tách system prompt riêng với `systemInstruction` (có thể gây vấn đề)

### 2. Dùng model stable

- ✅ **Nên**: Dùng `gemini-2.5-flash` hoặc `gemini-1.5-flash`
- ❌ **Không nên**: Dùng experimental models như `gemini-2.0-flash-exp`

### 3. Fallback models

- ✅ **Nên**: Có danh sách fallback models để tự động thử khi model chính lỗi
- ❌ **Không nên**: Chỉ dùng một model duy nhất

### 4. Error handling

- ✅ **Nên**: Hiển thị thông báo lỗi rõ ràng cho người dùng
- ✅ **Nên**: Log lỗi ra console để debug
- ❌ **Không nên**: Throw error mà không xử lý

### 5. Conversation history

- ✅ **Nên**: Lưu conversation history vào localStorage
- ✅ **Nên**: Giới hạn số lượng messages (ví dụ: 20 messages cuối)
- ❌ **Không nên**: Lưu quá nhiều messages (có thể vượt token limit)

### 6. Bảo mật

- ✅ **Nên**: Thêm `.env` vào `.gitignore`
- ✅ **Nên**: Mỗi developer có API key riêng
- ❌ **Không nên**: Commit file `.env` lên Git
- ❌ **Không nên**: Hardcode API key trong code

---

## 📝 Checklist Setup

### Setup nhanh (TL;DR):

1. ✅ Cài đặt: `npm install @google/generative-ai`
2. ✅ Lấy API key: https://makersuite.google.com/app/apikey
3. ✅ Tạo file `.env` với nội dung:
   ```properties
   VITE_GEMINI_API_KEY=your_api_key_here
   VITE_MAX_TOKENS=1000
   VITE_TEMPERATURE=0.7
   VITE_MODEL_OPENAI=gpt-4o-mini
   VITE_MODEL_GOOGLE=gemini-1.5-flash
   ```
4. ✅ Tạo các file code: `config/gemini.ts`, `lib/ai/gemini.ts`, `pages/ai.ts`
5. ✅ Copy code mẫu vào các file
6. ✅ Tích hợp vào ứng dụng
7. ✅ Chạy: `npm run dev`
8. ✅ Test: Mở chatbox và hỏi thử

### Checklist hoàn chỉnh:

- [ ] Node.js 18+ đã cài đặt
- [ ] `npm install @google/generative-ai` đã chạy thành công
- [ ] API key đã lấy từ Google AI Studio
- [ ] File `.env` đã tạo với đúng format (không có khoảng trắng, không có dấu ngoặc kép)
- [ ] File `.env` có đầy đủ các biến:
  - [ ] `VITE_GEMINI_API_KEY=your_key`
  - [ ] `VITE_MAX_TOKENS=1000`
  - [ ] `VITE_TEMPERATURE=0.7`
  - [ ] `VITE_MODEL_OPENAI=gpt-4o-mini`
  - [ ] `VITE_MODEL_GOOGLE=gemini-1.5-flash`
- [ ] `.env` đã được thêm vào `.gitignore`
- [ ] File `src/config/gemini.ts` đã tạo với API key và system prompt
- [ ] File `src/lib/ai/gemini.ts` đã tạo với code wrapper
- [ ] File `src/pages/ai.ts` (hoặc component) đã tạo với UI và logic
- [ ] Đã tích hợp vào ứng dụng (routing hoặc import component)
- [ ] Dev server đã khởi động lại sau khi thêm `.env`
- [ ] Chatbox hiển thị và hoạt động
- [ ] Test câu hỏi thành công
- [ ] Không có lỗi trong Console (F12)

---

## 🎯 Tóm tắt các điểm quan trọng

### 1. File .env - Format chính xác

```properties
# ✅ ĐÚNG - Mỗi biến một dòng, không có khoảng trắng, không có dấu ngoặc kép
VITE_GEMINI_API_KEY=AIzaSyABA_tBLB9gCeRmapu9gqS0yN_VAunyoBM
VITE_MAX_TOKENS=1000
VITE_TEMPERATURE=0.7
VITE_MODEL_OPENAI=gpt-4o-mini
VITE_MODEL_GOOGLE=gemini-1.5-flash
```

### 2. Code đơn giản - Join messages

```typescript
// ✅ ĐÚNG - Đơn giản, hoạt động tốt
const prompt = messages.map(m => m.content).join('\n\n')
const modelInstance = genAI.getGenerativeModel({ model: m })
const result = await modelInstance.generateContent(prompt)
```

### 3. Model stable - Dùng gemini-2.5-flash

```typescript
// ✅ ĐÚNG - Model stable
model: string = 'gemini-2.5-flash'
```

### 4. Fallback models - Tự động thử model khác

```typescript
// ✅ ĐÚNG - Có fallback
const candidateModels = [
  model,
  'gemini-2.5-flash',
  'gemini-1.5-flash',
  'gemini-1.5-pro',
  'gemini-pro'
]
```

---

## 📞 Hỗ trợ

Nếu gặp vấn đề không giải quyết được:

1. Kiểm tra lại các bước trong hướng dẫn
2. Xem Console (F12) để tìm lỗi cụ thể
3. Kiểm tra file `.env` và API key (format đúng, không có khoảng trắng)
4. Thử tạo API key mới từ project "Default Gemini Project"
5. Kiểm tra quota tại: https://ai.dev/usage?tab=rate-limit
6. Đảm bảo đã restart server sau khi thêm/sửa `.env`

---

## 🎉 Hoàn thành!

Chúc mừng! Bạn đã setup thành công AI Chatbox Gemini. Bây giờ bạn có thể:

- ✅ Chat với AI về chủ đề của bạn
- ✅ Xem lịch sử conversation (lưu trong localStorage)
- ✅ Tận hưởng trải nghiệm tương tác với AI

**Happy coding! 🚀**

---

## 📌 Lưu ý cuối cùng

**QUAN TRỌNG**: 
- File `.env` phải có format chính xác như trên
- Mỗi biến một dòng, không có khoảng trắng, không có dấu ngoặc kép
- Thay API key mẫu bằng API key thật của bạn
- Luôn restart server sau khi thêm/sửa `.env`

**Code đơn giản là tốt nhất** - Đừng làm phức tạp không cần thiết!

