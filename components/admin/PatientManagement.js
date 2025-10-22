function PatientManagement() {
  const [patients, setPatients] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [showAddModal, setShowAddModal] = React.useState(false);

  React.useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    setLoading(true);
    const { data } = await database.patients.getAll();
    if (data) setPatients(data);
    setLoading(false);
  };

  const handleSearch = async () => {
    if (searchTerm.trim()) {
      const { data } = await database.patients.search(searchTerm);
      if (data) setPatients(data);
    } else {
      loadPatients();
    }
  };

  const calculateAge = (dob) => {
    if (!dob) return 'N/A';
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading patients...</div>;
  }

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Patient Management</h2>
          <button className="btn-primary" onClick={() => setShowAddModal(true)}>
            <div className="icon-user-plus text-lg inline mr-2"></div>Add Patient
          </button>
        </div>

        <div className="card">
          <div className="mb-4 flex gap-2">
            <input
              type="text"
              placeholder="Search by name, phone, or email..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button onClick={handleSearch} className="btn-primary">Search</button>
            <button onClick={() => { setSearchTerm(''); loadPatients(); }} className="btn-secondary">Clear</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Patient Name</th>
                  <th className="text-left py-3 px-4">Age</th>
                  <th className="text-left py-3 px-4">Gender</th>
                  <th className="text-left py-3 px-4">Phone</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {patients.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-gray-500">No patients found</td>
                  </tr>
                ) : (
                  patients.map(patient => (
                    <tr key={patient.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{patient.name}</td>
                      <td className="py-3 px-4">{calculateAge(patient.date_of_birth)}</td>
                      <td className="py-3 px-4">{patient.gender}</td>
                      <td className="py-3 px-4">{patient.phone}</td>
                      <td className="py-3 px-4">{patient.email}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-sm ${
                          patient.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}>{patient.status}</span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-blue-600 hover:text-blue-800 mr-2" title="View Details">
                          <div className="icon-eye text-lg"></div>
                        </button>
                        <button 
                          className="text-blue-600 hover:text-blue-800"
                          title="Edit"
                          onClick={async () => {
                            const newStatus = patient.status === 'Active' ? 'Inactive' : 'Active';
                            await database.patients.update(patient.id, { status: newStatus });
                            loadPatients();
                          }}
                        >
                          <div className="icon-pencil text-lg"></div>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showAddModal && (
          <AddPatientModal 
            onClose={() => setShowAddModal(false)}
            onSuccess={() => {
              setShowAddModal(false);
              loadPatients();
            }}
          />
        )}
      </div>
    );
  } catch (error) {
    console.error('PatientManagement error:', error);
    return null;
  }
}