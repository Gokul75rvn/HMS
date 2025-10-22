function DoctorManagement() {
  const [doctors, setDoctors] = React.useState([
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiology', email: 'sarah.j@hospital.com', phone: '555-0101', status: 'Active' },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurology', email: 'michael.c@hospital.com', phone: '555-0102', status: 'Active' },
    { id: 3, name: 'Dr. Emily Davis', specialty: 'Pediatrics', email: 'emily.d@hospital.com', phone: '555-0103', status: 'Active' }
  ]);
  const [showAddModal, setShowAddModal] = React.useState(false);

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Doctor Management</h2>
          <button onClick={() => setShowAddModal(true)} className="btn-primary">
            <div className="icon-plus text-lg inline mr-2"></div>Add Doctor
          </button>
        </div>
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Specialty</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Phone</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map(doctor => (
                  <tr key={doctor.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{doctor.name}</td>
                    <td className="py-3 px-4">{doctor.specialty}</td>
                    <td className="py-3 px-4">{doctor.email}</td>
                    <td className="py-3 px-4">{doctor.phone}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">{doctor.status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800 mr-2">
                        <div className="icon-pencil text-lg"></div>
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <div className="icon-trash-2 text-lg"></div>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('DoctorManagement error:', error);
    return null;
  }
}