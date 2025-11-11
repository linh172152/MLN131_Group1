export function renderHomePage(): string {
  return `
    <div class="page-container">
      <div class="hero-section">
        <div class="hero-content">
          <h1 class="page-title">Vấn đề gia đình trong thời kỳ quá độ lên CNXH hiện nay</h1>
          <p class="page-subtitle">Nhóm 1 - Môn học MLN131</p>
        </div>
        <div class="hero-image">
          <img src="/balance-image.jpg.png" alt="Cân bằng giá trị truyền thống và hiện đại" class="mac-lenin-img" id="mac-lenin-img">
        </div>
      </div>
      
      <div class="card">
        <h2 class="card-title">Giới thiệu vấn đề</h2>
        <div class="card-content">
          <p>
            Trong quá trình xây dựng chủ nghĩa xã hội, <span class="highlight">gia đình</span> là một trong những 
            thiết chế xã hội quan trọng nhất, đóng vai trò nền tảng trong việc hình thành và phát triển con người mới xã hội chủ nghĩa. 
            Tuy nhiên, trong thời kỳ quá độ lên chủ nghĩa xã hội hiện nay, gia đình Việt Nam đang đối mặt với nhiều thách thức 
            và biến đổi sâu sắc do tác động của quá trình công nghiệp hóa, hiện đại hóa, hội nhập quốc tế và sự phát triển của 
            kinh tế thị trường định hướng xã hội chủ nghĩa.
          </p>
          <p>
            Việc phân tích các vấn đề của gia đình trong giai đoạn này không chỉ có ý nghĩa lý luận mà còn có giá trị thực tiễn 
            to lớn, góp phần xây dựng chính sách và giải pháp phù hợp để phát huy vai trò tích cực của gia đình trong 
            sự nghiệp xây dựng và bảo vệ Tổ quốc.
          </p>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Câu hỏi CQ (Câu hỏi quan trọng)</h2>
        <div class="card-content">
          <p><strong>Câu hỏi:</strong> "Liệu bình đẳng giới có đồng nghĩa với bình đẳng vai trò trong gia đình?"</p>
          <p>
            Đây là câu hỏi trung tâm mà nhóm sẽ phân tích và trả lời chi tiết trong phần 
            <a href="#" data-page="cq" style="color: var(--primary-gold); font-weight: 600; text-decoration: underline; cursor: pointer;">Câu hỏi CQ</a>.
          </p>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">Cấu trúc nội dung</h2>
        <div class="card-content">
          <ul>
            <li><strong>Trang Nội dung:</strong> Phân tích chi tiết các vấn đề của gia đình trong thời kỳ quá độ</li>
            <li><strong>Trang CQ:</strong> Trả lời câu hỏi quan trọng về mâu thuẫn giữa truyền thống và đổi mới</li>
            <li><strong>Trang Quiz:</strong> 20 câu hỏi kiểm tra kiến thức về chủ đề</li>
            <li><strong>Trang AI Chatbot:</strong> Tư vấn và giải đáp thắc mắc về nội dung bài học</li>
          </ul>
        </div>
      </div>
    </div>
  `
}

export function initHomePage(onNavigate: (page: string) => void) {
  // Handle image error
  const macLeninImg = document.getElementById('mac-lenin-img') as HTMLImageElement
  if (macLeninImg) {
    macLeninImg.onerror = function() {
      this.style.display = 'none'
      const placeholder = document.createElement('div')
      placeholder.className = 'image-placeholder'
      placeholder.innerHTML = '<p>📷 Vui lòng thêm ảnh cân bằng vào thư mục <strong>public</strong> với tên: <strong>balance-image.jpg</strong><br>Hoặc cung cấp link ảnh để cập nhật.</p>'
      this.parentElement!.appendChild(placeholder)
    }
  }
  
  // Handle CQ link
  const cqLink = document.querySelector('[data-page="cq"]')
  if (cqLink) {
    cqLink.addEventListener('click', (e) => {
      e.preventDefault()
      onNavigate('cq')
    })
  }
}

