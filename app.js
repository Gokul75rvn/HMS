class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--background-color)]">
          <div className="text-center glass-morphism p-12 rounded-3xl max-w-md">
            <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="icon-alert-circle text-5xl text-white"></span>
            </div>
            <h1 className="text-3xl font-bold gradient-text mb-4">Oops! Something went wrong</h1>
            <p className="text-[var(--text-secondary)] mb-8">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()} className="btn-primary">
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

// Scroll to top button component
function ScrollToTop() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const toggleVisible = () => {
      setVisible(window.pageYOffset > 300);
    };
    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 z-50 w-14 h-14 bg-gradient-to-br from-[var(--gradient-1)] to-[var(--gradient-2)] rounded-full shadow-2xl shadow-indigo-500/50 flex items-center justify-center transition-all duration-500 hover:scale-110 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'
      }`}
    >
      <span className="icon-arrow-up text-white text-xl"></span>
    </button>
  );
}

// Loading animation component
function LoadingAnimation() {
  return (
    <div className="fixed inset-0 bg-[var(--background-color)] z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-[var(--gradient-1)] to-[var(--gradient-3)] rounded-2xl animate-pulse-glow mx-auto mb-6 flex items-center justify-center">
          <span className="icon-hospital text-3xl text-white"></span>
        </div>
        <div className="text-2xl font-bold gradient-text">Loading MediCare...</div>
      </div>
    </div>
  );
}

function App() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate initial loading
    setTimeout(() => setLoading(false), 1500);

    // Add smooth scroll behavior to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }, []);

  if (loading) {
    return <LoadingAnimation />;
  }

  try {
    return (
      <div className="min-h-screen relative" data-name="app" data-file="app.js">
        <Header />
        <main>
          <Hero />
          <Features />
          <About />
        </main>
        <Footer />
        <ScrollToTop />
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);