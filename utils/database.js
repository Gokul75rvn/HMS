// Database service layer for Hospital Management System
// Provides CRUD operations for all entities

const database = {
  // ==================== PATIENTS ====================
  patients: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('patients')
          .select('*')
          .order('created_at', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getById(id) {
      try {
        const { data, error } = await supabase
          .from('patients')
          .select('*')
          .eq('id', id)
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByUserId(userId) {
      try {
        const { data, error } = await supabase
          .from('patients')
          .select('*')
          .eq('user_id', userId)
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(patientData) {
      try {
        const { data, error } = await supabase
          .from('patients')
          .insert([patientData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('patients')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async delete(id) {
      try {
        const { error } = await supabase
          .from('patients')
          .delete()
          .eq('id', id);
        if (error) throw error;
        return { error: null };
      } catch (error) {
        return { error: error.message };
      }
    },

    async search(searchTerm) {
      try {
        const { data, error } = await supabase
          .from('patients')
          .select('*')
          .or(`name.ilike.%${searchTerm}%,phone.ilike.%${searchTerm}%,email.ilike.%${searchTerm}%`);
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== APPOINTMENTS ====================
  appointments: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .select(`
            *,
            patient:patients(id, name, phone, email),
            doctor:doctors(id, name, specialization, department)
          `)
          .order('appointment_date', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByPatientId(patientId) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .select(`
            *,
            doctor:doctors(id, name, specialization, department)
          `)
          .eq('patient_id', patientId)
          .order('appointment_date', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByDoctorId(doctorId) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .select(`
            *,
            patient:patients(id, name, phone, email, date_of_birth)
          `)
          .eq('doctor_id', doctorId)
          .order('appointment_date', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getUpcoming(patientId) {
      try {
        const today = new Date().toISOString().split('T')[0];
        const { data, error } = await supabase
          .from('appointments')
          .select(`
            *,
            doctor:doctors(id, name, specialization, department)
          `)
          .eq('patient_id', patientId)
          .gte('appointment_date', today)
          .in('status', ['Scheduled', 'Confirmed'])
          .order('appointment_date', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(appointmentData) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .insert([appointmentData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async cancel(id) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .update({ status: 'Cancelled', updated_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async checkAvailability(doctorId, date, time) {
      try {
        const { data, error } = await supabase
          .from('appointments')
          .select('*')
          .eq('doctor_id', doctorId)
          .eq('appointment_date', date)
          .eq('appointment_time', time)
          .not('status', 'eq', 'Cancelled');
        if (error) throw error;
        return { available: data.length === 0, error: null };
      } catch (error) {
        return { available: false, error: error.message };
      }
    }
  },

  // ==================== DOCTORS ====================
  doctors: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('doctors')
          .select('*')
          .order('name', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getById(id) {
      try {
        const { data, error } = await supabase
          .from('doctors')
          .select('*')
          .eq('id', id)
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByUserId(userId) {
      try {
        const { data, error } = await supabase
          .from('doctors')
          .select('*')
          .eq('user_id', userId)
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByDepartment(department) {
      try {
        const { data, error } = await supabase
          .from('doctors')
          .select('*')
          .eq('department', department)
          .eq('status', 'Active')
          .order('name', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(doctorData) {
      try {
        const { data, error } = await supabase
          .from('doctors')
          .insert([doctorData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('doctors')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== STAFF ====================
  staff: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('staff')
          .select('*')
          .order('name', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getById(id) {
      try {
        const { data, error } = await supabase
          .from('staff')
          .select('*')
          .eq('id', id)
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByUserId(userId) {
      try {
        const { data, error } = await supabase
          .from('staff')
          .select('*')
          .eq('user_id', userId)
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(staffData) {
      try {
        const { data, error } = await supabase
          .from('staff')
          .insert([staffData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('staff')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== STAFF TASKS ====================
  staffTasks: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('staff_tasks')
          .select(`
            *,
            staff:staff(id, name, role)
          `)
          .order('created_at', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByStaffId(staffId) {
      try {
        const { data, error } = await supabase
          .from('staff_tasks')
          .select('*')
          .eq('staff_id', staffId)
          .order('priority', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(taskData) {
      try {
        const { data, error } = await supabase
          .from('staff_tasks')
          .insert([taskData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('staff_tasks')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async complete(id) {
      try {
        const { data, error } = await supabase
          .from('staff_tasks')
          .update({ status: 'Completed', completed_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== MEDICAL RECORDS ====================
  medicalRecords: {
    async getByPatientId(patientId) {
      try {
        const { data, error } = await supabase
          .from('medical_records')
          .select(`
            *,
            doctor:doctors(id, name, specialization)
          `)
          .eq('patient_id', patientId)
          .order('visit_date', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(recordData) {
      try {
        const { data, error } = await supabase
          .from('medical_records')
          .insert([recordData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('medical_records')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== PRESCRIPTIONS ====================
  prescriptions: {
    async getByPatientId(patientId) {
      try {
        const { data, error } = await supabase
          .from('prescriptions')
          .select(`
            *,
            doctor:doctors(id, name, specialization)
          `)
          .eq('patient_id', patientId)
          .order('prescribed_date', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getActive(patientId) {
      try {
        const today = new Date().toISOString().split('T')[0];
        const { data, error } = await supabase
          .from('prescriptions')
          .select(`
            *,
            doctor:doctors(id, name, specialization)
          `)
          .eq('patient_id', patientId)
          .gte('end_date', today)
          .order('prescribed_date', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(prescriptionData) {
      try {
        const { data, error } = await supabase
          .from('prescriptions')
          .insert([prescriptionData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== DEPARTMENTS ====================
  departments: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('departments')
          .select('*')
          .order('name', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(deptData) {
      try {
        const { data, error } = await supabase
          .from('departments')
          .insert([deptData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('departments')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== INVENTORY ====================
  inventory: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('inventory')
          .select('*')
          .order('name', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getLowStock(threshold = 10) {
      try {
        const { data, error } = await supabase
          .from('inventory')
          .select('*')
          .lte('quantity', threshold)
          .order('quantity', { ascending: true });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(itemData) {
      try {
        const { data, error } = await supabase
          .from('inventory')
          .insert([itemData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async update(id, updates) {
      try {
        const { data, error } = await supabase
          .from('inventory')
          .update(updates)
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async updateQuantity(id, quantity) {
      try {
        const { data, error } = await supabase
          .from('inventory')
          .update({ quantity, updated_at: new Date().toISOString() })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  },

  // ==================== BILLING ====================
  billing: {
    async getAll() {
      try {
        const { data, error } = await supabase
          .from('billing')
          .select(`
            *,
            patient:patients(id, name, phone)
          `)
          .order('created_at', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getByPatientId(patientId) {
      try {
        const { data, error } = await supabase
          .from('billing')
          .select('*')
          .eq('patient_id', patientId)
          .order('created_at', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async getPending() {
      try {
        const { data, error } = await supabase
          .from('billing')
          .select(`
            *,
            patient:patients(id, name, phone)
          `)
          .eq('payment_status', 'Pending')
          .order('created_at', { ascending: false });
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async create(billData) {
      try {
        const { data, error } = await supabase
          .from('billing')
          .insert([billData])
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    },

    async updatePaymentStatus(id, status) {
      try {
        const { data, error } = await supabase
          .from('billing')
          .update({ 
            payment_status: status, 
            paid_at: status === 'Paid' ? new Date().toISOString() : null,
            updated_at: new Date().toISOString() 
          })
          .eq('id', id)
          .select()
          .single();
        if (error) throw error;
        return { data, error: null };
      } catch (error) {
        return { data: null, error: error.message };
      }
    }
  }
};
