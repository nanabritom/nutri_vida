import { fetchDashboardData } from '../lib/dashboard-data'
import { LogoIcon } from '../lib/icons'

export const Dashboard = (user) => `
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
        <a href="#dashboard" class="menu-item active">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
          Dashboard
        </a>
        <a href="#pacientes" class="menu-item">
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
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
          Sair do Sistema
        </button>
      </div>
    </aside>

    <main class="main-content">
      <header style="margin-bottom: 2rem;">
        <h1 style="text-align: left; font-size: 1.5rem;">Olá, ${user.user_metadata?.full_name?.split(' ')[0] || 'Nutri'} 👋</h1>
        <p style="color: var(--text-light);">Aqui está o resumo do seu consultório hoje.</p>
      </header>

      <section class="metrics-grid" id="dashboard-metrics">
        <div class="metric-card">
          <div class="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <div class="metric-value" id="total-pacientes">--</div>
          <div class="metric-label">Total de pacientes ativos</div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          </div>
          <div class="metric-value" id="consultas-semana">--</div>
          <div class="metric-label">Consultas nesta semana</div>
        </div>

        <div class="metric-card">
          <div class="metric-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
          </div>
          <div class="metric-value" id="qtd-sem-retorno">--</div>
          <div class="metric-label">Pacientes sem retorno</div>
        </div>
      </section>

      <section class="large-card">
        <div class="card-header">
          <h2 class="card-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--primary-light);"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
            Pacientes sem retorno (> 30 dias)
          </h2>
        </div>
        <div id="pacientes-sem-retorno-lista" class="patient-list">
          <div class="empty-state">Carregando dados...</div>
        </div>
      </section>
    </main>
  </div>
`

export async function updateDashboardMetrics(userId) {
  const container = document.querySelector('#pacientes-sem-retorno-lista')
  const totalPacientesEl = document.querySelector('#total-pacientes')
  const consultasSemanaEl = document.querySelector('#consultas-semana')
  const qtdSemRetornoEl = document.querySelector('#qtd-sem-retorno')

  try {
    const data = await fetchDashboardData(userId)
    
    if (totalPacientesEl) totalPacientesEl.textContent = data.totalPacientes
    if (consultasSemanaEl) consultasSemanaEl.textContent = data.consultasSemana
    if (qtdSemRetornoEl) qtdSemRetornoEl.textContent = data.pacientesSemRetorno.length

    if (container) {
      if (data.pacientesSemRetorno.length === 0) {
        container.innerHTML = '<div class="empty-state">Nenhum paciente sem retorno no momento.</div>'
      } else {
        container.innerHTML = data.pacientesSemRetorno.map(p => `
          <a href="#pacientes/${p.id}" class="patient-item">
            <div class="patient-info">
              <div class="patient-avatar">${p.nome[0].toUpperCase()}</div>
              <span class="patient-name">${p.nome}</span>
            </div>
            <span class="patient-status">Sem retorno agendado</span>
          </a>
        `).join('')
      }
    }
  } catch (error) {
    if (container) container.innerHTML = '<div class="empty-state" style="color: var(--error-color);">Erro ao carregar dados.</div>'
  }
}
