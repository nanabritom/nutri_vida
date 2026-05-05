import { LogoIcon } from '../lib/icons'
import { getPatientById } from '../lib/patients'
import { getPlansByPatientId, createPlan, getPlanById } from '../lib/plans'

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
          ${patient ? `
            <a href="#editar-paciente/${patient.id}" class="btn" style="width: auto; padding: 0.8rem 1.5rem; background: var(--white); color: var(--primary-color); border: 2px solid var(--primary-color); display: flex; align-items: center; gap: 0.5rem; font-weight: 600;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              Editar Cadastro
            </a>
          ` : ''}
        </div>
      </div>

      <div class="tabs-header" style="margin-bottom: 2rem;">
        <button type="button" class="tab-btn active" data-tab="dados">Dados do Paciente</button>
        <button type="button" class="tab-btn" data-tab="planos">Planos Alimentares</button>
      </div>

      <div id="tab-content-dados" class="tab-content-section active">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
          
          <!-- Card 1: Composição e Pessoal -->
          <div class="large-card" style="padding: 1.5rem;">
            <h3 class="section-title" style="border-bottom: 1px solid #EEE; padding-bottom: 0.8rem;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              Dados Pessoais e Físicos
            </h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
              <div class="info-group"><label>Sexo</label><p class="info-value">${patient?.sexo || 'N/A'}</p></div>
              <div class="info-group"><label>Idade</label><p class="info-value">${patient?.data_nascimento ? Math.floor((new Date() - new Date(patient.data_nascimento)) / 31557600000) + ' anos' : 'N/A'}</p></div>
              <div class="info-group"><label>Peso</label><p class="info-value">${patient?.peso_inicial || '--'} kg</p></div>
              <div class="info-group"><label>Altura</label><p class="info-value">${patient?.altura || '--'} cm</p></div>
              <div class="info-group" style="grid-column: span 2;">
                <label>Objetivos</label>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.3rem;">
                  ${patient?.objetivos?.map(o => `<span style="background: var(--secondary-color); color: var(--primary-color); padding: 0.2rem 0.6rem; border-radius: 6px; font-size: 0.85rem; font-weight: 500;">${o}</span>`).join('') || '<span style="color: #999;">Nenhum definido</span>'}
                </div>
              </div>
            </div>
          </div>

          <!-- Card 2: Hábitos e Estilo de Vida -->
          <div class="large-card" style="padding: 1.5rem;">
            <h3 class="section-title" style="border-bottom: 1px solid #EEE; padding-bottom: 0.8rem;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              Hábitos e Estilo de Vida
            </h3>
            <div style="display: grid; grid-template-columns: 1fr; gap: 1.2rem; margin-top: 1rem;">
              <div class="info-group">
                <label>Frequência de Exercícios</label>
                <p class="info-value" style="font-size: 1rem;">${patient?.frequencia_exercicio || 'Não informado'}</p>
              </div>
              <div class="info-group">
                <label>Consumo de Água</label>
                <p class="info-value" style="font-size: 1rem;">${patient?.consumo_agua || 'Não informado'}</p>
              </div>
              <div class="info-group">
                <label>Qualidade do Sono</label>
                <p class="info-value" style="font-size: 1rem;">${patient?.qualidade_sono || 'Não informado'}</p>
              </div>
            </div>
          </div>

          <!-- Card 3: Clínico e Contato -->
          <div class="large-card" style="padding: 1.5rem;">
            <h3 class="section-title" style="border-bottom: 1px solid #EEE; padding-bottom: 0.8rem;">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>
              Saúde e Contato
            </h3>
            <div style="display: grid; grid-template-columns: 1fr; gap: 1.2rem; margin-top: 1rem;">
              <div class="info-group"><label>E-mail</label><p class="info-value" style="font-size: 0.95rem;">${patient?.email || 'N/A'}</p></div>
              <div class="info-group"><label>Telefone</label><p class="info-value" style="font-size: 0.95rem;">${patient?.telefone || 'N/A'}</p></div>
              <div class="info-group">
                <label>Alergias / Restrições</label>
                <p class="info-value" style="font-size: 0.9rem; color: #D32F2F;">
                  ${[...(patient?.alergias || []), ...(patient?.restricoes_alimentares || [])].join(' • ') || 'Nenhuma'}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div id="tab-content-planos" class="tab-content-section">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
          <h2 style="font-size: 1.4rem;">Planos Alimentares</h2>
          <button class="btn btn-primary" id="btn-generate-plan" style="width: auto; padding: 0.8rem 2rem;">
            Gerar Novo com IA
          </button>
        </div>

        <div id="ai-editor" style="display: none; margin-bottom: 3rem; background: #F4F7F4; padding: 2rem; border-radius: 20px; border: 1px dashed var(--primary-color);">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
            <h3 style="color: var(--primary-color);">Revise o Plano Gerado</h3>
            <button class="btn btn-primary" id="btn-save-plan" style="width: auto;">Salvar no Histórico</button>
          </div>
          <div id="editor-grid" style="display: flex; gap: 1rem; overflow-x: auto; padding-bottom: 1rem;"></div>
        </div>

        <div class="large-card">
          <div class="card-header"><h3 class="card-title">Histórico de Planos</h3></div>
          <div id="plans-history-list" style="padding: 1rem;">
            <p style="text-align: center; color: #999; padding: 2rem;">Nenhum plano gerado ainda.</p>
          </div>
        </div>
      </div>
    </main>

    <!-- Modal de Visualização -->
    <div id="modal-view-plan" class="modal">
      <div class="modal-content" style="max-width: 800px; max-height: 90vh; overflow-y: auto;">
        <div class="modal-header">
          <h3>Visualizar Plano</h3>
          <button class="close-modal" style="background:none; border:none; font-size: 2rem; cursor:pointer;">&times;</button>
        </div>
        <div id="plan-detail-body" style="padding: 2rem;"></div>
        <div style="padding: 1.5rem; border-top: 1px solid #EEE; display: flex; justify-content: flex-end; gap: 1rem;">
          <button class="btn close-modal" style="width: auto; background: #EEE;">Fechar</button>
          <button class="btn" id="btn-send-email" style="width: auto; background: var(--secondary-color); color: var(--primary-color);">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 5px;"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
            Enviar por E-mail
          </button>
          <button class="btn btn-primary" id="btn-print-pdf" style="width: auto;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 5px;"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            Imprimir PDF
          </button>
        </div>
      </div>
    </div>

    <!-- Loading Overlay -->
    <div id="loading-overlay" class="modal" style="background: rgba(45, 90, 39, 0.9);">
      <div style="text-align: center; color: white;">
        <div class="spinner" style="width: 50px; height: 50px; border-color: white; border-top-color: transparent; margin: 0 auto 1.5rem;"></div>
        <h3>IA Nutricional processando...</h3>
        <p>Criando um plano personalizado com base no perfil do paciente.</p>
      </div>
    </div>
  </div>

  <style>
    .tab-content-section { display: none; }
    .tab-content-section.active { display: block; animation: fadeIn 0.3s; }
    .info-group label { color: var(--text-light); font-size: 0.8rem; text-transform: uppercase; }
    .info-value { font-weight: 600; font-size: 1.1rem; }
    
    .day-edit-card { min-width: 300px; background: white; border: 1px solid #DDD; border-radius: 12px; padding: 1rem; }
    .meal-edit-input { width: 100%; padding: 0.4rem; border: 1px solid #EEE; border-radius: 6px; margin-bottom: 0.2rem; font-size: 0.85rem; }
    
    .modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); backdrop-filter: blur(4px); z-index: 1000; align-items: center; justify-content: center; }
    .modal.active { display: flex; }
    .modal-content { background: white; border-radius: 20px; width: 95%; }
  </style>
`

export async function setupPatientDetailsListeners(nutriId, patientId) {
  // Tabs
  const tabs = document.querySelectorAll('.tabs-header .tab-btn')
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'))
      document.querySelectorAll('.tab-content-section').forEach(s => s.classList.remove('active'))
      tab.classList.add('active')
      document.querySelector(`#tab-content-${tab.dataset.tab}`).classList.add('active')
      if (tab.dataset.tab === 'planos') refreshPlansHistory(patientId)
    })
  })

  // Gerar com IA
  const btnGenerate = document.querySelector('#btn-generate-plan')
  btnGenerate?.addEventListener('click', async () => {
    const loading = document.querySelector('#loading-overlay')
    loading.classList.add('active')
    try {
      const { supabase } = await import('../lib/supabase')
      const patient = await getPatientById(patientId)
      const { data, error } = await supabase.functions.invoke('gerar-plano', { body: { paciente: patient } })
      
      if (error) throw error
      
      if (data && data.isError) {
        alert(data.message)
        return
      }
      
      showEditor(data)
    } catch (e) {
      alert('Erro ao processar: ' + e.message)
    } finally {
      loading.classList.remove('active')
    }
  })

  function showEditor(planData) {
    const grid = document.querySelector('#editor-grid')
    const editor = document.querySelector('#ai-editor')
    editor.style.display = 'block'
    
    const mealNames = { cafe_da_manha: 'Café da Manhã', lanche_manha: 'Lanche Manhã', almoco: 'Almoço', lanche_tarde: 'Lanche Tarde', jantar: 'Jantar' }

    grid.innerHTML = planData.plano_semanal.map(day => `
      <div class="day-edit-card" data-day="${day.dia}">
        <h4 style="margin-bottom: 0.8rem; color: var(--primary-color);">${day.dia}</h4>
        ${Object.entries(day.refeicoes).map(([key, opts]) => `
          <div class="meal-edit-group" data-key="${key}">
            <label style="font-size: 0.65rem; color: #AAA; font-weight: bold;">${mealNames[key] || key}</label>
            ${opts.map(o => `<input class="meal-edit-input" value="${o}">`).join('')}
          </div>
        `).join('')}
      </div>
    `).join('')
    grid.scrollIntoView({ behavior: 'smooth' })
  }

  // Salvar
  document.querySelector('#btn-save-plan')?.addEventListener('click', async () => {
    const days = []
    document.querySelectorAll('.day-edit-card').forEach(card => {
      const dia = card.dataset.day
      const refeicoes = {}
      card.querySelectorAll('.meal-edit-group').forEach(group => {
        refeicoes[group.dataset.key] = Array.from(group.querySelectorAll('input')).map(i => i.value).filter(v => v)
      })
      days.push({ dia, refeicoes })
    })

    try {
      await createPlan({ paciente_id: patientId, conteudo: { plano_semanal: days } })
      alert('Plano salvo com sucesso!')
      document.querySelector('#ai-editor').style.display = 'none'
      refreshPlansHistory(patientId)
    } catch (e) { alert('Erro ao salvar') }
  })

  // Enviar por E-mail Real
  document.querySelector('#btn-send-email')?.addEventListener('click', async () => {
    const btn = document.querySelector('#btn-send-email')
    const originalText = btn.innerHTML
    
    try {
      btn.innerHTML = '<span class="spinner" style="width:14px; height:14px; border-width:2px; display:inline-block; margin-right:8px;"></span> Enviando para o Paciente...'
      btn.disabled = true
      
      const { supabase } = await import('../lib/supabase')
      const patient = await getPatientById(patientId)
      
      // Pegar os dados do plano que está sendo visualizado (armazenado no modal)
      const planData = JSON.parse(document.querySelector('#modal-view-plan').dataset.planJson || '{}')

      if (!patient.email) throw new Error('Paciente não possui e-mail cadastrado.')

      const { data, error } = await supabase.functions.invoke('enviar-plano-email', {
        body: { 
          email: patient.email, 
          pacienteNome: patient.nome,
          planoConteudo: planData.conteudo
        }
      })
      
      if (error) {
        // Tentar ler a mensagem de erro do corpo da resposta
        const body = error.context ? await error.context.json() : null
        throw new Error(body?.error || error.message)
      }
      
      alert(`Plano enviado com sucesso para ${patient.email}!`)
    } catch (e) {
      alert('Erro ao enviar e-mail: ' + e.message)
    } finally {
      btn.innerHTML = originalText
      btn.disabled = false
    }
  })

  // Imprimir
  document.querySelector('#btn-print-pdf')?.addEventListener('click', () => {
    const html = document.querySelector('#plan-detail-body').innerHTML
    const printWin = window.open('', '_blank')
    printWin.document.write(`<html><head><title>Plano Alimentar</title><style>
      body { font-family: sans-serif; padding: 40px; }
      h2 { color: #2D5A27; border-bottom: 2px solid #EEE; padding-bottom: 10px; }
      .day { margin-bottom: 30px; border: 1px solid #EEE; padding: 20px; border-radius: 10px; page-break-inside: avoid; }
      h3 { color: #2D5A27; margin-top: 0; }
      ul { list-style: none; padding: 0; }
      li:before { content: "• "; color: #2D5A27; font-weight: bold; }
    </style></head><body>${html}</body></html>`)
    printWin.document.close()
    setTimeout(() => { printWin.print(); printWin.close(); }, 500)
  })

  // Modais
  document.querySelectorAll('.close-modal').forEach(b => b.addEventListener('click', () => document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'))))

  const btnLogout = document.querySelector('#btn-logout')
  btnLogout?.addEventListener('click', async () => {
    const { signOut } = await import('../lib/auth')
    await signOut()
  })
}

async function refreshPlansHistory(patientId) {
  const container = document.querySelector('#plans-history-list')
  try {
    const plans = await getPlansByPatientId(patientId)
    if (!plans.length) return
    container.innerHTML = plans.map(p => `
      <div class="plan-row" style="padding: 1.2rem; border-bottom: 1px solid #EEE; cursor: pointer; display: flex; justify-content: space-between; align-items: center; transition: background 0.2s;" data-id="${p.id}">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <div style="background: var(--secondary-color); color: var(--primary-color); padding: 0.5rem; border-radius: 8px;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
          </div>
          <div>
            <p style="font-weight: 600;">Plano Alimentar Semanal</p>
            <p style="font-size: 0.85rem; color: #999;">${new Date(p.created_at).toLocaleDateString()} às ${new Date(p.created_at).toLocaleTimeString()}</p>
          </div>
        </div>
        <span style="color: var(--primary-color); font-weight: 600; font-size: 0.9rem;">Ver detalhes →</span>
      </div>
    `).join('')

    container.querySelectorAll('.plan-row').forEach(row => {
      row.addEventListener('click', async () => {
        const plan = await getPlanById(row.dataset.id)
        openPlanModal(plan)
      })
    })
  } catch (e) { console.error(e) }
}

function openPlanModal(plan) {
  const modal = document.querySelector('#modal-view-plan')
  const body = document.querySelector('#plan-detail-body')
  const meals = { cafe_da_manha: 'Café da Manhã', lanche_manha: 'Lanche Manhã', almoco: 'Almoço', lanche_tarde: 'Lanche Tarde', jantar: 'Jantar' }

  // Armazenar os dados para o envio de e-mail
  modal.dataset.planJson = JSON.stringify(plan)

  body.innerHTML = `
    <h2 style="margin-bottom: 0.5rem;">Plano Alimentar Personalizado</h2>
    <p style="color: #999; margin-bottom: 2.5rem;">Documento gerado em ${new Date(plan.created_at).toLocaleDateString()}</p>
    ${plan.conteudo.plano_semanal.map(day => `
      <div class="day">
        <h3>${day.dia}</h3>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem;">
          ${Object.entries(day.refeicoes).map(([key, opts]) => `
            <div>
              <h4 style="color: #666; font-size: 0.75rem; text-transform: uppercase; margin-bottom: 0.5rem;">${meals[key] || key}</h4>
              <ul style="margin: 0; padding: 0;">${opts && Array.isArray(opts) ? opts.map(o => `<li style="font-size: 0.9rem; margin-bottom: 0.2rem;">${o}</li>`).join('') : ''}</ul>
            </div>
          `).join('')}
        </div>
      </div>
    `).join('')}
  `
  modal.classList.add('active')
}
