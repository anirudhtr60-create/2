import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Heart,
  Clock,
  Users,
  Shield,
  ArrowRight,
  CheckCircle,
  Stethoscope,
  TrendingUp,
} from "lucide-react";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-blue-500 rounded-lg flex items-center justify-center group-hover:shadow-lg transition-all">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">MediCare</span>
            </Link>

            <div className="flex gap-4">
              <Link to="/login">
                <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                  Sign In
                </Button>
              </Link>
              <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Your Health,<br />
                <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                  Our Priority
                </span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed">
                Experience seamless healthcare management. Book appointments with expert doctors,
                access your medical records, and get prescriptions—all in one place.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/login" className="flex-1">
                <Button className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold text-lg rounded-lg shadow-lg">
                  Book an Appointment
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                variant="outline"
                className="flex-1 h-12 border-2 border-slate-300 text-slate-700 hover:bg-slate-50 font-bold text-lg rounded-lg"
              >
                Learn More
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex gap-6 pt-4 flex-wrap">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-slate-700">5000+ Happy Patients</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-slate-700\">250+ Expert Doctors</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="font-semibold text-slate-700\">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl blur-3xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-blue-100 to-emerald-100 rounded-3xl p-8 shadow-2xl">
              <svg
                className="w-full h-auto text-blue-600"
                fill="currentColor"
                viewBox="0 0 200 200"
              >
                <rect width="200" height="200" fill="none" />
                <circle cx="100" cy="80" r="30" opacity="0.1" />
                <path d="M 70 120 Q 100 140 130 120" stroke="currentColor" fill="none" strokeWidth="2" opacity="0.3" />
                <rect x="60" y="150" width="80" height="30" opacity="0.1" rx="5" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <Stethoscope className="h-20 w-20 text-blue-600 mx-auto opacity-80" />
                  <p className="text-slate-700 font-bold">Healthcare Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-slate-900">Why Choose MediCare?</h2>
            <p className="text-xl text-slate-600">Everything you need for better healthcare management</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "24/7 Appointment Booking",
                description: "Book appointments anytime, anywhere with our easy-to-use platform",
                color: "from-blue-600 to-blue-500",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Your health data is encrypted and protected with industry-standard security",
                color: "from-green-600 to-green-500",
              },
              {
                icon: Users,
                title: "Expert Doctors",
                description: "Access to 250+ verified and experienced medical professionals",
                color: "from-purple-600 to-purple-500",
              },
              {
                icon: Heart,
                title: "Medical Records",
                description: "Keep all your medical history and prescriptions in one secure place",
                color: "from-red-600 to-red-500",
              },
              {
                icon: TrendingUp,
                title: "Health Analytics",
                description: "Track your health metrics and get personalized health insights",
                color: "from-orange-600 to-orange-500",
              },
              {
                icon: Stethoscope,
                title: "Quality Care",
                description: "Receive comprehensive healthcare with modern medical practices",
                color: "from-cyan-600 to-cyan-500",
              },
            ].map((feature, idx) => (
              <Card key={idx} className="p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-0 group">
                <div className={`h-16 w-16 rounded-xl bg-gradient-to-r ${feature.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold text-slate-900">How It Works</h2>
            <p className="text-xl text-slate-600">Simple steps to get your appointment</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Create Account",
                description: "Sign up as a patient or doctor in minutes",
              },
              {
                step: "2",
                title: "Find Doctor",
                description: "Browse doctors by specialty and ratings",
              },
              {
                step: "3",
                title: "Book Slot",
                description: "Select your preferred date and time",
              },
              {
                step: "4",
                title: "Get Care",
                description: "Meet with doctor and manage records",
              },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <div className="text-center space-y-4">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 text-white flex items-center justify-center mx-auto text-2xl font-bold shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-8 -right-4 h-0.5 w-8 bg-gradient-to-r from-blue-600 to-emerald-500"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-emerald-500">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-white">
            {[
              { number: "5000+", label: "Happy Patients" },
              { number: "250+", label: "Expert Doctors" },
              { number: "10K+", label: "Appointments" },
              { number: "99.9%", label: "Uptime" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-4xl font-bold mb-2">{stat.number}</p>
                <p className="text-white/80 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-blue-50 to-emerald-50 rounded-3xl p-12 text-center border border-blue-200 shadow-xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-slate-600 mb-8">Join thousands of patients who trust MediCare for their healthcare needs</p>
          <Link to="/login">
            <Button className="h-14 px-8 text-lg bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 text-white font-bold rounded-lg shadow-lg">
              Start Your Journey Now
              <ArrowRight className="ml-2 h-6 w-6" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="h-6 w-6" />
                <span className="font-bold text-lg">MediCare</span>
              </div>
              <p className="text-slate-400">Your trusted healthcare partner</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>© 2026 MediCare Hospital. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
