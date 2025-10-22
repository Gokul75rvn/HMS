function DoctorMain() {
  const [appointments, setAppointments] = React.useState([]);
  const [doctor, setDoctor] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [todayCount, setTodayCount] = React.useState(0);
  const [upcomingCount, setUpcomingCount] = React.useState(0);
  const [selectedPatient, setSelectedPatient] = React.useState(null);

  React.useEffect(() => {
    loadDoctorData();
  }, []);

  const loadDoctorData = async () => {
    try {
      const user = await supabaseAuth.getCurrentUser();
      if (!user) return;

      // Get doctor profile
      const { data: doctorData } = await database.doctors.getByUserId(user.id);
      if (doctorData) {
        setDoctor(doctorData);
        
        // Load appointments
        const { data: aptsData } = await database.appointments.getByDoctorId(doctorData.id);
        if (aptsData) {
          setAppointments(aptsData);
          
          // Count today's appointments
          const today = new Date().toISOString().split('T')[0];
          const todayApts = aptsData.filter(apt => apt.appointment_date === today);
          setTodayCount(todayApts.length);
          
          // Count upcoming appointments
          const upcoming = aptsData.filter(apt => 
            apt.appointment_date >= today && 
            (apt.status === 'Scheduled' || apt.status === 'Confirmed')
          );
          setUpcomingCount(upcoming.length);
        }
      }
    } catch (error) {
      console.error('Error loading doctor data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (aptId, newStatus) => {
    await database.appointments.update(aptId, { status: newStatus });
    loadDoctorData();
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(apt => apt.appointment_date === today);
  const upcomingAppointments = appointments.filter(apt => 
    apt.appointment_date > today && 
    (apt.status === 'Scheduled' || apt.status === 'Confirmed')
  );

  try {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-2">Welcome, {doctor?.name}</h2>
          <p className="text-blue-100">{doctor?.specialization} • {doctor?.department}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Today's Appointments</p>
                <p className="text-3xl font-bold">{todayCount}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="icon-calendar text-xl text-blue-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Upcoming</p>
                <p className="text-3xl font-bold">{upcomingCount}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="icon-clock text-xl text-green-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Patients</p>
                <p className="text-3xl font-bold">{appointments.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <div className="icon-users text-xl text-purple-600"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Today's Appointments</h3>
          {todaysAppointments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No appointments for today</p>
          ) : (
            <div className="space-y-3">
              {todaysAppointments.map(apt => (
                <div key={apt.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex-1">
                    <p className="font-medium">{apt.patient?.name}</p>
                    <p className="text-sm text-gray-600">Age: {
                      apt.patient?.date_of_birth ? 
                      new Date().getFullYear() - new Date(apt.patient.date_of_birth).getFullYear() : 
                      'N/A'
                    } • Phone: {apt.patient?.phone}</p>
                    <p className="text-xs text-gray-500 mt-1">Reason: {apt.reason}</p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="font-medium">{apt.appointment_time}</p>
                    <select
                      className="text-xs mt-1 px-2 py-1 rounded border border-gray-300"
                      value={apt.status}
                      onChange={(e) => handleStatusUpdate(apt.id, e.target.value)}
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                  <button 
                    className="btn-primary text-sm"
                    onClick={() => setSelectedPatient(apt.patient)}
                  >
                    View Patient
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold mb-4">Upcoming Appointments</h3>
          {upcomingAppointments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No upcoming appointments</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-3">Date</th>
                    <th className="text-left py-2 px-3">Time</th>
                    <th className="text-left py-2 px-3">Patient</th>
                    <th className="text-left py-2 px-3">Contact</th>
                    <th className="text-left py-2 px-3">Reason</th>
                    <th className="text-left py-2 px-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingAppointments.slice(0, 10).map(apt => (
                    <tr key={apt.id} className="border-b hover:bg-gray-50">
                      <td className="py-2 px-3">{apt.appointment_date}</td>
                      <td className="py-2 px-3">{apt.appointment_time}</td>
                      <td className="py-2 px-3 font-medium">{apt.patient?.name}</td>
                      <td className="py-2 px-3 text-sm">{apt.patient?.phone}</td>
                      <td className="py-2 px-3 text-sm max-w-xs truncate">{apt.reason}</td>
                      <td className="py-2 px-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          apt.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                        }`}>{apt.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {selectedPatient && (
          <PatientDetailsModal 
            patient={selectedPatient}
            onClose={() => setSelectedPatient(null)}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('DoctorMain error:', error);
    return null;
  }
}