function DashboardHeader({ user, title }) {
  const handleLogout = async () => {
    await supabaseAuth.signOut();
    window.location.href = 'login.html';
  };

  try {
    return (
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-medium">{user.user_metadata?.fullName || 'User'}</p>
              <p className="text-xs text-gray-500">{user.email}</p>
            </div>
            <button onClick={handleLogout} className="btn-secondary">
              <div className="icon-log-out text-lg"></div>
            </button>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('DashboardHeader error:', error);
    return null;
  }
}