function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  try {
    return (
      <header 
        className={`glass-morphism sticky top-0 z-50 transition-all duration-500 ${
          scrolled ? 'shadow-2xl backdrop-blur-2xl' : 'backdrop-blur-sm'
        }`}
        data-name="header" 
        data-file="components/Header.js"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo with pulse animation */}
            <a href="index.html" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--gradient-1)] to-[var(--gradient-3)] rounded-2xl flex items-center justify-center animate-pulse-glow transform group-hover:rotate-12 transition-transform duration-300">
                <div className="icon-hospital text-2xl text-white"></div>
              </div>
              <span className="text-2xl font-bold gradient-text">MediCare HMS</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <a href="index.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all duration-300 relative group font-medium">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--primary-color)] group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#features" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all duration-300 relative group font-medium">
                Features
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--primary-color)] group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#about" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all duration-300 relative group font-medium">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[var(--primary-color)] group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="login.html" className="px-6 py-2.5 bg-gradient-to-r from-[var(--gradient-1)] to-[var(--gradient-2)] text-white rounded-xl font-semibold shadow-lg shadow-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/70 hover:scale-105 transition-all duration-300">
                Login
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-[var(--card-background)] transition-colors"
            >
              <div className={`w-6 h-0.5 bg-[var(--text-primary)] transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-[var(--text-primary)] my-1 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
              <div className={`w-6 h-0.5 bg-[var(--text-primary)] transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`md:hidden overflow-hidden transition-all duration-500 ${mobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
            <nav className="flex flex-col space-y-4 py-4 glass-morphism rounded-2xl px-6">
              <a href="index.html" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all duration-300 font-medium">Home</a>
              <a href="#features" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all duration-300 font-medium">Features</a>
              <a href="#about" className="text-[var(--text-secondary)] hover:text-[var(--primary-color)] transition-all duration-300 font-medium">About</a>
              <a href="login.html" className="btn-primary text-center">Login</a>
            </nav>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}