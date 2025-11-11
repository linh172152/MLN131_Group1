export function renderContentPage(): string {
  return `
    <div class="page-container">
      <h1 class="page-title">Nội dung thuyết trình</h1>
      <p class="page-subtitle">Phân tích vấn đề gia đình trong thời kỳ quá độ lên CNXH</p>

      <div class="card">
        <h2 class="card-title">I. Đặt vấn đề</h2>
        <div class="card-content">
          <p>
            Gia đình là tế bào của xã hội, là nơi hình thành nhân cách, giáo dục đạo đức và truyền thụ văn hóa từ thế hệ này 
            sang thế hệ khác. Trong thời kỳ quá độ lên chủ nghĩa xã hội, gia đình Việt Nam đang trải qua những biến đổi 
            mạnh mẽ về cấu trúc, chức năng và quan hệ.
          </p>
          <p>
            Sự phát triển của kinh tế thị trường, quá trình đô thị hóa, hội nhập quốc tế đã tạo ra cả cơ hội và thách thức 
            cho gia đình, đòi hỏi phải có những nghiên cứu sâu sắc để hiểu rõ và giải quyết các vấn đề phát sinh.
          </p>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">II. Các vấn đề chính của gia đình trong thời kỳ quá độ</h2>
        <div class="card-content">
          <h3 style="color: var(--text-dark); margin-top: 1rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">1. Vấn đề về cấu trúc gia đình</h3>
          <ul>
            <li><strong>Gia đình hạt nhân hóa:</strong> Xu hướng chuyển từ gia đình đa thế hệ sang gia đình hạt nhân (2 thế hệ) 
            làm giảm sự gắn kết giữa các thành viên.</li>
          </ul>
          
          <div class="family-transformation-image">
            <img src="/family-transformation.jpg.jpg.png" alt="Sự chuyển biến từ gia đình đại gia đình sang gia đình hạt nhân" class="transformation-img" id="transformation-img">
          </div>
          
          <ul>
            <li><strong>Gia đình đơn thân:</strong> Số lượng gia đình do cha hoặc mẹ đơn thân nuôi con tăng lên, 
            gặp nhiều khó khăn về kinh tế và giáo dục con cái.</li>
            <li><strong>Gia đình không đăng ký kết hôn:</strong> Hiện tượng sống chung không đăng ký kết hôn ngày càng phổ biến, 
            ảnh hưởng đến quyền lợi của các thành viên.</li>
          </ul>

          <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">2. Vấn đề về chức năng gia đình</h3>
          <ul>
            <li><strong>Chức năng giáo dục:</strong> Nhiều gia đình chuyển giao trách nhiệm giáo dục cho nhà trường và xã hội, 
            làm giảm vai trò của gia đình trong việc hình thành nhân cách.</li>
            <li><strong>Chức năng kinh tế:</strong> Áp lực kinh tế khiến các thành viên phải làm việc nhiều giờ, 
            giảm thời gian quan tâm, chăm sóc lẫn nhau.</li>
            <li><strong>Chức năng tâm lý - tình cảm:</strong> Sự căng thẳng trong cuộc sống hiện đại làm gia tăng 
            mâu thuẫn, xung đột trong gia đình, thậm chí dẫn đến bạo lực gia đình.</li>
          </ul>

          <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">3. Vấn đề về quan hệ gia đình</h3>
          <ul>
            <li><strong>Quan hệ vợ chồng:</strong> Tỷ lệ ly hôn tăng cao, đặc biệt ở các thành phố lớn, 
            phản ánh sự thay đổi trong quan niệm về hôn nhân và gia đình.</li>
            <li><strong>Quan hệ cha mẹ - con cái:</strong> Khoảng cách thế hệ ngày càng lớn, 
            khó khăn trong giao tiếp và thấu hiểu lẫn nhau do sự khác biệt về văn hóa, công nghệ.</li>
            <li><strong>Quan hệ giữa các thế hệ:</strong> Sự suy giảm vai trò của người cao tuổi trong gia đình, 
            vấn đề chăm sóc người già trong xã hội hiện đại.</li>
          </ul>

          <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">4. Vấn đề về giá trị và đạo đức</h3>
          <ul>
            <li><strong>Xung đột giá trị:</strong> Mâu thuẫn giữa các giá trị truyền thống (hiếu thảo, tôn trọng người già) 
            với các giá trị hiện đại (tự do cá nhân, bình đẳng giới).</li>
            <li><strong>Đạo đức gia đình xuống cấp:</strong> Một bộ phận thanh niên có lối sống thực dụng, 
            ít quan tâm đến gia đình, thiếu trách nhiệm với cha mẹ, ông bà.</li>
            <li><strong>Ảnh hưởng của văn hóa ngoại lai:</strong> Sự du nhập của các giá trị văn hóa phương Tây 
            tác động đến quan niệm về gia đình của giới trẻ.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">III. Nguyên nhân của các vấn đề</h2>
        <div class="card-content">
          <h3 style="color: var(--text-dark); margin-top: 1rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">1. Nguyên nhân khách quan</h3>
          <ul>
            <li>Quá trình công nghiệp hóa, hiện đại hóa làm thay đổi cơ cấu lao động và phân bố dân cư.</li>
            <li>Kinh tế thị trường tạo ra áp lực cạnh tranh, khiến con người phải dành nhiều thời gian cho công việc.</li>
            <li>Hội nhập quốc tế mang lại cả cơ hội và thách thức về văn hóa, lối sống.</li>
            <li>Sự phát triển của công nghệ thông tin làm thay đổi cách thức giao tiếp trong gia đình.</li>
          </ul>

          <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">2. Nguyên nhân chủ quan</h3>
          <ul>
            <li>Nhận thức chưa đầy đủ về vai trò và tầm quan trọng của gia đình trong xã hội hiện đại.</li>
            <li>Thiếu kỹ năng xây dựng và duy trì mối quan hệ gia đình bền vững.</li>
            <li>Chưa có sự chuẩn bị tốt về tâm lý và kiến thức trước khi kết hôn và xây dựng gia đình.</li>
            <li>Chính sách và pháp luật về gia đình còn có những điểm chưa hoàn thiện.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">IV. Giải pháp và định hướng</h2>
        <div class="card-content">
          <h3 style="color: var(--text-dark); margin-top: 1rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">1. Về phía Nhà nước</h3>
          <ul>
            <li>Hoàn thiện hệ thống pháp luật về gia đình, bảo vệ quyền lợi của các thành viên.</li>
            <li>Xây dựng và thực hiện các chương trình hỗ trợ gia đình về kinh tế, giáo dục, y tế.</li>
            <li>Tăng cường tuyên truyền, giáo dục về giá trị gia đình truyền thống kết hợp với tinh thần thời đại mới.</li>
            <li>Phát triển các dịch vụ xã hội hỗ trợ gia đình (chăm sóc trẻ em, người già, tư vấn tâm lý).</li>
          </ul>

          <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">2. Về phía xã hội</h3>
          <ul>
            <li>Xây dựng môi trường văn hóa lành mạnh, tôn trọng và phát huy giá trị gia đình.</li>
            <li>Phát triển các tổ chức, câu lạc bộ hỗ trợ gia đình ở cộng đồng.</li>
            <li>Tăng cường vai trò của các tổ chức đoàn thể trong việc giáo dục và hỗ trợ gia đình.</li>
          </ul>

          <h3 style="color: var(--text-dark); margin-top: 1.5rem; margin-bottom: 0.5rem; border-left: 4px solid var(--primary-gold); padding-left: 0.75rem;">3. Về phía gia đình</h3>
          <ul>
            <li>Nâng cao nhận thức về vai trò và trách nhiệm của từng thành viên trong gia đình.</li>
            <li>Xây dựng mối quan hệ dựa trên sự tôn trọng, yêu thương và chia sẻ.</li>
            <li>Duy trì và phát huy các giá trị tốt đẹp của gia đình truyền thống Việt Nam.</li>
            <li>Thích ứng với những thay đổi của xã hội một cách tích cực và chủ động.</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <h2 class="card-title">V. Kết luận</h2>
        <div class="card-content">
          <p>
            Gia đình trong thời kỳ quá độ lên chủ nghĩa xã hội đang đối mặt với nhiều thách thức, nhưng cũng có nhiều cơ hội 
            để phát triển. Việc giải quyết các vấn đề của gia đình đòi hỏi sự phối hợp chặt chẽ giữa Nhà nước, xã hội và 
            từng gia đình, với sự kết hợp hài hòa giữa bảo tồn giá trị truyền thống và tiếp thu tinh hoa văn hóa nhân loại.
          </p>
          <p>
            Xây dựng gia đình no ấm, bình đẳng, tiến bộ, hạnh phúc là mục tiêu quan trọng trong quá trình xây dựng 
            chủ nghĩa xã hội, góp phần tạo nên một xã hội phát triển bền vững và nhân văn.
          </p>
        </div>
      </div>
    </div>
  `
}

export function initContentPage() {
  const transformationImg = document.getElementById('transformation-img') as HTMLImageElement
  if (transformationImg) {
    transformationImg.onerror = function() {
      this.style.display = 'none'
      const placeholder = document.createElement('div')
      placeholder.className = 'image-placeholder'
      placeholder.innerHTML = '<p>📷 Vui lòng thêm ảnh minh họa sự chuyển biến gia đình vào thư mục <strong>public</strong> với tên: <strong>family-transformation.jpg</strong></p>'
      this.parentElement!.appendChild(placeholder)
    }
  }
}

