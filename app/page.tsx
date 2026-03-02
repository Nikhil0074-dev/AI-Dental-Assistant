import Link from 'next/link'
import { 
  Mic, 
  Calendar, 
  Users, 
  MessageSquare, 
  Brain, 
  Shield,
  Phone,
  Clock,
  CheckCircle,
  ArrowRight,
  Star
} from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-secondary-50 to-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-secondary-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Mic className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-secondary-900">DentaAI</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-secondary-600 hover:text-secondary-900 transition-colors">Features</a>
              <a href="#how-it-works" className="text-secondary-600 hover:text-secondary-900 transition-colors">How it Works</a>
              <a href="#pricing" className="text-secondary-600 hover:text-secondary-900 transition-colors">Pricing</a>
              <Link 
                href="/dashboard" 
                className="btn-primary text-sm"
              >
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-purple-500/5" />
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-6">
              <Brain className="w-4 h-4 mr-2" />
              AI-Powered Voice Assistant
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 leading-tight mb-6">
              Your Clinic's{' '}
              <span className="gradient-text">Intelligent Voice</span>{' '}
              Assistant
            </h1>
            <p className="text-xl text-secondary-600 max-w-2xl mx-auto mb-10">
              Never miss a patient call again. DentaAI handles bookings, answers questions, 
              and manages appointments 24/7 while you focus on what matters most—patient care.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/dashboard" className="btn-primary inline-flex items-center justify-center text-lg">
                Try Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <button className="btn-secondary inline-flex items-center justify-center text-lg">
                <Phone className="mr-2 w-5 h-5" />
                Schedule Demo Call
              </button>
            </div>
          </div>

          {/* Hero Image/Animation */}
          <div className="mt-16 relative">
            <div className="bg-white rounded-2xl shadow-2xl border border-secondary-100 p-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center space-x-4 mb-8">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center">
                  <Mic className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-secondary-400">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center">
                  <Brain className="w-8 h-8 text-purple-600" />
                </div>
                <div className="text-secondary-400">
                  <ArrowRight className="w-6 h-6" />
                </div>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-green-600" />
                </div>
              </div>
              
              {/* Mock conversation */}
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-primary-50 rounded-2xl rounded-tl-none px-4 py-2">
                    <p className="text-sm text-secondary-700">Hi, I'd like to book a dental cleaning appointment.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 flex-row-reverse">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mic className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-green-50 rounded-2xl rounded-tr-none px-4 py-2">
                    <p className="text-sm text-secondary-700">I'd be happy to help! What date works best for you?</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-primary-50 rounded-2xl rounded-tl-none px-4 py-2">
                    <p className="text-sm text-secondary-700">How about this Saturday afternoon?</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 flex-row-reverse">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mic className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-green-50 rounded-2xl rounded-tr-none px-4 py-2">
                    <p className="text-sm text-secondary-700">Perfect! I've booked your cleaning for Saturday at 2 PM. You'll receive a confirmation SMS shortly. Is there anything else I can help with?</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              Everything Your Clinic Needs
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              A comprehensive AI solution that handles patient interactions professionally
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Mic,
                title: 'Voice Call Handling',
                description: 'AI-powered voice assistant that understands natural language and handles patient calls 24/7.',
                color: 'primary',
              },
              {
                icon: Calendar,
                title: 'Smart Booking',
                description: 'Automatically checks dentist availability and books appointments in real-time.',
                color: 'green',
              },
              {
                icon: Users,
                title: 'Patient Management',
                description: 'Access patient history, manage records, and track appointments effortlessly.',
                color: 'purple',
              },
              {
                icon: MessageSquare,
                title: 'FAQ Answering',
                description: 'Instantly answers common questions about procedures, costs, and clinic hours.',
                color: 'orange',
              },
              {
                icon: Brain,
                title: 'AI Intelligence',
                description: 'Uses GPT-4 to understand context, handle complex queries, and learn from interactions.',
                color: 'pink',
              },
              {
                icon: Shield,
                title: 'HIPAA Compliant',
                description: 'Built with security in mind, ensuring patient data is always protected.',
                color: 'blue',
              },
            ].map((feature, index) => (
              <div key={index} className="card card-hover p-6">
                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                  <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">{feature.title}</h3>
                <p className="text-secondary-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
              Simple setup, powerful results
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Connect Phone',
                description: 'Forward your clinic phone to our AI assistant with one click.',
              },
              {
                step: '02',
                title: 'AI Answers',
                description: 'Our AI understands patient needs and handles conversations naturally.',
              },
              {
                step: '03',
                title: 'Book & Notify',
                description: 'Appointments are booked instantly and SMS confirmations sent.',
              },
              {
                step: '04',
                title: 'Manage All',
                description: 'View all appointments and patient data in your dashboard.',
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="text-6xl font-bold text-primary-100 mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">{item.title}</h3>
                <p className="text-secondary-600">{item.description}</p>
                {index < 3 && (
                  <ArrowRight className="hidden md:block absolute top-8 -right-4 w-6 h-6 text-primary-300" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">99%</div>
              <div className="text-primary-100">Call Answer Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">40%</div>
              <div className="text-primary-100">More Appointments</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-primary-100">Availability</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50%</div>
              <div className="text-primary-100">Staff Time Saved</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-secondary-600">
              Start free, scale as you grow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: 'Free',
                description: 'Perfect for small clinics getting started',
                features: [
                  'Up to 100 calls/month',
                  'Basic appointment booking',
                  'SMS confirmations',
                  'Patient database',
                  'Email support',
                ],
                cta: 'Get Started',
                popular: false,
              },
              {
                name: 'Professional',
                price: '$99',
                period: '/month',
                description: 'For growing practices that need more',
                features: [
                  'Unlimited calls',
                  'Advanced AI features',
                  'Custom voice greeting',
                  'Call analytics',
                  'Priority support',
                  'CRM integration',
                ],
                cta: 'Start Free Trial',
                popular: true,
              },
              {
                name: 'Enterprise',
                price: 'Custom',
                description: 'For dental chains and large practices',
                features: [
                  'Everything in Professional',
                  'Multiple locations',
                  'Dedicated account manager',
                  'Custom integrations',
                  'HIPAA audit support',
                  'SLA guarantee',
                ],
                cta: 'Contact Sales',
                popular: false,
              },
            ].map((plan, index) => (
              <div 
                key={index} 
                className={`card p-8 ${plan.popular ? 'ring-2 ring-primary-500 relative' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary-500 text-white text-sm rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-semibold text-secondary-900 mb-2">{plan.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-bold text-secondary-900">{plan.price}</span>
                  {plan.period && <span className="text-secondary-500 ml-1">{plan.period}</span>}
                </div>
                <p className="text-secondary-600 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-secondary-600">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full ${plan.popular ? 'btn-primary' : 'btn-secondary'}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-secondary-900 mb-4">
              Loved by Dental Professionals
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "DentaAI has transformed our patient experience. We never miss a call now, and bookings have increased by 40%.",
                author: 'Dr. Sarah Sharma',
                role: 'Smile Dental Clinic',
                avatar: 'SS',
              },
              {
                quote: "The AI is incredibly natural. Patients don't even realize they're talking to an AI. It's like having an extra staff member.",
                author: 'Dr. Michael Chen',
                role: 'Caring Smiles Dentistry',
                avatar: 'MC',
              },
              {
                quote: "Setup was incredibly easy. Within an hour, we were up and running. The ROI has been fantastic.",
                author: 'Dr. Emily Johnson',
                role: 'Family Dental Care',
                avatar: 'EJ',
              },
            ].map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-secondary-600 mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-600 font-semibold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-secondary-900">{testimonial.author}</div>
                    <div className="text-sm text-secondary-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-secondary-900 to-secondary-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-xl text-secondary-300 mb-10">
            Join hundreds of dental clinics already using DentaAI to provide exceptional patient experiences.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/dashboard" className="btn-primary inline-flex items-center justify-center">
              Try Demo Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button className="bg-white/10 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors inline-flex items-center">
              <Phone className="mr-2 w-5 h-5" />
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <Mic className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">DentaAI</span>
              </div>
              <p className="text-secondary-400">
                AI-powered voice assistant for modern dental clinics.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-secondary-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-secondary-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">HIPAA Compliance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-secondary-800 mt-12 pt-8 text-center text-secondary-400">
            <p>© 2024 DentaAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
