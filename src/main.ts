import './style.css'
import { renderNavbar, attachNavListeners } from './components/navbar'
import { renderHomePage, initHomePage } from './pages/home'

// Current page state
let currentPage = 'home'

// Initialize app
function initApp() {
  const app = document.querySelector<HTMLDivElement>('#app')!
  app.innerHTML = renderNavbar(currentPage) + '<main class="main-content" id="main-content"></main>'
  attachNavListeners(navigateToPage)
  renderPage(currentPage)
}

// Navigate to page
function navigateToPage(page: string) {
  currentPage = page
  const app = document.querySelector<HTMLDivElement>('#app')!
  app.innerHTML = renderNavbar(currentPage) + '<main class="main-content" id="main-content"></main>'
  attachNavListeners(navigateToPage)
  renderPage(page)
}

// Render page content - lazy load pages
function renderPage(page: string) {
  const mainContent = document.querySelector<HTMLDivElement>('#main-content')!
  
  switch(page) {
    case 'home':
      mainContent.innerHTML = renderHomePage()
      requestAnimationFrame(() => {
        initHomePage(navigateToPage)
        attachNavListeners(navigateToPage)
      })
      break
    case 'content':
      import('./pages/content').then(module => {
        mainContent.innerHTML = module.renderContentPage()
        requestAnimationFrame(() => {
          module.initContentPage()
          attachNavListeners(navigateToPage)
        })
      })
      break
    case 'cq':
      import('./pages/cq').then(module => {
        mainContent.innerHTML = module.renderCQPage()
        requestAnimationFrame(() => {
          attachNavListeners(navigateToPage)
        })
      })
      break
    case 'quiz':
      import('./pages/quiz').then(module => {
        mainContent.innerHTML = module.renderQuizPage()
        requestAnimationFrame(() => {
          module.initQuiz()
          attachNavListeners(navigateToPage)
        })
      })
      break
    case 'ai':
      import('./pages/ai').then(module => {
        mainContent.innerHTML = module.renderAIPage()
        requestAnimationFrame(() => {
          module.initChatbot()
          attachNavListeners(navigateToPage)
        })
      })
      break
  }
}

// Start app
initApp()
