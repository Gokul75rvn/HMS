function Overview() {
  const [stats, setStats] = React.useState({
    totalPatients: 1248,
    totalDoctors: 64,
    totalAppointments: 892,
    totalRevenue: 245680
  });

  React.useEffect(() => {
    const canvas = document.getElementById('appointmentChart');
    if (canvas) {
      const ChartJS = window.Chart;
      const ctx = canvas.getContext('2d');
      new ChartJS(ctx, {
        type: 'line',
        data: {
          labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
          datasets: [{
            label: 'Appointments',
            data: [65, 78, 90, 81, 95, 72, 58],
            borderColor: '#2563eb',
            tension: 0.4
          }]
        },
        options: { plugins: { legend: { display: false } } }
      });
    }
  }, []);

  const statCards = [
    { label: 'Total Patients', value: stats.totalPatients, icon: 'users', color: 'blue' },
    { label: 'Total Doctors', value: stats.totalDoctors, icon: 'user-round-check', color: 'green' },
    { label: 'Appointments', value: stats.totalAppointments, icon: 'calendar-clock', color: 'purple' },
    { label: 'Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, icon: 'dollar-sign', color: 'orange' }
  ];

  try {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, idx) => (
            <div key={idx} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-lg flex items-center justify-center`}>
                  <div className={`icon-${stat.icon} text-xl text-${stat.color}-600`}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Weekly Appointments</h3>
          <canvas id="appointmentChart" height="80"></canvas>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Overview error:', error);
    return null;
  }
}