function StaffMain() {
  const [tasks, setTasks] = React.useState([]);
  const [staff, setStaff] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [pendingCount, setPendingCount] = React.useState(0);
  const [completedCount, setCompletedCount] = React.useState(0);

  React.useEffect(() => {
    loadStaffData();
  }, []);

  const loadStaffData = async () => {
    try {
      const user = await supabaseAuth.getCurrentUser();
      if (!user) return;

      // Get staff profile
      const { data: staffData } = await database.staff.getByUserId(user.id);
      if (staffData) {
        setStaff(staffData);
        
        // Load tasks
        const { data: tasksData } = await database.staffTasks.getByStaffId(staffData.id);
        if (tasksData) {
          setTasks(tasksData);
          setPendingCount(tasksData.filter(t => t.status === 'Pending').length);
          setCompletedCount(tasksData.filter(t => t.status === 'Completed').length);
        }
      }
    } catch (error) {
      console.error('Error loading staff data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteTask = async (taskId) => {
    const { error } = await database.staffTasks.complete(taskId);
    if (!error) {
      loadStaffData();
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    const { error } = await database.staffTasks.update(taskId, { status: newStatus });
    if (!error) {
      loadStaffData();
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'High': return 'bg-red-100 text-red-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Low': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-700';
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  try {
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl">
          <h2 className="text-2xl font-bold mb-2">Welcome, {staff?.name}</h2>
          <p className="text-purple-100">{staff?.role} • {staff?.department}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Total Tasks</p>
                <p className="text-3xl font-bold">{tasks.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="icon-list text-xl text-blue-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Pending</p>
                <p className="text-3xl font-bold">{pendingCount}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <div className="icon-clock text-xl text-yellow-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Completed</p>
                <p className="text-3xl font-bold">{completedCount}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <div className="icon-check-circle text-xl text-green-600"></div>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">In Progress</p>
                <p className="text-3xl font-bold">{tasks.filter(t => t.status === 'In Progress').length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <div className="icon-activity text-xl text-purple-600"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold mb-4">My Tasks</h3>
          {tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tasks assigned</p>
          ) : (
            <div className="space-y-3">
              {tasks.map(task => (
                <div key={task.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-lg">{task.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="text-xs text-gray-500">
                      {task.due_date && `Due: ${task.due_date}`}
                    </div>
                    <div className="flex gap-2">
                      {task.status !== 'Completed' && (
                        <>
                          <button
                            onClick={() => handleUpdateTaskStatus(task.id, 'In Progress')}
                            className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
                          >
                            Start
                          </button>
                          <button
                            onClick={() => handleCompleteTask(task.id)}
                            className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600"
                          >
                            Complete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full btn-primary text-left flex items-center gap-3">
                <div className="icon-user-plus text-xl"></div>
                <span>Check-in Patient</span>
              </button>
              <button className="w-full btn-secondary text-left flex items-center gap-3">
                <div className="icon-file-text text-xl"></div>
                <span>View Reports</span>
              </button>
              <button className="w-full btn-secondary text-left flex items-center gap-3">
                <div className="icon-package text-xl"></div>
                <span>Manage Inventory</span>
              </button>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Today's Schedule</h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded">
                <p className="font-medium">Morning Shift</p>
                <p className="text-sm text-gray-600">8:00 AM - 2:00 PM</p>
              </div>
              <div className="p-3 bg-purple-50 rounded">
                <p className="font-medium">Department: {staff?.department}</p>
                <p className="text-sm text-gray-600">Role: {staff?.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('StaffMain error:', error);
    return null;
  }
}