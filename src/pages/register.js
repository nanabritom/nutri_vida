import { LogoIcon } from '../lib/icons'

export const Register = () => `
  <div class="auth-container">
    <div class="auth-card">
      <div class="logo-container">
        <div style="width: 80px; height: 80px; margin: 0 auto 1rem;">${LogoIcon}</div>
        <div class="logo">Nutri<span>Vida</span></div>
      </div>
      <h1>Criar sua conta</h1>
      <p class="subtitle">Junte-se à maior rede de nutricionistas</p>
      
      <div id="auth-alert" style="display: none;"></div>

      <form id="register-form">
        <div class="form-group">
          <label for="nome">Nome Completo</label>
          <input type="text" id="nome" placeholder="Seu nome completo" required>
        </div>
        <div class="form-group">
          <label for="email">E-mail Profissional</label>
          <input type="email" id="email" placeholder="seu@email.com" required>
        </div>
        <div class="form-group">
          <label for="password">Senha (mín. 6 caracteres)</label>
          <input type="password" id="password" placeholder="••••••••" required minlength="6">
        </div>
        <div class="form-group">
          <label for="confirm-password">Confirmar Senha</label>
          <input type="password" id="confirm-password" placeholder="••••••••" required minlength="6">
        </div>
        <button type="submit" class="btn btn-primary" id="btn-register">
          Criar conta
        </button>
      </form>

      <div class="auth-footer">
        Já tem conta? <a href="#" id="link-login">Faça login</a>
      </div>
    </div>
  </div>
`
