import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Activity,
  Heart,
  Stethoscope,
  Brain,
  Bone,
  Baby,
  Eye,
  Pill,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Calendar,
} from "lucide-react";
import hospitalHero from "@/assets/hospital-hero.jpg";

const services = [
  { icon: Heart, name: "Cardiology", description: "Heart care and cardiovascular treatments" },
  { icon: Brain, name: "Neurology", description: "Brain and nervous system specialists" },
  { icon: Bone, name: "Orthopedics", description: "Bone, joint, and muscle care" },
  { icon: Baby, name: "Pediatrics", description: "Healthcare for children and infants" },
  { icon: Eye, name: "Ophthalmology", description: "Eye care and vision treatments" },
  { icon: Pill, name: "General Medicine", description: "Primary care and wellness" },
];

const doctors = [
  { name: "Dr. Michael Chen", specialty: "Cardiologist", rating: 4.9, experience: "15 years" },
  { name: "Dr. Emily Davis", specialty: "Neurologist", rating: 4.8, experience: "12 years" },
  { name: "Dr. James Wilson", specialty: "Orthopedic", rating: 4.9, experience: "20 years" },
  { name: "Dr. Sarah Kim", specialty: "Pediatrician", rating: 4.7, experience: "10 years" },
];

const stats = [
  { icon: Users, value: "50,000+", label: "Patients Treated" },
  { icon: Stethoscope, value: "200+", label: "Expert Doctors" },
  { icon: Award, value: "25+", label: "Years Experience" },
  { icon: Activity, value: "98%", label: "Success Rate" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">MediCare</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Services
              </a>
              <a href="#doctors" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Doctors
              </a>
              <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                About Us
              </a>
              <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/login">
                <Button>Book Appointment</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={hospitalHero}
            alt="Modern hospital"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
        </div>

        <div className="container relative z-10 mx-auto px-4 py-24 md:py-32 lg:py-40">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <CheckCircle className="h-4 w-4" />
              Trusted Healthcare Since 1998
            </span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Your Health Is Our
              <span className="text-primary"> Priority</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              Experience world-class healthcare with our team of expert doctors,
              cutting-edge technology, and compassionate care. Your journey to
              better health starts here.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/login">
                <Button size="lg" className="gap-2">
                  Book Appointment
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="gap-2">
                <Phone className="h-4 w-4" />
                Emergency: 911
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex justify-center mb-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wide">Our Services</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
              Comprehensive Healthcare Services
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              We offer a wide range of medical services to meet all your healthcare needs
              with the highest standards of care.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card
                key={service.name}
                className="group cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-primary/30 hover:-translate-y-1"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <service.icon className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{service.name}</h3>
                      <p className="mt-1 text-muted-foreground">{service.description}</p>
                      <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                        Learn more <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wide">Our Team</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
              Meet Our Expert Doctors
            </h2>
            <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
              Our team of highly qualified doctors brings years of experience and
              dedication to provide you with the best care possible.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {doctors.map((doctor) => (
              <Card
                key={doctor.name}
                className="group overflow-hidden transition-all duration-300 hover:shadow-lg"
              >
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-card bg-primary text-primary-foreground text-2xl font-bold shadow-lg">
                      {doctor.name.split(" ").slice(1).map((n) => n[0]).join("")}
                    </div>
                  </div>
                </div>

                <CardContent className="pt-14 pb-6 text-center">
                  <h3 className="font-semibold text-foreground">{doctor.name}</h3>
                  <p className="text-sm text-primary">{doctor.specialty}</p>
                  <div className="mt-3 flex items-center justify-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-warning text-warning" />
                      {doctor.rating}
                    </span>
                    <span>{doctor.experience}</span>
                  </div>
                  <Button variant="outline" size="sm" className="mt-4 w-full">
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/login">
              <Button variant="outline" size="lg" className="gap-2">
                View All Doctors
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="text-sm font-medium text-primary uppercase tracking-wide">About Us</span>
              <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
                Why Choose MediCare Hospital?
              </h2>
              <p className="mt-4 text-muted-foreground">
                For over 25 years, MediCare Hospital has been at the forefront of
                healthcare innovation. Our commitment to excellence, combined with
                compassionate care, makes us the preferred choice for patients
                seeking the best medical treatment.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "State-of-the-art medical equipment and facilities",
                  "24/7 emergency care and support",
                  "Experienced team of specialists and surgeons",
                  "Patient-centered approach to healthcare",
                  "Affordable and transparent pricing",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/login" className="inline-block mt-8">
                <Button size="lg">Schedule a Visit</Button>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="p-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                    <Calendar className="h-7 w-7" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">Easy Booking</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Book appointments online anytime
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                    <Clock className="h-7 w-7" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">24/7 Service</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Round-the-clock emergency care
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success text-success-foreground">
                    <Stethoscope className="h-7 w-7" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">Expert Care</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Top specialists in every field
                </p>
              </Card>

              <Card className="p-6 text-center">
                <div className="flex justify-center mb-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-warning text-warning-foreground">
                    <Award className="h-7 w-7" />
                  </div>
                </div>
                <h3 className="font-semibold text-foreground">Certified</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Internationally accredited hospital
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-sm font-medium text-primary uppercase tracking-wide">Contact Us</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
              Get In Touch
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <MapPin className="h-7 w-7" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground">Address</h3>
              <p className="mt-2 text-muted-foreground">
                123 Healthcare Avenue<br />
                Medical District, NY 10001
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Phone className="h-7 w-7" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground">Phone</h3>
              <p className="mt-2 text-muted-foreground">
                Emergency: 911<br />
                Reception: +1 (555) 123-4567
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Mail className="h-7 w-7" />
                </div>
              </div>
              <h3 className="font-semibold text-foreground">Email</h3>
              <p className="mt-2 text-muted-foreground">
                contact@medicare.com<br />
                support@medicare.com
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar text-sidebar-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sidebar-primary">
                  <Activity className="h-6 w-6 text-sidebar-primary-foreground" />
                </div>
                <span className="text-xl font-bold">MediCare</span>
              </div>
              <p className="text-sidebar-foreground/70 text-sm">
                Providing exceptional healthcare services for over 25 years.
                Your health, our priority.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Our Services</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Find a Doctor</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Careers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Emergency Care</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Surgery</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Diagnostics</a></li>
                <li><a href="#" className="hover:text-sidebar-foreground transition-colors">Pharmacy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Working Hours</h4>
              <ul className="space-y-2 text-sm text-sidebar-foreground/70">
                <li>Mon - Fri: 8:00 AM - 8:00 PM</li>
                <li>Saturday: 9:00 AM - 5:00 PM</li>
                <li>Sunday: Emergency Only</li>
                <li className="text-sidebar-primary font-medium">24/7 Emergency</li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-sidebar-border text-center text-sm text-sidebar-foreground/60">
            © 2024 MediCare Hospital. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
