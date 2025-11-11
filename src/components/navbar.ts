export function renderNavbar(currentPage: string): string {
  const navItems = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'content', label: 'Nội dung' },
    { id: 'cq', label: 'Câu hỏi CQ' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'ai', label: 'AI Chatbot' }
  ]

  return `
    <nav class="navbar">
      <div class="nav-container">
        <div class="logo">MLN131 - Group 1</div>
        <ul class="nav-menu">
          ${navItems.map(item => `
            <li class="nav-item">
              <a href="#" class="nav-link ${currentPage === item.id ? 'active' : ''}" data-page="${item.id}">
                ${item.label}
              </a>
            </li>
          `).join('')}
        </ul>
      </div>
    </nav>
  `
}

export function attachNavListeners(onNavigate: (page: string) => void) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const page = (e.target as HTMLElement).getAttribute('data-page')
      if (page) {
        onNavigate(page)
      }
    })
  })
}

