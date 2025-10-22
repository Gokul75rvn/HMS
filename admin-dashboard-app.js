function AdminDashboard() {
  const [activeTab, setActiveTab] = React.useState('overview');
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const currentUser = await supabaseAuth.getCurrentUser();
    if (!currentUser || currentUser.user_metadata?.role !== 'admin') {
      window.location.href = 'login.html';
      return;
    }
    setUser(currentUser);
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'overview': return <Overview />;
      case 'doctors': return <DoctorManagement />;
      case 'patients': return <PatientManagement />;
      case 'staff': return <StaffManagement />;
      case 'appointments': return <AppointmentManagement />;
      case 'departments': return <DepartmentManagement />;
      case 'inventory': return <InventoryManagement />;
      case 'billing': return <BillingManagement />;
      default: return <Overview />;
    }
  };

  if (!user) return <div className="flex items-center justify-center h-screen">Loading...</div>;

  try {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} role="admin" />
        <div className="flex-1 overflow-auto">
          <DashboardHeader user={user} title="Admin Dashboard" />
          <div className="p-6">{renderContent()}</div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminDashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AdminDashboard />);