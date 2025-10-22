function StaffManagement() {
  const [staff, setStaff] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    loadStaff();
  }, []);

  const loadStaff = async () => {
    setLoading(true);
    const { data } = await database.staff.getAll();
    if (data) setStaff(data);
    setLoading(false);
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading staff...</div>;
  }

  try {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Staff Management</h2>
          <button className="btn-primary">
            <div className="icon-user-plus text-lg inline mr-2"></div>Add Staff
          </button>
        </div>
        <div className="card">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Name</th>
                  <th className="text-left py-3 px-4">Role</th>
                  <th className="text-left py-3 px-4">Department</th>
                  <th className="text-left py-3 px-4">Phone</th>
                  <th className="text-left py-3 px-4">Email</th>
                  <th className="text-left py-3 px-4">Status</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {staff.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-8 text-gray-500">No staff members found</td>
                  </tr>
                ) : (
                  staff.map(member => (
                    <tr key={member.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{member.name}</td>
                      <td className="py-3 px-4">{member.role}</td>
                      <td className="py-3 px-4">{member.department}</td>
                      <td className="py-3 px-4">{member.phone}</td>
                      <td className="py-3 px-4">{member.email}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-sm ${
                          member.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                        }`}>{member.status}</span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-blue-600 hover:text-blue-800 mr-2" title="Edit">
                          <div className="icon-pencil text-lg"></div>
                        </button>
                        <button 
                          className="text-red-600 hover:text-red-800"
                          title="Delete"
                          onClick={async () => {
                            if (confirm('Are you sure you want to remove this staff member?')) {
                              await database.staff.update(member.id, { status: 'Inactive' });
                              loadStaff();
                            }
                          }}
                        >
                          <div className="icon-trash-2 text-lg"></div>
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
    console.error('StaffManagement error:', error);
    return null;
  }
}