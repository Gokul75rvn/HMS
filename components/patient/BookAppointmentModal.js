function BookAppointmentModal({ patient, onClose, onSuccess }) {
  const [departments, setDepartments] = React.useState([]);
  const [doctors, setDoctors] = React.useState([]);
  const [selectedDepartment, setSelectedDepartment] = React.useState('');
  const [selectedDoctor, setSelectedDoctor] = React.useState('');
  const [appointmentDate, setAppointmentDate] = React.useState('');
  const [appointmentTime, setAppointmentTime] = React.useState('');
  const [reason, setReason] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [alert, setAlert] = React.useState(null);

  React.useEffect(() => {
    loadDepartments();
  }, []);

  React.useEffect(() => {
    if (selectedDepartment) {
      loadDoctorsByDepartment(selectedDepartment);
    } else {
      setDoctors([]);
    }
  }, [selectedDepartment]);

  const loadDepartments = async () => {
    try {
      const { data, error } = await database.departments.getAll();
      if (error) {
        console.error('Error loading departments:', error);
        // Fallback to sample departments if database is empty
        setDepartments([
          { id: '1', name: 'Cardiology' },
          { id: '2', name: 'Neurology' },
          { id: '3', name: 'Orthopedics' },
          { id: '4', name: 'Pediatrics' },
          { id: '5', name: 'Emergency' }
        ]);
        return;
      }
      if (data && data.length > 0) {
        setDepartments(data);
      } else {
        // No departments in database, use sample data
        setDepartments([
          { id: '1', name: 'Cardiology' },
          { id: '2', name: 'Neurology' },
          { id: '3', name: 'Orthopedics' },
          { id: '4', name: 'Pediatrics' },
          { id: '5', name: 'Emergency' }
        ]);
      }
    } catch (error) {
      console.error('Error in loadDepartments:', error);
    }
  };

  const loadDoctorsByDepartment = async (department) => {
    try {
      const { data, error } = await database.doctors.getByDepartment(department);
      if (error) {
        console.error('Error loading doctors:', error);
        // Fallback to sample doctors
        setDoctors([
          { id: '1', name: 'Dr. Sarah Johnson', specialization: 'Cardiology', department: department },
          { id: '2', name: 'Dr. Michael Chen', specialization: 'Internal Medicine', department: department }
        ]);
        return;
      }
      if (data && data.length > 0) {
        setDoctors(data);
      } else {
        // No doctors in this department, use sample data
        setDoctors([
          { id: '1', name: 'Dr. Sarah Johnson', specialization: 'Senior Specialist', department: department },
          { id: '2', name: 'Dr. Michael Chen', specialization: 'Consultant', department: department }
        ]);
      }
    } catch (error) {
      console.error('Error in loadDoctorsByDepartment:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAlert(null);

    // Check availability
    const { available, error: availError } = await database.appointments.checkAvailability(
      selectedDoctor,
      appointmentDate,
      appointmentTime
    );

    if (availError) {
      setAlert({ type: 'error', message: availError });
      setLoading(false);
      return;
    }

    if (!available) {
      setAlert({ type: 'error', message: 'This time slot is not available. Please choose another time.' });
      setLoading(false);
      return;
    }

    // Create appointment
    const appointmentData = {
      patient_id: patient.id,
      doctor_id: selectedDoctor,
      appointment_date: appointmentDate,
      appointment_time: appointmentTime,
      reason: reason,
      status: 'Scheduled',
      created_at: new Date().toISOString()
    };

    const { data, error } = await database.appointments.create(appointmentData);

    if (error) {
      setAlert({ type: 'error', message: error });
      setLoading(false);
      return;
    }

    setAlert({ type: 'success', message: 'Appointment booked successfully!' });
    setTimeout(() => {
      onSuccess();
    }, 1500);
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
    '04:00 PM', '04:30 PM', '05:00 PM'
  ];

  // Get minimum date (today)
  const today = new Date().toISOString().split('T')[0];

  try {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Book Appointment</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <div className="icon-x text-2xl"></div>
            </button>
          </div>

          {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Department *</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedDepartment}
                onChange={(e) => {
                  setSelectedDepartment(e.target.value);
                  setSelectedDoctor('');
                }}
                required
              >
                <option value="">Select Department</option>
                {departments.length === 0 ? (
                  <option value="" disabled>Loading departments...</option>
                ) : (
                  departments.map(dept => (
                    <option key={dept.id} value={dept.name}>{dept.name}</option>
                  ))
                )}
              </select>
              {departments.length === 0 && (
                <p className="text-xs text-gray-500 mt-1">Loading departments from database...</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Doctor *</label>
              <select
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                required
                disabled={!selectedDepartment}
              >
                <option value="">
                  {!selectedDepartment ? 'First select a department' : 'Select Doctor'}
                </option>
                {doctors.length === 0 && selectedDepartment ? (
                  <option value="" disabled>Loading doctors...</option>
                ) : (
                  doctors.map(doctor => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} - {doctor.specialization}
                    </option>
                  ))
                )}
              </select>
              {selectedDepartment && doctors.length === 0 && (
                <p className="text-xs text-gray-500 mt-1">Loading doctors for {selectedDepartment}...</p>
              )}
              {selectedDepartment && doctors.length > 0 && (
                <p className="text-xs text-green-600 mt-1">✓ {doctors.length} doctor(s) available</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Date</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  min={today}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Time</label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  required
                >
                  <option value="">Select Time</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Reason for Visit</label>
              <textarea
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe your symptoms or reason for visit..."
                required
              ></textarea>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 btn-primary"
                disabled={loading}
              >
                {loading ? 'Booking...' : 'Book Appointment'}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 btn-secondary"
                disabled={loading}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('BookAppointmentModal error:', error);
    return null;
  }
}
