// Quiz data
const quizData = [
  {
    question: "Gia đình được coi là gì trong xã hội?",
    options: [
      "Tế bào của xã hội",
      "Đơn vị kinh tế nhỏ nhất",
      "Tổ chức chính trị cơ sở",
      "Đơn vị hành chính"
    ],
    correct: 0
  },
  {
    question: "Trong thời kỳ quá độ lên CNXH, xu hướng nào đang diễn ra với cấu trúc gia đình?",
    options: [
      "Gia đình đa thế hệ tăng lên",
      "Gia đình hạt nhân hóa",
      "Gia đình mở rộng phát triển",
      "Không có thay đổi"
    ],
    correct: 1
  },
  {
    question: "Chức năng nào của gia đình đang bị suy giảm do áp lực kinh tế?",
    options: [
      "Chức năng sinh sản",
      "Chức năng tâm lý - tình cảm",
      "Chức năng kinh tế",
      "Tất cả các chức năng"
    ],
    correct: 1
  },
  {
    question: "Nguyên nhân khách quan nào ảnh hưởng đến gia đình trong thời kỳ quá độ?",
    options: [
      "Công nghiệp hóa, hiện đại hóa",
      "Kinh tế thị trường",
      "Hội nhập quốc tế",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Giá trị truyền thống nào của gia đình Việt Nam cần được phát huy?",
    options: [
      "Hiếu thảo",
      "Tôn trọng người già",
      "Đoàn kết gia đình",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Tập quán lạc hậu nào cần được loại bỏ?",
    options: [
      "Trọng nam khinh nữ",
      "Bạo lực gia đình",
      "Tư tưởng gia trưởng cực đoan",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Bình đẳng giới có đồng nghĩa với bình đẳng vai trò trong gia đình không?",
    options: [
      "Hoàn toàn đồng nghĩa",
      "Không hoàn toàn đồng nghĩa",
      "Không liên quan",
      "Tùy từng trường hợp"
    ],
    correct: 1
  },
  {
    question: "Bình đẳng giới là gì?",
    options: [
      "Nam và nữ làm giống hệt nhau mọi việc",
      "Nam và nữ có quyền, cơ hội, trách nhiệm ngang nhau",
      "Chỉ áp dụng trong gia đình",
      "Chỉ áp dụng trong công việc"
    ],
    correct: 1
  },
  {
    question: "Gia đình mới trong thời kỳ quá độ cần có đặc điểm gì?",
    options: [
      "Dân chủ",
      "Bình đẳng",
      "Tiến bộ và hạnh phúc",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Vai trò của Nhà nước trong việc giải quyết vấn đề gia đình là gì?",
    options: [
      "Hoàn thiện pháp luật về gia đình",
      "Xây dựng chương trình hỗ trợ",
      "Tuyên truyền, giáo dục",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Tỷ lệ ly hôn tăng cao phản ánh điều gì?",
    options: [
      "Sự thay đổi trong quan niệm về hôn nhân",
      "Sự suy giảm đạo đức xã hội",
      "Chính sách pháp luật không phù hợp",
      "Kinh tế phát triển"
    ],
    correct: 0
  },
  {
    question: "Khoảng cách thế hệ trong gia đình hiện nay chủ yếu do đâu?",
    options: [
      "Sự khác biệt về tuổi tác",
      "Sự khác biệt về văn hóa và công nghệ",
      "Sự khác biệt về trình độ học vấn",
      "Sự khác biệt về thu nhập"
    ],
    correct: 1
  },
  {
    question: "Chức năng giáo dục của gia đình đang bị ảnh hưởng như thế nào?",
    options: [
      "Được tăng cường",
      "Bị chuyển giao cho nhà trường và xã hội",
      "Không thay đổi",
      "Bị loại bỏ hoàn toàn"
    ],
    correct: 1
  },
  {
    question: "Giá trị nào của thời đại cần được tiếp thu có chọn lọc?",
    options: [
      "Bình đẳng giới",
      "Dân chủ trong gia đình",
      "Tôn trọng quyền trẻ em",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Vấn đề nào không phải là vấn đề của gia đình trong thời kỳ quá độ?",
    options: [
      "Cấu trúc gia đình thay đổi",
      "Chức năng gia đình biến đổi",
      "Gia đình không còn tồn tại",
      "Quan hệ gia đình phức tạp hơn"
    ],
    correct: 2
  },
  {
    question: "Giải pháp nào không thuộc về phía gia đình?",
    options: [
      "Nâng cao nhận thức về vai trò",
      "Xây dựng mối quan hệ dựa trên tôn trọng",
      "Hoàn thiện hệ thống pháp luật",
      "Duy trì giá trị tốt đẹp"
    ],
    correct: 2
  },
  {
    question: "Gia đình hạt nhân là gia đình có bao nhiêu thế hệ?",
    options: [
      "1 thế hệ",
      "2 thế hệ",
      "3 thế hệ trở lên",
      "Không xác định"
    ],
    correct: 1
  },
  {
    question: "Yếu tố nào không phải là nguyên nhân chủ quan của vấn đề gia đình?",
    options: [
      "Nhận thức chưa đầy đủ",
      "Thiếu kỹ năng xây dựng gia đình",
      "Công nghiệp hóa, hiện đại hóa",
      "Chưa chuẩn bị tốt về tâm lý"
    ],
    correct: 2
  },
  {
    question: "Mục tiêu xây dựng gia đình trong thời kỳ quá độ là gì?",
    options: [
      "Gia đình no ấm",
      "Gia đình bình đẳng, tiến bộ",
      "Gia đình hạnh phúc",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    question: "Quá trình giải quyết mâu thuẫn giữa truyền thống và hiện đại là quá trình như thế nào?",
    options: [
      "Ngắn hạn",
      "Dài hạn, đòi hỏi nỗ lực",
      "Tự động",
      "Không cần thiết"
    ],
    correct: 1
  }
]

export function renderQuizPage(): string {
  return `
    <div class="page-container">
      <h1 class="page-title">Quiz kiểm tra kiến thức</h1>
      <p class="page-subtitle">20 câu hỏi về vấn đề gia đình trong thời kỳ quá độ lên CNXH</p>
      
      <div class="quiz-container" id="quiz-container">
        <!-- Câu hỏi sẽ được render động -->
      </div>

      <div class="quiz-actions" id="quiz-actions">
        <button class="btn btn-secondary" id="prev-question" style="display: none;">Câu trước</button>
        <button class="btn btn-primary" id="next-question" style="display: none;">Câu tiếp theo</button>
        <button class="btn btn-primary" id="submit-quiz" style="display: none;">Nộp bài</button>
        <button class="btn btn-secondary" id="reset-quiz" style="display: none;">Làm lại</button>
      </div>

      <div id="quiz-result"></div>
    </div>
  `
}

export function initQuiz() {
  const quizContainer = document.getElementById('quiz-container')!
  const prevBtn = document.getElementById('prev-question')!
  const nextBtn = document.getElementById('next-question')!
  const submitBtn = document.getElementById('submit-quiz')!
  const resetBtn = document.getElementById('reset-quiz')!
  
  let currentQuestionIndex = 0
  let selectedAnswers: number[] = new Array(quizData.length).fill(-1)
  let quizSubmitted = false

  function renderQuestion(index: number) {
    const question = quizData[index]
    const selectedAnswer = selectedAnswers[index]
    
    quizContainer.innerHTML = `
      <div class="question-card" data-question="${index}">
        <div class="question-number">Câu ${index + 1}/${quizData.length}</div>
        <div class="question-text">${question.question}</div>
        <ul class="options">
          ${question.options.map((option, optIndex) => `
            <li class="option ${selectedAnswer === optIndex ? 'selected' : ''}" 
                data-option="${optIndex}">${option}</li>
          `).join('')}
        </ul>
      </div>
    `

    // Attach event listeners to options
    const options = quizContainer.querySelectorAll('.option')
    options.forEach(option => {
      option.addEventListener('click', function(this: HTMLElement) {
        if (quizSubmitted) return
        
        const optionIndex = parseInt(this.getAttribute('data-option')!)
        selectedAnswers[index] = optionIndex
        
        // Update UI
        options.forEach((opt: Element) => {
          opt.classList.remove('selected')
        })
        this.classList.add('selected')
        
        // Auto enable next button after selection
        if (index < quizData.length - 1) {
          nextBtn.style.display = 'block'
        } else {
          submitBtn.style.display = 'block'
        }
      })
    })

    // Update navigation buttons
    prevBtn.style.display = index > 0 ? 'block' : 'none'
    nextBtn.style.display = (index < quizData.length - 1 && selectedAnswer !== -1) ? 'block' : 'none'
    submitBtn.style.display = (index === quizData.length - 1 && selectedAnswer !== -1) ? 'block' : 'none'
  }

  function showNextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
      currentQuestionIndex++
      renderQuestion(currentQuestionIndex)
    }
  }

  function showPrevQuestion() {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--
      renderQuestion(currentQuestionIndex)
    }
  }

  function submitQuiz() {
    if (quizSubmitted) return
    
    // Check if all questions answered
    if (selectedAnswers.some(ans => ans === -1)) {
      alert('Vui lòng trả lời tất cả các câu hỏi!')
      return
    }

    quizSubmitted = true
    let score = 0
    
    // Calculate score
    quizData.forEach((q, index) => {
      if (selectedAnswers[index] === q.correct) {
        score++
      }
    })

    // Show result card
    const resultDiv = document.getElementById('quiz-result')!
    const percentage = (score / quizData.length) * 100
    let message = ''
    
    if (percentage >= 90) {
      message = 'Xuất sắc! Bạn đã nắm vững kiến thức về chủ đề này.'
    } else if (percentage >= 70) {
      message = 'Tốt! Bạn có kiến thức khá tốt về chủ đề này.'
    } else if (percentage >= 50) {
      message = 'Đạt yêu cầu. Bạn nên ôn tập thêm một số phần.'
    } else {
      message = 'Cần cố gắng thêm. Hãy xem lại nội dung bài học.'
    }

    resultDiv.innerHTML = `
      <div class="result-card">
        <h2>Kết quả bài quiz</h2>
        <div class="result-score">${score}/${quizData.length}</div>
        <div class="result-percentage">${percentage.toFixed(1)}%</div>
        <div class="result-message">${message}</div>
      </div>
    `
    
    // Hide quiz and show reset button
    quizContainer.style.display = 'none'
    prevBtn.style.display = 'none'
    nextBtn.style.display = 'none'
    submitBtn.style.display = 'none'
    resetBtn.style.display = 'block'
  }

  function resetQuiz() {
    currentQuestionIndex = 0
    selectedAnswers = new Array(quizData.length).fill(-1)
    quizSubmitted = false
    
    document.getElementById('quiz-result')!.innerHTML = ''
    quizContainer.style.display = 'block'
    resetBtn.style.display = 'none'
    
    renderQuestion(0)
  }

  // Event listeners
  prevBtn.addEventListener('click', showPrevQuestion)
  nextBtn.addEventListener('click', showNextQuestion)
  submitBtn.addEventListener('click', submitQuiz)
  resetBtn.addEventListener('click', resetQuiz)

  // Render first question
  renderQuestion(0)
}
