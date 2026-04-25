import { LogoIcon } from '../lib/icons'
import { getPatients } from '../lib/patients'

export const PatientsList = (user) => `
  <div class="dashboard-layout">
    <div class="sidebar-overlay"></div>
    <header class="mobile-header">
      <div style="display: flex; align-items: center; gap: 0.5rem;">
        <div style="width: 32px; height: 32px;">${LogoIcon}</div>
        <div class="logo-text" style="font-size: 1.1rem;">Nutri<span>Vida</span></div>
      </div>
      <button id="menu-toggle" class="menu-toggle">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
      </button>
    </header>

    <aside class="sidebar">
      <a href="#dashboard" class="logo-sidebar">
        <div class="logo-icon">${LogoIcon}</div>
        <div class="logo-text">Nutri<span>Vida</span></div>
      </a>
      
      <nav class="sidebar-menu">
        <a href="#dashboard" class="menu-item">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          Dashboard
        </a>
        <a href="#pacientes" class="menu-item active">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          Pacientes
        </a>
      </nav>

      <div class="sidebar-footer">
        <div class="user-info">
          <span class="user-name">${user.user_metadata?.full_name || 'Nutricionista'}</span>
          <span class="user-role">Nutricionista</span>
        </div>
        <button id="btn-logout" class="btn btn-primary" style="padding: 0.6rem; font-size: 0.9rem;">
          Sair do Sistema
        </button>
      </div>
    </aside>

    <main class="main-content">
      <div class="page-header">
        <div>
          <h1 style="text-align: left; font-size: 1.5rem;">Meus Pacientes</h1>
          <p style="color: var(--text-light);">Gerencie e acompanhe o progresso de seus pacientes.</p>
        </div>
        <a href="#novo-paciente" class="btn btn-primary" style="width: auto; padding: 0.8rem 1.5rem;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Novo Paciente
        </a>
      </div>

      <div class="large-card">
        <div class="card-header">
          <div class="search-bar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input type="text" id="search-patients" placeholder="Buscar paciente por nome...">
          </div>
        </div>

        <div id="patients-table-container">
          <div class="empty-state">Carregando pacientes...</div>
        </div>
      </div>
    </main>
  </div>
`

export async function updatePatientsList(userId, search = '') {
  const container = document.querySelector('#patients-table-container')
  if (!container) return

  try {
    const patients = await getPatients(userId, search)

    if (patients.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>${search ? 'Nenhum paciente encontrado para essa busca.' : 'Nenhum paciente cadastrado ainda.'}</p>
        </div>
      `
      return
    }

    container.innerHTML = `
      <div class="patient-list">
        ${patients.map(p => `
          <a href="#pacientes/${p.id}" class="patient-item">
            <div class="patient-info">
              <div class="patient-avatar">${p.nome[0].toUpperCase()}</div>
              <div>
                <span class="patient-name">${p.nome}</span>
                <p style="font-size: 0.8rem; color: var(--primary-color); margin: 0; font-weight: 500;">
                  ${[
                    ...(p.objetivos || []),
                    ...(p.objetivo_texto ? [p.objetivo_texto] : [])
                  ].join(' • ') || 'Sem objetivo definido'}
                </p>
              </div>
            </div>
            <div style="text-align: right;">
              <span style="font-size: 0.75rem; color: var(--text-light); display: block;">Última consulta</span>
              <span style="font-size: 0.9rem; font-weight: 500;">${p.ultima_consulta ? new Date(p.ultima_consulta).toLocaleDateString() : 'Nunca consultou'}</span>
            </div>
          </a>
        `).join('')}
      </div>
    `
  } catch (error) {
    container.innerHTML = '<div class="empty-state" style="color: var(--error-color);">Erro ao carregar pacientes.</div>'
  }
}
