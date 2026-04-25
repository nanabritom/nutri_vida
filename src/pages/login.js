import { LogoIcon } from '../lib/icons'

export const Login = () => `
  <div class="auth-container">
    <div class="auth-card">
      <div class="logo-container">
        <div style="width: 80px; height: 80px; margin: 0 auto 1rem;">${LogoIcon}</div>
        <div class="logo">Nutri<span>Vida</span></div>
      </div>
      <h1>Bem-vinda de volta</h1>
      <p class="subtitle">Acesse sua conta para gerenciar seus pacientes</p>
      
      <div id="auth-alert" style="display: none;"></div>

      <form id="login-form">
        <div class="form-group">
          <label for="email">E-mail Profissional</label>
          <input type="email" id="email" placeholder="seu@email.com" required>
        </div>
        <div class="form-group">
          <label for="password">Senha</label>
          <input type="password" id="password" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary" id="btn-login">
          Entrar
        </button>
      </form>

      <div class="auth-footer">
        Não tem conta? <a href="#" id="link-register">Cadastre-se</a>
      </div>
    </div>
  </div>
`
