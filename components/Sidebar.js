function Sidebar({ activeTab, setActiveTab, role }) {
  const adminMenus = [
    { id: 'overview', icon: 'layout-dashboard', label: 'Overview' },
    { id: 'doctors', icon: 'user-round-check', label: 'Doctors' },
    { id: 'patients', icon: 'users', label: 'Patients' },
    { id: 'staff', icon: 'user-round-cog', label: 'Staff' },
    { id: 'appointments', icon: 'calendar-clock', label: 'Appointments' },
    { id: 'departments', icon: 'building-2', label: 'Departments' },
    { id: 'inventory', icon: 'package', label: 'Inventory' },
    { id: 'billing', icon: 'receipt', label: 'Billing' }
  ];

  const menus = role === 'admin' ? adminMenus : [];

  try {
    return (
      <aside className="w-64 bg-white border-r border-gray-200 h-screen">
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
              <div className="icon-hospital text-xl text-white"></div>
            </div>
            <span className="text-xl font-bold text-[var(--primary-color)]">MediCare</span>
          </div>
          <nav className="space-y-2">
            {menus.map(menu => (
              <button
                key={menu.id}
                onClick={() => setActiveTab(menu.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === menu.id ? 'bg-blue-50 text-[var(--primary-color)]' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <div className={`icon-${menu.icon} text-lg`}></div>
                <span className="font-medium">{menu.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </aside>
    );
  } catch (error) {
    console.error('Sidebar error:', error);
    return null;
  }
}