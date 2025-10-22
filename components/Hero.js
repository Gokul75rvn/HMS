function Hero() {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  
  React.useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  try {
    return (
      <section 
        className="relative min-h-screen flex items-center justify-center overflow-hidden py-20" 
        data-name="hero" 
        data-file="components/Hero.js"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient Orbs */}
          <div 
            className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-indigo-500/30 to-purple-500/30 rounded-full blur-3xl animate-float"
            style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
          ></div>
          <div 
            className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-br from-pink-500/30 to-cyan-500/30 rounded-full blur-3xl animate-float"
            style={{ 
              transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
              animationDelay: '1s'
            }}
          ></div>
          <div 
            className="absolute top-1/2 left-1/2 w-1/3 h-1/3 bg-gradient-to-br from-blue-500/20 to-emerald-500/20 rounded-full blur-3xl animate-float"
            style={{ 
              transform: `translate(-50%, -50%) translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
              animationDelay: '2s'
            }}
          ></div>
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 glass-morphism px-6 py-3 rounded-full mb-8 animate-pulse-glow">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold text-[var(--text-secondary)]">🚀 Next Generation Healthcare System</span>
            </div>

            {/* Main Heading with gradient animation */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
              <span className="gradient-text">Modern Hospital</span>
              <br />
              <span className="text-[var(--text-primary)]">Management</span>
            </h1>

            {/* Subheading */}
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform your healthcare facility with AI-powered management, real-time analytics, and seamless patient care coordination
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-6 mb-16">
              <a href="login.html" className="btn-primary group">
                Get Started
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="register.html" className="btn-secondary group">
                <span className="flex items-center gap-2">
                  <span className="icon-play text-lg"></span>
                  Watch Demo
                </span>
              </a>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { number: '50K+', label: 'Patients Served' },
                { number: '1K+', label: 'Doctors Active' },
                { number: '99.9%', label: 'Uptime' },
                { number: '24/7', label: 'Support' }
              ].map((stat, index) => (
                <div 
                  key={index} 
                  className="glass-morphism rounded-2xl p-6 hover:scale-110 transition-all duration-500 shine-effect group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.number}</div>
                  <div className="text-sm text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Floating Icons */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-indigo-500/20 rounded-2xl animate-float blur-sm" style={{ animationDelay: '0s' }}></div>
              <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-pink-500/20 rounded-2xl animate-float blur-sm" style={{ animationDelay: '1s' }}></div>
              <div className="absolute bottom-1/4 left-1/3 w-14 h-14 bg-cyan-500/20 rounded-2xl animate-float blur-sm" style={{ animationDelay: '2s' }}></div>
              <div className="absolute bottom-1/3 right-1/3 w-10 h-10 bg-purple-500/20 rounded-2xl animate-float blur-sm" style={{ animationDelay: '1.5s' }}></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[var(--text-secondary)] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[var(--text-secondary)] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}