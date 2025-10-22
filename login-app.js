function LoginApp() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [alert, setAlert] = React.useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);

    const { data, error } = await supabaseAuth.signIn(email, password);
    
    if (error) {
      setAlert({ type: 'error', message: error });
      setLoading(false);
      return;
    }

    const user = data.user;
    const role = user.user_metadata?.role || 'patient';
    
    switch(role) {
      case 'admin':
        window.location.href = 'admin-dashboard.html';
        break;
      case 'doctor':
        window.location.href = 'doctor-dashboard.html';
        break;
      case 'staff':
        window.location.href = 'staff-dashboard.html';
        break;
      default:
        window.location.href = 'patient-dashboard.html';
    }
  };

  try {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[var(--primary-color)] rounded-xl flex items-center justify-center mx-auto mb-4">
              <div className="icon-hospital text-2xl text-white"></div>
            </div>
            <h1 className="text-3xl font-bold text-[var(--text-primary)]">Welcome Back</h1>
            <p className="text-[var(--text-secondary)] mt-2">Login to access your dashboard</p>
          </div>

          {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                className="input-field"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                className="input-field"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center mt-6 text-[var(--text-secondary)]">
            Don't have an account? <a href="register.html" className="text-[var(--primary-color)] font-medium">Register</a>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('LoginApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<LoginApp />);