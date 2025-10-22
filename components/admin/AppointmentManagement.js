function AppointmentManagement() {
  const [appointments, setAppointments] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [filter, setFilter] = React.useState('all');

  React.useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    setLoading(true);
    const { data } = await database.appointments.getAll();
    if (data) setAppointments(data);
    setLoading(false);
  };

  const handleStatusUpdate = async (id, newStatus) => {
    const { error } = await database.appointments.update(id, { 
      status: newStatus,
      updated_at: new Date().toISOString()
    });
    if (!error) {
      loadAppointments();
    }
  };

  const handleCancel = async (id) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      const { error } = await database.appointments.cancel(id);
      if (!error) {
        loadAppointments();
      }
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Confirmed': return 'bg-green-100 text-green-700';
      case 'Scheduled': return 'bg-blue-100 text-blue-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      case 'Completed': return 'bg-gray-100 text-gray-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading appointments...</div>;
  }

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Appointment Management</h2>
          <button className="btn-primary">
            <div className="icon-calendar-plus text-lg inline mr-2"></div>Schedule Appointment
          </button>
        </div>

        <div className="card">
          <div className="mb-4 flex gap-2">
            <select 
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All Appointments</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Patient</th>
                  <th className="text-left py-3 px-4">Doctor</th>
                  <th className="text-left py-3 px-4">Date</th>
                  <th className="text-left py-3 px-4">Time</th>
                  <th className="text-left py-3 px-4">Reason</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-gray-500">No appointments found</td>
                  </tr>
                ) : (
                  filteredAppointments.map(apt => (
                    <tr key={apt.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">
                        {apt.patient?.name || 'N/A'}
                        <br/>
                        <span className="text-xs text-gray-500">{apt.patient?.phone}</span>
                      </td>
                      <td className="py-3 px-4">
                        {apt.doctor?.name || 'N/A'}
                        <br/>
                        <span className="text-xs text-gray-500">{apt.doctor?.specialization}</span>
                      </td>
                      <td className="py-3 px-4">{apt.appointment_date}</td>
                      <td className="py-3 px-4">{apt.appointment_time}</td>
                      <td className="py-3 px-4 max-w-xs truncate" title={apt.reason}>{apt.reason}</td>
                      <td className="py-3 px-4">
                        <select 
                          className={`px-2 py-1 rounded text-sm ${getStatusColor(apt.status)} border-none cursor-pointer`}
                          value={apt.status}
                          onChange={(e) => handleStatusUpdate(apt.id, e.target.value)}
                        >
                          <option value="Scheduled">Scheduled</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Pending">Pending</option>
                          <option value="Completed">Completed</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-blue-600 hover:text-blue-800 mr-2" title="Edit">
                          <div className="icon-pencil text-lg"></div>
                        </button>
                        <button 
                          className="text-red-600 hover:text-red-800"
                          onClick={() => handleCancel(apt.id)}
                          title="Cancel"
                        >
                          <div className="icon-x text-lg"></div>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AppointmentManagement error:', error);
    return null;
  }
}