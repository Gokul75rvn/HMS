// Enhanced Database Helper - Better Error Handling
// Add this to the TOP of utils/database.js or use as a wrapper

const dbHelper = {
  // Check if tables exist before querying
  async checkTablesExist() {
    try {
      const { data, error } = await supabase
        .from('departments')
        .select('count')
        .limit(1);
      
      return !error;
    } catch (error) {
      console.error('❌ Database tables not found:', error.message);
      return false;
    }
  },

  // Wrapper for database queries with automatic error handling
  async safeQuery(queryFn, fallbackData = null) {
    try {
      const result = await queryFn();
      if (result.error) {
        console.error('Database query error:', result.error);
        
        // Check if it's a "table not found" error
        if (result.error.includes('table') || result.error.includes('schema cache')) {
          console.error('❌ CRITICAL: Database tables not initialized!');
          console.error('👉 Follow instructions in COMPLETE_FIX_GUIDE.md');
          console.error('👉 Run CREATE_TABLES_NOW.sql in Supabase SQL Editor');
          
          // Show user-friendly error
          if (window.showAlert) {
            window.showAlert(
              'Database not initialized. Please contact administrator.',
              'error'
            );
          }
        }
        
        return { data: fallbackData, error: result.error };
      }
      return result;
    } catch (error) {
      console.error('Unexpected database error:', error);
      return { data: fallbackData, error: error.message };
    }
  },

  // Show helpful error message in UI
  showDatabaseError(errorMessage) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded shadow-lg z-50';
    errorDiv.innerHTML = `
      <div class="flex items-start">
        <div class="flex-shrink-0">
          <svg class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"/>
          </svg>
        </div>
        <div class="ml-3">
          <h3 class="text-sm font-medium">Database Error</h3>
          <div class="mt-2 text-sm">
            <p>${errorMessage}</p>
            <p class="mt-2">
              <strong>Solution:</strong> Run <code>CREATE_TABLES_NOW.sql</code> in Supabase SQL Editor
            </p>
          </div>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" class="ml-auto">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"/>
          </svg>
        </button>
      </div>
    `;
    document.body.appendChild(errorDiv);
    
    // Auto-remove after 10 seconds
    setTimeout(() => errorDiv.remove(), 10000);
  }
};

// Example usage in your components:
// Instead of: const { data, error } = await database.departments.getAll();
// Use: const { data, error } = await dbHelper.safeQuery(
//   () => database.departments.getAll(),
//   [] // fallback empty array
// );
