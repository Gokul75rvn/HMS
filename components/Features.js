function Features() {
  const [activeFeature, setActiveFeature] = React.useState(null);

  try {
    const features = [
      { 
        icon: 'shield-check', 
        title: 'Secure & Reliable', 
        desc: 'Enterprise-grade security with end-to-end encryption and HIPAA compliance',
        color: 'from-blue-500 to-cyan-500',
        benefits: ['256-bit Encryption', 'HIPAA Compliant', 'Regular Audits']
      },
      { 
        icon: 'calendar-clock', 
        title: 'Smart Scheduling', 
        desc: 'AI-powered appointment system with automated reminders and conflict detection',
        color: 'from-purple-500 to-pink-500',
        benefits: ['Auto-scheduling', 'SMS Reminders', 'Zero Conflicts']
      },
      { 
        icon: 'file-text', 
        title: 'Digital Records', 
        desc: 'Comprehensive EMR system with instant access and advanced search capabilities',
        color: 'from-emerald-500 to-teal-500',
        benefits: ['Cloud Storage', 'Quick Search', 'Multi-device Access']
      },
      { 
        icon: 'users', 
        title: 'Multi-Role Access', 
        desc: 'Customized dashboards and permissions for doctors, patients, and staff',
        color: 'from-orange-500 to-red-500',
        benefits: ['Role-based Access', 'Custom Views', 'Activity Tracking']
      },
      { 
        icon: 'activity', 
        title: 'Real-time Analytics', 
        desc: 'Live dashboards with KPIs, trends, and predictive insights for better decisions',
        color: 'from-indigo-500 to-blue-500',
        benefits: ['Live Updates', 'Smart Reports', 'Predictive AI']
      },
      { 
        icon: 'smartphone', 
        title: 'Mobile Ready', 
        desc: 'Fully responsive design with native mobile apps for iOS and Android',
        color: 'from-pink-500 to-rose-500',
        benefits: ['iOS & Android', 'Offline Mode', 'Push Notifications']
      }
    ];

    return (
      <section id="features" className="py-32 relative overflow-hidden" data-name="features" data-file="components/Features.js">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 glass-morphism px-6 py-3 rounded-full mb-6">
              <span className="icon-zap text-yellow-400"></span>
              <span className="text-sm font-semibold text-[var(--text-secondary)]">Powerful Features</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="gradient-text">Everything You Need</span>
              <br />
              <span className="text-[var(--text-primary)]">In One Platform</span>
            </h2>
            <p className="text-xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Comprehensive tools designed to streamline operations and enhance patient care
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="card group cursor-pointer"
                onMouseEnter={() => setActiveFeature(index)}
                onMouseLeave={() => setActiveFeature(null)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon with gradient background */}
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                  <div className={`icon-${feature.icon} text-2xl text-white`}></div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-3 text-[var(--text-primary)] group-hover:gradient-text transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                  {feature.desc}
                </p>

                {/* Benefits List - Shows on hover */}
                <div className={`space-y-2 transition-all duration-500 overflow-hidden ${
                  activeFeature === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  {feature.benefits.map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${feature.color}`}></div>
                      <span className="text-[var(--text-secondary)]">{benefit}</span>
                    </div>
                  ))}
                </div>

                {/* Learn More Link */}
                <div className="mt-6 flex items-center gap-2 text-[var(--primary-color)] font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span>Learn more</span>
                  <span className="icon-arrow-right group-hover:translate-x-2 transition-transform duration-300"></span>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500 -z-10 blur-xl`}></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-20">
            <a href="register.html" className="btn-primary inline-block group">
              Start Free Trial
              <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
            </a>
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              No credit card required • 14-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}