function PatientDetailsModal({ patient, onClose }) {
  const [medicalRecords, setMedicalRecords] = React.useState([]);
  const [prescriptions, setPrescriptions] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    if (patient) {
      loadPatientDetails();
    }
  }, [patient]);

  const loadPatientDetails = async () => {
    setLoading(true);
    const { data: recordsData } = await database.medicalRecords.getByPatientId(patient.id);
    if (recordsData) setMedicalRecords(recordsData);

    const { data: presData } = await database.prescriptions.getByPatientId(patient.id);
    if (presData) setPrescriptions(presData);
    
    setLoading(false);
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

  try {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Patient Details</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <div className="icon-x text-2xl"></div>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="card bg-blue-50">
              <h3 className="font-semibold mb-3">Personal Information</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Name:</span> {patient.name}</div>
                <div><span className="font-medium">Age:</span> {calculateAge(patient.date_of_birth)} years</div>
                <div><span className="font-medium">Gender:</span> {patient.gender}</div>
                <div><span className="font-medium">Blood Group:</span> {patient.blood_group || 'N/A'}</div>
                <div><span className="font-medium">Phone:</span> {patient.phone}</div>
                <div><span className="font-medium">Email:</span> {patient.email}</div>
              </div>
            </div>

            <div className="card bg-green-50">
              <h3 className="font-semibold mb-3">Additional Details</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Address:</span> {patient.address || 'N/A'}</div>
                <div><span className="font-medium">Emergency Contact:</span> {patient.emergency_contact || 'N/A'}</div>
                <div><span className="font-medium">Status:</span> 
                  <span className={`ml-2 px-2 py-1 rounded text-xs ${
                    patient.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>{patient.status}</span>
                </div>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8">Loading medical history...</div>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Medical Records</h3>
                {medicalRecords.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No medical records found</p>
                ) : (
                  <div className="space-y-3">
                    {medicalRecords.slice(0, 5).map(record => (
                      <div key={record.id} className="p-4 bg-purple-50 rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium">{record.diagnosis}</p>
                            <p className="text-sm text-gray-600">Dr. {record.doctor?.name}</p>
                          </div>
                          <p className="text-sm text-gray-500">{record.visit_date}</p>
                        </div>
                        {record.treatment && (
                          <p className="text-sm text-gray-600 mt-2">Treatment: {record.treatment}</p>
                        )}
                        {record.notes && (
                          <p className="text-xs text-gray-500 mt-1">Notes: {record.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3">Prescriptions</h3>
                {prescriptions.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No prescriptions found</p>
                ) : (
                  <div className="space-y-3">
                    {prescriptions.slice(0, 5).map(pres => (
                      <div key={pres.id} className="p-4 bg-green-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{pres.medication_name}</p>
                            <p className="text-sm text-gray-600">{pres.dosage} - {pres.frequency}</p>
                            <p className="text-xs text-gray-500">Prescribed by: Dr. {pres.doctor?.name}</p>
                          </div>
                          <div className="text-right text-sm">
                            <p className="text-gray-600">{pres.prescribed_date}</p>
                            {pres.end_date && <p className="text-gray-500">Until: {pres.end_date}</p>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-6 flex justify-end">
            <button onClick={onClose} className="btn-primary">
              Close
            </button>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PatientDetailsModal error:', error);
    return null;
  }
}
