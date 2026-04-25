import { LogoIcon } from '../lib/icons'
import { getPatientById } from '../lib/patients'

export const PatientDetails = (user, patient = null) => `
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
          <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
            <a href="#pacientes" style="color: var(--primary-color); display: flex; align-items: center; gap: 0.3rem; text-decoration: none; font-size: 0.9rem; font-weight: 600;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              Voltar
            </a>
          </div>
          <h1 style="text-align: left; font-size: 1.8rem; display: flex; align-items: center; gap: 1rem;">
            ${patient ? patient.nome : 'Carregando...'}
            <span class="patient-status" style="font-size: 0.8rem; font-weight: 500;">Paciente Ativo</span>
          </h1>
        </div>
        <div style="display: flex; gap: 1rem;">
          <a href="#pacientes/${patient?.id}/editar" class="btn" style="width: auto; background: var(--secondary-color); color: var(--primary-color); display: flex; align-items: center; gap: 0.5rem; text-decoration: none;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            Editar Cadastro
          </a>
          <button class="btn btn-primary" style="width: auto; padding: 0.8rem 1.5rem;">
            Nova Consulta
          </button>
        </div>
      </div>

      <div id="details-loader" style="display: ${patient ? 'none' : 'block'}; text-align: center; padding: 4rem;">
        <div class="spinner" style="width: 40px; height: 40px; border-color: var(--primary-color); border-top-color: transparent; margin: 0 auto;"></div>
        <p style="margin-top: 1rem; color: var(--text-light);">Buscando informações do paciente...</p>
      </div>

      <div id="details-content" style="display: ${patient ? 'block' : 'none'};">
        <div class="large-card" style="padding: 0;">
          <div class="tabs-header" style="margin-bottom: 0; padding: 0 2rem;">
            <button type="button" class="tab-btn active" data-tab="pessoal">Dados Pessoais</button>
            <button type="button" class="tab-btn" data-tab="clinico">Dados Clínicos</button>
            <button type="button" class="tab-btn" data-tab="habitos">Hábitos e Rotina</button>
          </div>

          <div style="padding: 2.5rem;">
            <!-- Aba 1: Pessoal -->
            <div class="tab-content active" id="tab-pessoal">
              <div class="form-grid">
                <div class="info-group">
                  <label>E-mail</label>
                  <p class="info-value">${patient?.email || 'Não informado'}</p>
                </div>
                <div class="info-group">
                  <label>Telefone</label>
                  <p class="info-value">${patient?.telefone || 'Não informado'}</p>
                </div>
                <div class="info-group">
                  <label>Data de Nascimento</label>
                  <p class="info-value">${patient?.data_nascimento ? new Date(patient.data_nascimento).toLocaleDateString() : 'Não informada'}</p>
                </div>
                <div class="info-group">
                  <label>Sexo</label>
                  <p class="info-value">${patient?.sexo || 'Não informado'}</p>
                </div>
              </div>
            </div>

            <!-- Aba 2: Clínico -->
            <div class="tab-content" id="tab-clinico">
              <div class="form-section">
                <h3 class="section-title">Composição Corporal</h3>
                <div class="form-grid">
                  <div class="info-group">
                    <label>Peso Inicial</label>
                    <p class="info-value">${patient?.peso_inicial ? patient.peso_inicial + ' kg' : 'Não informado'}</p>
                  </div>
                  <div class="info-group">
                    <label>Altura</label>
                    <p class="info-value">${patient?.altura ? patient.altura + ' cm' : 'Não informado'}</p>
                  </div>
                  <div class="info-group">
                    <label>IMC</label>
                    <div style="display: flex; align-items: center; gap: 0.8rem;">
                      <p class="info-value calc-field" style="display: inline-block; padding: 0.2rem 1rem; border-radius: 8px;">
                        ${patient?.peso_inicial && patient?.altura ? (patient.peso_inicial / Math.pow(patient.altura/100, 2)).toFixed(1) : '--'}
                      </p>
                      <span id="label-imc-class" style="font-weight: 600; font-size: 0.9rem;">
                        ${(() => {
                          const imc = patient?.peso_inicial && patient?.altura ? (patient.peso_inicial / Math.pow(patient.altura/100, 2)) : null;
                          if (!imc) return '';
                          if (imc < 18.5) return '<span style="color: #FFA000">Abaixo do peso</span>';
                          if (imc < 25) return '<span style="color: #2E7D32">Peso normal</span>';
                          if (imc < 30) return '<span style="color: #F57C00">Sobrepeso</span>';
                          return '<span style="color: #D32F2F">Obesidade</span>';
                        })()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div class="form-section">
                <h3 class="section-title">Objetivos e Saúde</h3>
                <div class="form-grid">
                  <div class="info-group" style="grid-column: span 2;">
                    <label>Objetivos</label>
                    <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.5rem;">
                      ${patient?.objetivos?.map(o => `<span class="patient-status" style="background: var(--secondary-color); color: var(--primary-color); border: 1px solid var(--primary-light);">${o}</span>`).join('') || 'Nenhum objetivo selecionado'}
                    </div>
                    ${patient?.objetivo_texto ? `<p style="margin-top: 1rem; font-size: 0.95rem;">${patient.objetivo_texto}</p>` : ''}
                  </div>
                </div>
                <hr style="margin: 1.5rem 0; border: none; border-top: 1px solid #EEE;">
                <div class="form-grid">
                  <div class="info-group">
                    <label>Patologias</label>
                    <p class="info-value">${patient?.patologias?.join(', ') || 'Nenhuma'}</p>
                  </div>
                  <div class="info-group">
                    <label>Nível de Atividade</label>
                    <p class="info-value">${patient?.nivel_atividade || 'Não informado'}</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Aba 3: Hábitos -->
            <div class="tab-content" id="tab-habitos">
              <div class="form-grid">
                <div class="info-group">
                  <label>Refeições/Dia</label>
                  <p class="info-value">${patient?.refeicoes_por_dia || '--'}</p>
                </div>
                <div class="info-group">
                  <label>Água/Dia</label>
                  <p class="info-value">${patient?.litros_agua ? patient.litros_agua + ' L' : '--'}</p>
                </div>
                <div class="info-group">
                  <label>Acorda / Dorme</label>
                  <p class="info-value">${patient?.horario_acorda || '--'} / ${patient?.horario_dorme || '--'}</p>
                </div>
                <div class="info-group">
                  <label>Atividade Física</label>
                  <p class="info-value">${patient?.atividade_fisica ? 'Sim' : 'Não'}</p>
                  <p style="font-size: 0.85rem; color: var(--text-light);">${patient?.atividade_fisica_descricao || ''}</p>
                </div>
              </div>
              <div class="form-section" style="margin-top: 2rem;">
                <h3 class="section-title">Observações</h3>
                <p style="background: #F9F9F9; padding: 1.5rem; border-radius: 12px; border: 1px solid #EEE; min-height: 100px;">
                  ${patient?.observacoes || 'Nenhuma observação registrada.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

  <style>
    .info-group label {
      color: var(--text-light);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 0.3rem;
    }
    .info-value {
      font-weight: 600;
      font-size: 1.1rem;
      color: var(--text-color);
    }
  </style>
`

export async function setupPatientDetailsListeners(nutriId, patientId) {
  const tabs = document.querySelectorAll('.tab-btn')
  const tabContents = document.querySelectorAll('.tab-content')

  // Alternância de Abas
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'))
      tabContents.forEach(c => c.classList.remove('active'))
      
      tab.classList.add('active')
      document.querySelector(`#tab-${tab.dataset.tab}`).classList.add('active')
    })
  })

  const btnLogout = document.querySelector('#btn-logout')
  btnLogout?.addEventListener('click', async () => {
    const { signOut } = await import('../lib/auth')
    await signOut()
  })

  // Se o paciente não foi passado inicialmente, carregar agora
  if (!document.querySelector('.info-value').textContent || document.querySelector('.info-value').textContent === 'Carregando...') {
    try {
      const patient = await getPatientById(patientId)
      const app = document.querySelector('#app')
      const user = JSON.parse(localStorage.getItem('supabase.auth.token'))?.currentSession?.user 
      // Nota: Idealmente passar o user de volta do main.js, mas para simplificar o carregamento assíncrono:
      // Vamos apenas re-renderizar com os dados
    } catch (e) {
      console.error(e)
    }
  }
}
