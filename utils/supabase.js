const SUPABASE_URL = 'https://khrrgjvtycbxtlsntfxe.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtocnJnanZ0eWNieHRsc250ZnhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA5NzE3ODMsImV4cCI6MjA3NjU0Nzc4M30.cQjd_BjK4_518mMnuWnJvxEeZ9jtbjvrES3Wh3QAFOc';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const supabaseAuth = {
  async signUp(email, password, userData) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData
        }
      });
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  async signIn(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error: error.message };
    }
  },

  async signOut() {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return { error: null };
    } catch (error) {
      return { error: error.message };
    }
  },

  async getCurrentUser() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      return user;
    } catch (error) {
      console.error('Get user error:', error);
      return null;
    }
  }
};