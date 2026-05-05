import './style.css'
import { getSession, onAuthStateChange, signIn, signUp, signOut } from './lib/auth'
import { Login } from './pages/login'
import { Register } from './pages/register'
import { Dashboard, updateDashboardMetrics } from './pages/dashboard'
import { PatientsList, updatePatientsList } from './pages/patients-list'
import { NewPatient, setupNewPatientListeners } from './pages/new-patient'
import { PatientDetails, setupPatientDetailsListeners } from './pages/patient-details'
import { getPatientById } from './lib/patients'

const app = document.querySelector('#app')

// --- Router/State Management ---
let currentSession = null

const render = async (path) => {
  const parts = path.split('/')
  const page = parts[0]
  const id = parts[1]
  const action = parts[2]

  if (page === 'login') {
    app.innerHTML = Login()
    setupLoginListeners()
  } else if (page === 'register') {
    app.innerHTML = Register()
    setupRegisterListeners()
  } else if (page === 'dashboard') {
    if (!currentSession) {
      navigate('login')
      return
    }
    app.innerHTML = Dashboard(currentSession.user)
    setupDashboardListeners()
  } else if (page === 'pacientes') {
    if (!currentSession) {
      navigate('login')
      return
    }
    
    if (id) {
      if (action === 'editar') {
        // Modo Edição
        try {
          const patient = await getPatientById(id)
          app.innerHTML = NewPatient(currentSession.user, patient)
          setupNewPatientListeners(currentSession.user.id, (updatedPatient) => {
            navigate(`pacientes/${id}`)
          }, id)
        } catch (error) {
          console.error(error)
          navigate('pacientes')
        }
      } else {
        // Detalhes do Paciente (Visualização)
        app.innerHTML = PatientDetails(currentSession.user)
        try {
          const patient = await getPatientById(id)
          app.innerHTML = PatientDetails(currentSession.user, patient)
          setupPatientDetailsListeners(currentSession.user.id, id)
        } catch (error) {
          console.error(error)
          navigate('pacientes')
        }
      }
    } else {
      // Lista de Pacientes
      app.innerHTML = PatientsList(currentSession.user)
      setupPatientsListListeners()
    }
  } else if (page === 'novo-paciente') {
    if (!currentSession) {
      navigate('login')
      return
    }
    app.innerHTML = NewPatient(currentSession.user)
    setupNewPatientListeners(currentSession.user.id, (newPatient) => {
      navigate('pacientes') 
    })
    setupMobileMenu()
  } else if (page === 'editar-paciente') {
    if (!currentSession) {
      navigate('login')
      return
    }
    if (id) {
      try {
        const patient = await getPatientById(id)
        app.innerHTML = NewPatient(currentSession.user, patient)
        setupNewPatientListeners(currentSession.user.id, () => {
          navigate(`pacientes/${id}`)
        }, id)
        setupMobileMenu()
      } catch (error) {
        navigate('pacientes')
      }
    } else {
      navigate('pacientes')
    }
  }
}

const navigate = (page) => {
  window.history.pushState({}, '', `#${page}`)
  render(page)
}

// --- Event Listeners ---

const showAlert = (message, type = 'error') => {
  const alert = document.querySelector('#auth-alert')
  if (alert) {
    alert.style.display = 'flex'
    alert.className = `alert alert-${type}`
    alert.innerHTML = `<span>${message}</span>`
  }
}

const setLoading = (btnId, loading) => {
  const btn = document.querySelector(`#${btnId}`)
  if (btn) {
    btn.disabled = loading
    if (loading) {
      btn.dataset.originalText = btn.innerHTML
      btn.innerHTML = '<div class="spinner"></div>'
    } else if (btn.dataset.originalText) {
      btn.innerHTML = btn.dataset.originalText
    } else {
      // Fallback case if the component re-rendered during load
      const isLogin = btnId === 'btn-login'
      btn.innerHTML = isLogin ? 'Entrar' : 'Criar conta'
    }
  }
}

function setupLoginListeners() {
  const form = document.querySelector('#login-form')
  const linkRegister = document.querySelector('#link-register')

  form?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value

    try {
      setLoading('btn-login', true)
      await signIn(email, password)
      // onAuthStateChange will handle the navigation
    } catch (error) {
      showAlert(error.message || 'Erro ao fazer login. Verifique suas credenciais.')
    } finally {
      setLoading('btn-login', false)
    }
  })

  linkRegister?.addEventListener('click', (e) => {
    e.preventDefault()
    navigate('register')
  })
}

function setupRegisterListeners() {
  const form = document.querySelector('#register-form')
  const linkLogin = document.querySelector('#link-login')

  form?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const nome = e.target.nome.value
    const email = e.target.email.value
    const password = e.target.password.value
    const confirmPassword = e.target['confirm-password'].value

    if (password !== confirmPassword) {
      showAlert('As senhas não coincidem.')
      return
    }

    try {
      setLoading('btn-register', true)
      await signUp(nome, email, password)
      showAlert('Conta criada com sucesso! Verifique seu email para confirmar (se necessário).', 'success')
      // Redirecionamento automático após confirmação ou login automático
    } catch (error) {
      showAlert(error.message || 'Erro ao criar conta. Tente novamente.')
    } finally {
      setLoading('btn-register', false)
    }
  })

  linkLogin?.addEventListener('click', (e) => {
    e.preventDefault()
    navigate('login')
  })
}

function setupDashboardListeners() {
  const btnLogout = document.querySelector('#btn-logout')
  btnLogout?.addEventListener('click', async () => {
    await signOut()
  })

  setupMobileMenu() // Ativar menu mobile

  // Carregar dados dinâmicos
  if (currentSession?.user) {
    updateDashboardMetrics(currentSession.user.id)
  }
}

function setupMobileMenu() {
  const toggle = document.querySelector('#menu-toggle')
  const sidebar = document.querySelector('.sidebar')
  const overlay = document.querySelector('.sidebar-overlay')

  const toggleSidebar = () => {
    sidebar?.classList.toggle('active')
    overlay?.classList.toggle('active')
  }

  toggle?.addEventListener('click', toggleSidebar)
  overlay?.addEventListener('click', toggleSidebar)

  // Fechar sidebar ao clicar em um item do menu (mobile)
  const menuItems = document.querySelectorAll('.menu-item')
  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      sidebar?.classList.remove('active')
      overlay?.classList.remove('active')
    })
  })
}

function setupPatientsListListeners() {
  const btnLogout = document.querySelector('#btn-logout')
  btnLogout?.addEventListener('click', async () => {
    await signOut()
  })

  setupMobileMenu() // Ativar menu mobile

  const searchInput = document.querySelector('#search-patients')
  let searchTimeout

  searchInput?.addEventListener('input', (e) => {
    clearTimeout(searchTimeout)
    searchTimeout = setTimeout(() => {
      updatePatientsList(currentSession.user.id, e.target.value)
    }, 300)
  })

  // Carregar lista inicial
  if (currentSession?.user) {
    updatePatientsList(currentSession.user.id)
  }
}

// Listen for Auth changes (Global)
onAuthStateChange((event, session) => {
  console.log('Auth event:', event, session)
  currentSession = session
  
  const hash = window.location.hash.substring(1)

  if (session) {
    if (hash === 'login' || hash === 'register' || hash === '') navigate('dashboard')
  } else {
    if (hash !== 'login' && hash !== 'register') navigate('login')
  }
})

// Initial load
const init = async () => {
  currentSession = await getSession()
  const hash = window.location.hash.substring(1) || (currentSession ? 'dashboard' : 'login')
  render(hash)

  // Listener para mudanças no hash (Navegação via links <a href="#page">)
  window.addEventListener('hashchange', () => {
    const newHash = window.location.hash.substring(1) || (currentSession ? 'dashboard' : 'login')
    render(newHash)
  })
}

init()
