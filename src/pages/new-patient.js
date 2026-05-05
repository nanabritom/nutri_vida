import { LogoIcon } from '../lib/icons'
import { createPatient, updatePatient } from '../lib/patients'

export const NewPatient = (user, patient = null) => {
  const isEditing = !!patient

  return `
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
          <h1 style="text-align: left; font-size: 1.5rem;">${isEditing ? 'Editar Cadastro' : 'Novo Paciente'}</h1>
          <p style="color: var(--text-light);">${isEditing ? `Atualizando informações de ${patient.nome}` : 'Preencha as informações para cadastrar um novo paciente.'}</p>
        </div>
        <div style="display: flex; gap: 1rem;">
          <a href="${isEditing ? `#pacientes/${patient.id}` : '#pacientes'}" class="btn" style="width: auto; background: #EEE; color: #666;">Cancelar</a>
          <button type="submit" form="patient-form" class="btn btn-primary" id="btn-save-patient" style="width: auto; padding: 0.8rem 2rem;">
            ${isEditing ? 'Salvar Alterações' : 'Salvar Paciente'}
          </button>
        </div>
      </div>

      <div id="patient-alert" style="display: none;"></div>

      <form id="patient-form" class="large-card" style="padding: 0;">
        <div class="tabs-header" style="margin-bottom: 0; padding: 0 2rem;">
          <button type="button" class="tab-btn active" data-tab="pessoal">Pessoal</button>
          <button type="button" class="tab-btn" data-tab="clinico">Clínico</button>
          <button type="button" class="tab-btn" data-tab="habitos">Hábitos</button>
        </div>

        <div style="padding: 2.5rem;">
          <!-- Aba 1: Pessoal -->
          <div class="tab-content active" id="tab-pessoal">
            <div class="form-section">
              <h3 class="section-title">Informações Básicas</h3>
              <div class="form-grid">
                <div class="form-group" style="grid-column: span 2;">
                  <label>Nome Completo *</label>
                  <input type="text" name="nome" placeholder="Nome do paciente" required value="${patient?.nome || ''}">
                </div>
                <div class="form-group">
                  <label>Data de Nascimento</label>
                  <input type="date" name="data_nascimento" id="field-birthdate" value="${patient?.data_nascimento || ''}">
                </div>
                <div class="form-group">
                  <label>Idade Estimada</label>
                  <input type="text" id="field-age" class="calc-field" readonly placeholder="-- anos">
                </div>
              </div>
              <div class="form-grid">
                 <div class="form-group">
                  <label>Sexo</label>
                  <select name="sexo" class="btn" style="background: white; border: 2px solid #EEE; justify-content: flex-start; font-weight: 400;">
                    <option value="" ${!patient?.sexo ? 'selected' : ''}>Selecione...</option>
                    <option value="Feminino" ${patient?.sexo === 'Feminino' ? 'selected' : ''}>Feminino</option>
                    <option value="Masculino" ${patient?.sexo === 'Masculino' ? 'selected' : ''}>Masculino</option>
                    <option value="Outro" ${patient?.sexo === 'Outro' ? 'selected' : ''}>Outro</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>E-mail</label>
                  <input type="email" name="email" placeholder="email@exemplo.com" value="${patient?.email || ''}">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h3 class="section-title">Contato</h3>
              <div class="form-grid">
                <div class="form-group" style="grid-column: span 2;">
                  <label>Telefone *</label>
                  <input type="tel" name="telefone" id="field-telefone" placeholder="(00) 00000-0000" required value="${patient?.telefone || ''}">
                </div>
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; margin-top: 2rem;">
              <button type="button" class="btn btn-primary btn-next" data-next="clinico" style="width: auto; padding-left: 3rem; padding-right: 3rem;">
                Próximo: Dados Clínicos
              </button>
            </div>
          </div>

          <!-- Aba 2: Clínico -->
          <div class="tab-content" id="tab-clinico">
            <div class="form-section">
              <h3 class="section-title">Composição Corporal</h3>
              <div class="form-grid">
                <div class="form-group">
                  <label>Peso Atual *</label>
                  <div class="input-suffix">
                    <input type="number" step="0.1" name="peso_inicial" id="field-weight" placeholder="0.0" required value="${patient?.peso_inicial || ''}">
                    <span>kg</span>
                  </div>
                </div>
                <div class="form-group">
                  <label>Altura *</label>
                  <div class="input-suffix">
                    <input type="number" step="1" name="altura" id="field-height" placeholder="0" required value="${patient?.altura || ''}">
                    <span>cm</span>
                  </div>
                </div>
                <div class="form-group">
                  <label>IMC</label>
                  <input type="text" id="field-imc" class="calc-field" readonly placeholder="--">
                </div>
                <div class="form-group">
                  <label>Classificação</label>
                  <input type="text" id="field-imc-class" class="calc-field" readonly placeholder="--" style="font-weight: 600;">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h3 class="section-title">Objetivos e Atividades</h3>
              <div class="form-group">
                <label>Objetivos Principais (Selecione um ou mais)</label>
                <div class="selection-grid">
                  ${['Emagrecer', 'Ganhar massa', 'Controlar diabetes', 'Saúde geral', 'Performance esportiva', 'Reeducação alimentar'].map(opt => `
                    <label class="check-item">
                      <input type="checkbox" name="objetivos" value="${opt}" ${patient?.objetivos?.includes(opt) ? 'checked' : ''}> ${opt.replace(' esportiva', '')}
                    </label>
                  `).join('')}
                </div>
                <input type="text" name="objetivo_texto" placeholder="Outros detalhes sobre o objetivo..." style="margin-top: 1rem;" value="${patient?.objetivo_texto || ''}">
              </div>
              <div class="form-group">
                <label>Nível de Atividade Física</label>
                <select name="nivel_atividade" class="btn" style="background: white; border: 2px solid #EEE; justify-content: flex-start; font-weight: 400;">
                  ${['Sedentário', 'Levemente ativo', 'Moderadamente ativo', 'Muito ativo', 'Extremamente ativo'].map(opt => `
                    <option value="${opt}" ${patient?.nivel_atividade === opt ? 'selected' : ''}>${opt}</option>
                  `).join('')}
                </select>
              </div>
            </div>

            <div class="form-section">
              <h3 class="section-title">Histórico de Saúde</h3>
              <div class="form-group">
                <label>Patologias ou Condições</label>
                <div class="selection-grid" style="grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));">
                  ${['Diabetes', 'Hipertensão', 'Hipotireoidismo', 'SOP', 'Doença celíaca', 'Colesterol alto', 'Nenhum'].map(opt => `
                    <label class="check-item">
                      <input type="checkbox" name="patologias" value="${opt}" ${patient?.patologias?.includes(opt) ? 'checked' : ''}> ${opt}
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="form-group">
                <label>Restrições Alimentares</label>
                <div class="selection-grid" style="grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));">
                  ${['Lactose', 'Glúten', 'Açúcar', 'Carne vermelha', 'Frutos do mar', 'Nenhum'].map(opt => `
                    <label class="check-item">
                      <input type="checkbox" name="restricoes_alimentares" value="${opt}" ${patient?.restricoes_alimentares?.includes(opt) ? 'checked' : ''}> ${opt}
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="form-group">
                <label>Alergias Alimentares</label>
                <div class="selection-grid" style="grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));">
                  ${['Amendoim', 'Leite', 'Ovo', 'Soja', 'Trigo', 'Frutos do mar', 'Nenhum'].map(opt => `
                    <label class="check-item">
                      <input type="checkbox" name="alergias" value="${opt}" ${patient?.alergias?.includes(opt) ? 'checked' : ''}> ${opt}
                    </label>
                  `).join('')}
                </div>
              </div>
              <div class="form-grid">
                <div class="form-group">
                  <label>Medicamentos Contínuos</label>
                  <input type="text" name="medicamentos" placeholder="Nome dos medicamentos e dosagem" value="${patient?.medicamentos || ''}">
                </div>
                <div class="form-group">
                  <label>Suplementos em Uso</label>
                  <input type="text" name="suplementos" placeholder="Whey, Creatina, Vitaminas, etc." value="${patient?.suplementos || ''}">
                </div>
              </div>
            </div>

            <div style="display: flex; justify-content: flex-end; margin-top: 2rem;">
              <button type="button" class="btn btn-primary btn-next" data-next="habitos" style="width: auto; padding-left: 3rem; padding-right: 3rem;">
                Próximo: Hábitos e Rotina
              </button>
            </div>
          </div>

          <!-- Aba 3: Hábitos -->
          <div class="tab-content" id="tab-habitos">
            <div class="form-section">
              <h3 class="section-title">Rotina Diária</h3>
              <div class="form-grid">
                <div class="form-group">
                  <label>Refeições por dia</label>
                  <input type="number" name="refeicoes_por_dia" placeholder="Ex: 5" value="${patient?.refeicoes_por_dia || ''}">
                </div>
                <div class="form-group">
                  <label>Quantidade de Água</label>
                  <div class="input-suffix">
                    <input type="number" step="0.1" name="litros_agua" placeholder="0.0" value="${patient?.litros_agua || ''}">
                    <span>litros</span>
                  </div>
                </div>
              </div>
              <div class="form-grid">
                <div class="form-group">
                  <label>Horário que Acorda (ex: 630)</label>
                  <input type="number" name="horario_acorda" id="field-wake" placeholder="0600" value="${patient?.horario_acorda?.replace(':', '') || ''}">
                </div>
                <div class="form-group">
                  <label>Horário que Dorme (ex: 2230)</label>
                  <input type="number" name="horario_dorme" id="field-sleep" placeholder="2200" value="${patient?.horario_dorme?.replace(':', '') || ''}">
                </div>
              </div>
            </div>

            <div class="form-section">
              <h3 class="section-title">Estilo de Vida</h3>
              <div class="form-group">
                <label>Pratica atividade física?</label>
                <div style="display: flex; gap: 1.5rem; margin-bottom: 1rem;">
                  <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                    <input type="radio" name="atividade_fisica" value="true" style="width: 20px; height: 20px;" ${patient?.atividade_fisica === true ? 'checked' : ''}> Sim
                  </label>
                  <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer;">
                    <input type="radio" name="atividade_fisica" value="false" style="width: 20px; height: 20px;" ${patient?.atividade_fisica === false ? 'checked' : ''}> Não
                  </label>
                </div>
                <input type="text" name="atividade_fisica_descricao" placeholder="Qual atividade e frequência semanal?" value="${patient?.atividade_fisica_descricao || ''}">
              </div>
              <div class="form-group">
                <label>Observações Gerais</label>
                <textarea name="observacoes" placeholder="Informações adicionais relevantes..." style="width: 100%; min-height: 120px; padding: 1rem; border: 2px solid #EEE; border-radius: 12px; font-family: inherit; resize: vertical;">${patient?.observacoes || ''}</textarea>
              </div>
            </div>
            
            <div style="display: flex; justify-content: flex-end; margin-top: 2rem;">
              <button type="submit" form="patient-form" class="btn btn-primary" style="width: auto; padding-left: 4rem; padding-right: 4rem; background-color: #2E7D32;">
                ${isEditing ? 'Atualizar Cadastro' : 'Finalizar e Salvar Paciente'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </main>
  </div>
`
}

export function setupNewPatientListeners(nutriId, onSave, patientId = null) {
  const form = document.querySelector('#patient-form')
  const tabs = document.querySelectorAll('.tab-btn')
  const tabContents = document.querySelectorAll('.tab-content')
  const btnSaveHeader = document.querySelector('#btn-save-patient')

  const updateUIForTab = (tabId) => {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabId))
    tabContents.forEach(c => c.classList.toggle('active', c.id === `tab-${tabId}`))
    
    // Habilitar botão de salvar no cabeçalho apenas na última aba
    if (btnSaveHeader) {
      if (tabId === 'habitos') {
        btnSaveHeader.style.opacity = '1'
        btnSaveHeader.style.pointerEvents = 'auto'
      } else {
        btnSaveHeader.style.opacity = '0.5'
        btnSaveHeader.style.pointerEvents = 'none'
      }
    }
  }

  // Alternância de Abas
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      updateUIForTab(tab.dataset.tab)
    })
  })

  // Botões de "Próximo"
  const nextBtns = document.querySelectorAll('.btn-next')
  nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextTab = btn.dataset.next
      updateUIForTab(nextTab)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    })
  })

  // Inicializar estado do botão de salvar
  updateUIForTab('pessoal')

  // Máscara de Telefone
  const phoneInput = document.querySelector('#field-telefone')
  phoneInput?.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 11) value = value.slice(0, 11)
    
    if (value.length > 10) {
      value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3')
    } else if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{4})(\d{4}).*/, '($1) $2-$3')
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})/, '($1) $2')
    } else if (value.length > 0) {
      value = value.replace(/^(\d*)/, '($1')
    }
    e.target.value = value
  })

  // Auto-cálculo de idade
  const birthDateInput = document.querySelector('#field-birthdate')
  const ageDisplay = document.querySelector('#field-age')
  
  const calculateAge = (val) => {
    const birthDate = new Date(val)
    if (!isNaN(birthDate.getTime())) {
      const today = new Date()
      let age = today.getFullYear() - birthDate.getFullYear()
      const monthDiff = today.getMonth() - birthDate.getMonth()
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--
      }
      ageDisplay.value = `${age} anos`
    } else {
      ageDisplay.value = ''
    }
  }

  birthDateInput?.addEventListener('input', (e) => calculateAge(e.target.value))
  if (birthDateInput?.value) calculateAge(birthDateInput.value)

  // Auto-cálculo de IMC
  const weightInput = document.querySelector('#field-weight')
  const heightInput = document.querySelector('#field-height')
  const imcDisplay = document.querySelector('#field-imc')
  const imcClassDisplay = document.querySelector('#field-imc-class')

  const calculateIMC = () => {
    const w = parseFloat(weightInput.value)
    const h = parseFloat(heightInput.value) / 100 // cm para m
    if (w > 0 && h > 0) {
      const imc = (w / (h * h)).toFixed(1)
      imcDisplay.value = imc
      
      let classification = ''
      let color = ''
      
      if (imc < 18.5) {
        classification = 'Abaixo do peso'
        color = '#FFA000'
      } else if (imc < 25) {
        classification = 'Peso normal'
        color = '#2E7D32'
      } else if (imc < 30) {
        classification = 'Sobrepeso'
        color = '#F57C00'
      } else {
        classification = 'Obesidade'
        color = '#D32F2F'
      }
      
      imcClassDisplay.value = classification
      imcClassDisplay.style.color = color
    } else {
      imcDisplay.value = ''
      imcClassDisplay.value = ''
    }
  }

  weightInput?.addEventListener('input', calculateIMC)
  heightInput?.addEventListener('input', calculateIMC)
  if (weightInput?.value && heightInput?.value) calculateIMC()

  // Formatação de horários on-blur
  const formatTimeOnBlur = (e) => {
    let val = e.target.value
    if (!val) return
    let str = val.toString().padStart(4, '0')
    if (str.length === 4) {
      e.target.type = 'text' // Temporariamente muda para texto para mostrar formatado
      e.target.value = `${str.substring(0, 2)}:${str.substring(2, 4)}`
    }
  }

  const wakeInput = document.querySelector('#field-wake')
  const sleepInput = document.querySelector('#field-sleep')

  wakeInput?.addEventListener('blur', formatTimeOnBlur)
  sleepInput?.addEventListener('blur', formatTimeOnBlur)
  
  // Limpar a formatação ao focar (para permitir editar o número)
  const clearFormatOnFocus = (e) => {
    e.target.value = e.target.value.replace(':', '')
    e.target.type = 'number'
  }
  
  wakeInput?.addEventListener('focus', clearFormatOnFocus)
  sleepInput?.addEventListener('focus', clearFormatOnFocus)

  // Submissão do formulário
  form?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    
    // Processar campos complexos (arrays de checkboxes)
    const objetivos = Array.from(formData.getAll('objetivos'))
    const patologias = Array.from(formData.getAll('patologias'))
    const restricoes_alimentares = Array.from(formData.getAll('restricoes_alimentares'))
    const alergias = Array.from(formData.getAll('alergias'))
    
    // Formatar horários (ex: 630 -> "06:30")
    const formatTime = (val) => {
      if (!val) return null
      let str = val.replace(':', '').padStart(4, '0')
      return `${str.substring(0, 2)}:${str.substring(2, 4)}`
    }

    const patientPayload = {
      nutricionista_id: nutriId,
      nome: formData.get('nome'),
      data_nascimento: formData.get('data_nascimento') || null,
      sexo: formData.get('sexo'),
      email: formData.get('email'),
      telefone: formData.get('telefone'),
      peso_inicial: parseFloat(formData.get('peso_inicial')) || null,
      altura: parseFloat(formData.get('altura')) || null,
      objetivos,
      objetivo_texto: formData.get('objetivo_texto'),
      nivel_atividade: formData.get('nivel_atividade'),
      patologias,
      restricoes_alimentares,
      alergias,
      medicamentos: formData.get('medicamentos'),
      suplementos: formData.get('suplementos'),
      refeicoes_por_dia: parseInt(formData.get('refeicoes_por_dia')) || null,
      litros_agua: parseFloat(formData.get('litros_agua')) || null,
      horario_acorda: formatTime(formData.get('horario_acorda').toString()),
      horario_dorme: formatTime(formData.get('horario_dorme').toString()),
      atividade_fisica: formData.get('atividade_fisica') === 'true',
      atividade_fisica_descricao: formData.get('atividade_fisica_descricao'),
      observacoes: formData.get('observacoes')
    }

    try {
      const btn = document.querySelector('#btn-save-patient')
      if (btn) btn.disabled = true
      
      let result
      if (patientId) {
        result = await updatePatient(patientId, patientPayload)
      } else {
        result = await createPatient(patientPayload)
      }
      
      if (onSave) onSave(result)
      
    } catch (error) {
      console.error(error)
      const alert = document.querySelector('#patient-alert')
      if (alert) {
        alert.style.display = 'block'
        alert.className = 'alert alert-error'
        alert.textContent = 'Erro ao salvar paciente. Verifique os dados e tente novamente.'
      }
      const btn = document.querySelector('#btn-save-patient')
      if (btn) btn.disabled = false
    }
  })
}
