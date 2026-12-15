<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="csrf-token" content="{{ csrf_token() }}">
  <link rel="icon" type="image/png" href="{{ asset('assets/images/cupt_favicon.png') }}">
  <title>CUPT Super Admin | Role & University Settings</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Sans+Thai:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', 'IBM Plex Sans Thai', -apple-system, sans-serif;
      background: #f6f8fb;
      color: #0f172a;
      min-height: 100vh;
      padding: 24px;
    }
    .wrap { max-width: 1120px; margin: 0 auto; }
    .topbar {
      display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px;
      background: #ffffff; border: 1px solid #e5e9f2; border-radius: 18px; padding: 14px 20px; margin-bottom: 20px;
    }
    .btn-back {
      text-decoration: none; border: 1px solid #cbd5e1; background: #ffffff; color: #0f172a;
      padding: 8px 16px; border-radius: 9999px; font-size: 0.82rem; font-weight: 700;
    }
    .card {
      background: #ffffff; border: 1px solid #e5e9f2; border-radius: 20px; padding: 22px; overflow-x: auto;
    }
    .alert-ok {
      background: #ecfdf5; border: 1px solid #a7f3d0; color: #047857; padding: 12px 16px;
      border-radius: 12px; font-size: 0.84rem; font-weight: 700; margin-bottom: 16px;
    }
    table { width: 100%; border-collapse: collapse; min-width: 720px; }
    th, td { padding: 12px 10px; border-bottom: 1px solid #eef2f8; text-align: left; font-size: 0.84rem; }
    th { font-size: 0.74rem; text-transform: uppercase; color: #64748b; font-weight: 800; }
    select {
      padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-family: inherit; font-size: 0.8rem; background: #fff;
    }
    .btn-save {
      border: none; background: #000000; color: #ffffff; padding: 7px 14px; border-radius: 8px;
      font-family: inherit; font-size: 0.78rem; font-weight: 700; cursor: pointer;
    }
    .btn-save:hover { opacity: 0.85; }
    .badge {
      display: inline-block; padding: 3px 9px; border-radius: 9999px; font-size: 0.7rem; font-weight: 800;
    }
    .badge-cupt { background: #ede9fe; color: #5b21b6; }
    .badge-uni { background: #e0f2fe; color: #0369a1; }
    .badge-stu { background: #f1f5f9; color: #475569; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="topbar">
      <div style="display:flex; align-items:center; gap:14px;">
        <img src="{{ asset('assets/images/cupt_logo_nobg.png') }}" alt="CUPT" style="height:38px;">
        <div>
          <h1 style="font-size:1.15rem; font-weight:800;">Super Admin • Role & University Settings</h1>
          <div style="font-size:0.78rem; color:#64748b;">Assign user roles (Student / University Admin / CUPT Super Admin) and affiliated university</div>
        </div>
      </div>
      <a href="{{ route('mobility.index') }}" class="btn-back">← Back to Mobility Portal</a>
    </div>

    @if (session('status'))
      <div class="alert-ok">{{ session('status') }}</div>
    @endif

    <div class="card">
      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Current Role</th>
            <th>Assign Role</th>
            <th>Assign University</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @foreach ($users as $u)
            <tr>
              <td>
                <div style="font-weight:800; color:#0f172a;">{{ $u->name }}</div>
                <div style="font-size:0.76rem; color:#64748b;">{{ $u->email }}</div>
              </td>
              <td>
                <span class="badge {{ $u->role === 'cupt_admin' ? 'badge-cupt' : ($u->role === 'uni_admin' ? 'badge-uni' : 'badge-stu') }}">
                  {{ $u->role }}
                </span>
                @if ($u->university_abbr)
                  <span style="font-size:0.74rem; font-weight:700; color:#334155; margin-left:4px;">({{ $u->university_abbr }})</span>
                @endif
              </td>
              <form method="POST" action="{{ route('admin.roles.update', $u->id) }}">
                @csrf
                <td>
                  <select name="role">
                    <option value="student" {{ $u->role === 'student' ? 'selected' : '' }}>Student</option>
                    <option value="uni_admin" {{ $u->role === 'uni_admin' ? 'selected' : '' }}>University Admin</option>
                    <option value="cupt_admin" {{ $u->role === 'cupt_admin' ? 'selected' : '' }}>CUPT Super Admin</option>
                  </select>
                </td>
                <td>
                  <select name="university_abbr">
                    <option value="">-- None / CUPT Central --</option>
                    <option value="CUPT" {{ $u->university_abbr === 'CUPT' ? 'selected' : '' }}>CUPT (Central)</option>
                    @foreach ($universities as $uni)
                      <option value="{{ $uni['abbr'] }}" {{ $u->university_abbr === $uni['abbr'] ? 'selected' : '' }}>
                        {{ $uni['abbr'] }} - {{ $uni['name_en'] }}
                      </option>
                    @endforeach
                  </select>
                </td>
                <td>
                  <button type="submit" class="btn-save">Save</button>
                </td>
              </form>
            </tr>
          @endforeach
        </tbody>
      </table>
    </div>
  </div>
</body>
</html>
