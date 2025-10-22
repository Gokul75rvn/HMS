function RegisterApp() {
  const [formData, setFormData] = React.useState({
    email: '', password: '', fullName: '', role: 'patient', phone: ''
  });
  const [loading, setLoading] = React.useState(false);
  const [alert, setAlert] = React.useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);

    const { data, error } = await supabaseAuth.signUp(
      formData.email,
      formData.password,
      { fullName: formData.fullName, role: formData.role, phone: formData.phone }
    );

    if (error) {
      setAlert({ type: 'error', message: error });
      setLoading(false);
      return;
    }

    setAlert({ type: 'success', message: 'Registration successful! Please check your email.' });
    setTimeout(() => window.location.href = 'login.html', 2000);
  };

  try {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold">Create Account</h1>
          </div>
          {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <input type="text" className="input-field" value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input type="email" className="input-field" value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input type="tel" className="input-field" value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Role</label>
              <select className="input-field" value={formData.role}
                onChange={(e) => setFormData({...formData, role: e.target.value})}>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="staff">Staff</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input type="password" className="input-field" value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            </div>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>
          <p className="text-center mt-6">
            Already have an account? <a href="login.html" className="text-[var(--primary-color)] font-medium">Login</a>
          </p>
        </div>
      </div>
    );
  } catch (error) {
    console.error('RegisterApp error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<RegisterApp />);