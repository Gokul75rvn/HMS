function DepartmentManagement() {
  const [departments, setDepartments] = React.useState([
    { id: 1, name: 'Cardiology', head: 'Dr. Sarah Johnson', staff: 12, rooms: 8, patients: 45 },
    { id: 2, name: 'Neurology', head: 'Dr. Michael Chen', staff: 10, rooms: 6, patients: 32 },
    { id: 3, name: 'Pediatrics', head: 'Dr. Emily Davis', staff: 15, rooms: 10, patients: 58 },
    { id: 4, name: 'Emergency', head: 'Dr. James Wilson', staff: 20, rooms: 12, patients: 78 }
  ]);

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Department Management</h2>
          <button className="btn-primary">
            <div className="icon-plus text-lg inline mr-2"></div>Add Department
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {departments.map(dept => (
            <div key={dept.id} className="card">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{dept.name}</h3>
                  <p className="text-sm text-gray-500">Head: {dept.head}</p>
                </div>
                <button className="text-blue-600">
                  <div className="icon-pencil text-lg"></div>
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{dept.staff}</p>
                  <p className="text-xs text-gray-500">Staff</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{dept.rooms}</p>
                  <p className="text-xs text-gray-500">Rooms</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{dept.patients}</p>
                  <p className="text-xs text-gray-500">Patients</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('DepartmentManagement error:', error);
    return null;
  }
}