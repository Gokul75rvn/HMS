function PatientMain() {
  const [upcomingAppointments, setUpcomingAppointments] = React.useState([]);
  const [prescriptions, setPrescriptions] = React.useState([]);
  const [medicalRecords, setMedicalRecords] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showBookingModal, setShowBookingModal] = React.useState(false);
  const [patient, setPatient] = React.useState(null);

  React.useEffect(() => {
    loadPatientData();
  }, []);

  const loadPatientData = async () => {
    try {
      const user = await supabaseAuth.getCurrentUser();
      if (!user) return;

      // Get patient profile
      const { data: patientData } = await database.patients.getByUserId(user.id);
      if (patientData) {
        setPatient(patientData);
        
        // Load appointments
        const { data: aptsData } = await database.appointments.getUpcoming(patientData.id);
        setUpcomingAppointments(aptsData || []);

        // Load prescriptions
        const { data: presData } = await database.prescriptions.getActive(patientData.id);
        setPrescriptions(presData || []);

        // Load medical records
        const { data: recordsData } = await database.medicalRecords.getByPatientId(patientData.id);
        setMedicalRecords(recordsData || []);
      }
    } catch (error) {
      console.error('Error loading patient data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  try {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Upcoming Appointments</p>
                <p className="text-3xl font-bold">{upcomingAppointments.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="icon-calendar text-xl text-blue-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Active Prescriptions</p>
                <p className="text-3xl font-bold">{prescriptions.length}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="icon-pill text-xl text-green-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Medical Records</p>
                <p className="text-3xl font-bold">{medicalRecords.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <div className="icon-file-text text-xl text-purple-600"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Upcoming Appointments</h3>
            <button className="btn-primary" onClick={() => setShowBookingModal(true)}>
              Book Appointment
            </button>
          </div>
          {upcomingAppointments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No upcoming appointments</p>
          ) : (
            <div className="space-y-3">
              {upcomingAppointments.map(apt => (
                <div key={apt.id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div>
                    <p className="font-medium">{apt.doctor?.name || 'Doctor'}</p>
                    <p className="text-sm text-gray-600">{apt.doctor?.specialization || 'General'}</p>
                    <p className="text-xs text-gray-500 mt-1">Status: {apt.status}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{apt.appointment_date}</p>
                    <p className="text-sm text-gray-600">{apt.appointment_time}</p>
                    <button 
                      onClick={async () => {
                        if (confirm('Cancel this appointment?')) {
                          await database.appointments.cancel(apt.id);
                          loadPatientData();
                        }
                      }}
                      className="text-xs text-red-600 hover:text-red-800 mt-2"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Active Prescriptions</h3>
            {prescriptions.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No active prescriptions</p>
            ) : (
              <div className="space-y-3">
                {prescriptions.slice(0, 3).map(pres => (
                  <div key={pres.id} className="p-3 bg-green-50 rounded-lg">
                    <p className="font-medium">{pres.medication_name}</p>
                    <p className="text-sm text-gray-600">{pres.dosage} - {pres.frequency}</p>
                    <p className="text-xs text-gray-500">Until: {pres.end_date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Recent Medical Records</h3>
            {medicalRecords.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No medical records</p>
            ) : (
              <div className="space-y-3">
                {medicalRecords.slice(0, 3).map(record => (
                  <div key={record.id} className="p-3 bg-purple-50 rounded-lg">
                    <p className="font-medium">{record.diagnosis}</p>
                    <p className="text-sm text-gray-600">{record.doctor?.name}</p>
                    <p className="text-xs text-gray-500">{record.visit_date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {showBookingModal && (
          <BookAppointmentModal 
            patient={patient}
            onClose={() => setShowBookingModal(false)}
            onSuccess={() => {
              setShowBookingModal(false);
              loadPatientData();
            }}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('PatientMain error:', error);
    return null;
  }
}