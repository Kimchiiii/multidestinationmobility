<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <link rel="icon" type="image/png" href="{{ asset('assets/images/cupt_favicon.png') }}">
  <title>CUPT Mobility Portal | Login & Register</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', 'IBM Plex Sans Thai', -apple-system, sans-serif;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: linear-gradient(135deg, #bae6fd 0%, #e0f2fe 45%, #38bdf8 100%);
    }
    .auth-shell {
      width: 100%;
      max-width: 1020px;
      min-height: 620px;
      background: #ffffff;
      border-radius: 28px;
      overflow: hidden;
      display: grid;
      grid-template-columns: 46% 54%;
      box-shadow: 0 24px 60px rgba(15, 23, 42, 0.14);
    }
    /* Left Futuristic Visual Panel */
    .auth-left {
      position: relative;
      padding: 28px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      background:
        radial-gradient(circle at 35% 65%, rgba(255,255,255,0.92) 0%, rgba(186,230,253,0.45) 38%, transparent 62%),
        linear-gradient(160deg, #e0f2fe 0%, #bae6fd 45%, #7dd3fc 100%);
      overflow: hidden;
    }
    .auth-left::before {
      content: '';
      position: absolute;
      width: 340px;
      height: 340px;
      border-radius: 50%;
      background: radial-gradient(circle at 30% 30%, #ffffff 0%, #dbeafe 45%, #93c5fd 100%);
      bottom: 60px;
      left: -40px;
      box-shadow: 0 24px 60px rgba(56, 189, 248, 0.35), inset -12px -12px 30px rgba(59, 130, 246, 0.18);
    }
    .auth-left-logo {
      position: relative;
      z-index: 2;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }
    .auth-left-logo img {
      height: 40px;
      width: auto;
      object-fit: contain;
    }
    .auth-glass-caption {
      position: relative;
      z-index: 2;
      background: rgba(15, 23, 42, 0.24);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border: 1px solid rgba(255, 255, 255, 0.35);
      border-radius: 18px;
      padding: 18px 22px;
      color: #ffffff;
      text-align: center;
    }
    .auth-glass-caption h3 {
      font-size: 1.05rem;
      font-weight: 700;
      margin-bottom: 4px;
    }
    .auth-glass-caption p {
      font-size: 0.85rem;
      opacity: 0.92;
      margin-bottom: 12px;
    }
    .auth-dots {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 7px;
    }
    .auth-dots span {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.55);
    }
    .auth-dots span.active {
      width: 10px;
      height: 10px;
      background: #ffffff;
      box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
    }

    /* Right White Form Panel */
    .auth-right {
      padding: 44px 56px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      background: #ffffff;
    }
    .auth-heading {
      font-size: 1.65rem;
      font-weight: 800;
      color: #0f172a;
      text-align: center;
      margin-bottom: 22px;
      letter-spacing: -0.02em;
    }
    .auth-tabs {
      display: grid;
      grid-template-columns: 1fr 1fr;
      border-bottom: 1px solid #e2e8f0;
      margin-bottom: 22px;
    }
    .auth-tab-btn {
      border: none;
      background: transparent;
      padding: 10px 0;
      font-family: inherit;
      font-size: 0.88rem;
      font-weight: 700;
      color: #64748b;
      cursor: pointer;
      border-bottom: 2px solid transparent;
      transition: all 0.2s ease;
    }
    .auth-tab-btn.active {
      color: #0f172a;
      border-bottom-color: #0f172a;
    }
    .auth-input-group {
      margin-bottom: 12px;
    }
    .auth-input {
      width: 100%;
      height: 44px;
      padding: 0 14px;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-family: inherit;
      font-size: 0.86rem;
      color: #0f172a;
      background: #ffffff;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .auth-input:focus {
      border-color: #38bdf8;
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.16);
    }
    .auth-forgot {
      display: block;
      text-align: right;
      font-size: 0.76rem;
      font-weight: 600;
      color: #475569;
      text-decoration: none;
      margin-bottom: 16px;
    }
    .auth-submit-btn {
      width: 100%;
      height: 44px;
      border: none;
      border-radius: 8px;
      background: linear-gradient(90deg, #93d5ff 0%, #38bdf8 100%);
      color: #ffffff;
      font-family: inherit;
      font-size: 0.9rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(56, 189, 248, 0.32);
      transition: opacity 0.2s ease, transform 0.15s ease;
    }
    .auth-submit-btn:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }
    .match-indicator {
      font-size: 0.74rem;
      font-weight: 700;
      margin-top: 4px;
      min-height: 18px;
    }
    .match-ok { color: #10b981; }
    .match-err { color: #e11d48; }
    .quick-role-row {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid #f1f5f9;
      text-align: center;
    }
    .quick-role-label {
      font-size: 0.74rem;
      color: #64748b;
      margin-bottom: 10px;
      display: block;
    }
    .quick-role-pills {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 6px;
    }
    .quick-role-btn {
      border: 1px solid #e2e8f0;
      background: #f8fafc;
      color: #334155;
      font-family: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      padding: 5px 11px;
      border-radius: 9999px;
      cursor: pointer;
    }
    .quick-role-btn:hover {
      border-color: #38bdf8;
      color: #0284c7;
      background: #f0f9ff;
    }
    .auth-switch-foot {
      text-align: center;
      font-size: 0.8rem;
      color: #475569;
      margin-top: 18px;
    }
    .auth-switch-foot a {
      color: #0284c7;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
    }
    @media (max-width: 820px) {
      .auth-shell { grid-template-columns: 1fr; max-width: 460px; }
      .auth-left { display: none; }
      .auth-right { padding: 32px 24px; }
    }
  </style>
</head>
<body>

  <div class="auth-shell">
    <!-- Left Visual Panel -->
    <div class="auth-left">
      <a href="{{ url('/') }}" class="auth-left-logo">
        <img src="{{ asset('assets/images/cupt_logo_nobg.png') }}" alt="CUPT Logo">
      </a>

      <div class="auth-glass-caption">
        <h3>Welcome to the community</h3>
        <p>Login to explore 35 Thai Universities</p>
        <div class="auth-dots">
          <span></span><span></span><span class="active"></span><span></span><span></span>
        </div>
      </div>
    </div>

    <!-- Right Form Panel -->
    <div class="auth-right">
      <h1 class="auth-heading" id="authHeading">Login your account!</h1>

      <div class="auth-tabs">
        <button type="button" class="auth-tab-btn active" id="tabLogin" onclick="switchAuthMode('login')">Login</button>
        <button type="button" class="auth-tab-btn" id="tabRegister" onclick="switchAuthMode('register')">Register</button>
      </div>

      <!-- Validation Errors -->
      @if ($errors->any())
        <div style="background:#fff1f2; border:1px solid #fecdd3; color:#be123c; padding:10px 14px; border-radius:8px; font-size:0.78rem; font-weight:600; margin-bottom:14px;">
          {{ $errors->first() }}
        </div>
      @endif

      <!-- REAL LARAVEL LOGIN FORM -->
      <form id="loginForm" method="POST" action="{{ route('login.post') }}">
        @csrf
        <div class="auth-input-group">
          <input type="email" name="email" id="loginEmail" class="auth-input" placeholder="Email" value="{{ old('email') }}" required>
        </div>
        <div class="auth-input-group">
          <input type="password" name="password" id="loginPassword" class="auth-input" placeholder="Password" required>
        </div>
        <a href="#" class="auth-forgot" onclick="event.preventDefault(); alert('Please contact CUPT or your University Admin to reset your password.');">Forgot password?</a>
        <button type="submit" class="auth-submit-btn">Continue</button>

        <div class="auth-switch-foot">
          Don't have an account? <a onclick="switchAuthMode('register')">Sign up</a>
        </div>
      </form>

      <!-- REAL LARAVEL REGISTER FORM (Passport No., Email, Full Name, Password + Confirm Match) -->
      <form id="registerForm" method="POST" action="{{ route('register.post') }}" style="display:none;" onsubmit="return checkPasswordMatch();">
        @csrf
        <div class="auth-input-group">
          <input type="text" name="name" id="regName" class="auth-input" placeholder="Full Name (ชื่อ-นามสกุล)" value="{{ old('name') }}" required>
        </div>
        <div class="auth-input-group">
          <input type="text" name="passport_no" id="regPassport" class="auth-input" placeholder="Passport No. (หมายเลขหนังสือเดินทาง)" value="{{ old('passport_no') }}" required>
        </div>
        <div class="auth-input-group">
          <input type="email" name="email" id="regEmail" class="auth-input" placeholder="Email (อีเมล)" value="{{ old('email') }}" required>
        </div>
        <div class="auth-input-group">
          <input type="password" name="password" id="regPassword" class="auth-input" placeholder="Password (min 6 characters)" minlength="6" required oninput="checkPasswordMatch()">
        </div>
        <div class="auth-input-group">
          <input type="password" name="password_confirmation" id="regConfirmPassword" class="auth-input" placeholder="Confirm Password (ยืนยันรหัสผ่าน)" minlength="6" required oninput="checkPasswordMatch()">
          <div id="pwMatchMsg" class="match-indicator"></div>
        </div>
        <button type="submit" class="auth-submit-btn" id="btnRegisterSubmit">Sign up</button>

        <div class="auth-switch-foot">
          Already have an account? <a onclick="switchAuthMode('login')">Sign in</a>
        </div>
      </form>
    </div>
  </div>

  <script>
    const PORTAL_URL = "{{ url('/') }}";

    function switchAuthMode(mode) {
      const isReg = mode === 'register';
      document.getElementById('loginForm').style.display = isReg ? 'none' : 'block';
      document.getElementById('registerForm').style.display = isReg ? 'block' : 'none';
      document.getElementById('tabLogin').classList.toggle('active', !isReg);
      document.getElementById('tabRegister').classList.toggle('active', isReg);
      document.getElementById('authHeading').textContent = isReg ? 'Create your account!' : 'Login your account!';
    }

    function checkPasswordMatch() {
      const pw = document.getElementById('regPassword').value;
      const cpw = document.getElementById('regConfirmPassword').value;
      const msg = document.getElementById('pwMatchMsg');
      if (!cpw) { msg.textContent = ''; return false; }
      if (pw === cpw) {
        msg.textContent = '✓ Passwords match';
        msg.className = 'match-indicator match-ok';
        return true;
      } else {
        msg.textContent = '✕ Passwords do not match';
        msg.className = 'match-indicator match-err';
        return false;
      }
    }

    function handleLoginSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      let role = 'student';
      if (email.includes('cupt')) role = 'cupt_admin';
      else if (email.includes('cmu') || email.includes('admin')) role = 'uni_admin';
      localStorage.setItem('cupt_active_role', role);
      window.location.href = PORTAL_URL;
    }

    function quickDemoLogin(role) {
      localStorage.setItem('cupt_active_role', role);
      window.location.href = PORTAL_URL;
    }

    function handleRegisterSubmit(e) {
      e.preventDefault();
      if (!checkPasswordMatch()) {
        document.getElementById('regConfirmPassword').focus();
        return;
      }
      const user = {
        name: document.getElementById('regName').value.trim(),
        passport: document.getElementById('regPassport').value.trim(),
        email: document.getElementById('regEmail').value.trim()
      };
      localStorage.setItem('cupt_registered_student', JSON.stringify(user));
      localStorage.setItem('cupt_active_role', 'student');
      alert(`Registration successful! Welcome ${user.name} (Passport: ${user.passport})`);
      window.location.href = PORTAL_URL;
    }

    // Auto-open register tab if URL ends with /register
    if (window.location.pathname.includes('register')) {
      switchAuthMode('register');
    }
  </script>
</body>
</html>
