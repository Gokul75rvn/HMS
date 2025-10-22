function StaffDashboard() {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const currentUser = await supabaseAuth.getCurrentUser();
    if (!currentUser || currentUser.user_metadata?.role !== 'staff') {
      window.location.href = 'login.html';
      return;
    }
    setUser(currentUser);
  };

  if (!user) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  try {
    return (
      <div className="min-h-screen bg-gray-50">
        <DashboardHeader user={user} title="Staff Dashboard" />
        <div className="p-6">
          <StaffMain />
        </div>
      </div>
    );
  } catch (error) {
    console.error('StaffDashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<StaffDashboard />);