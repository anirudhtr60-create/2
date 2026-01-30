import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, User, Stethoscope, Shield, ArrowLeft, Heart, Clock, Award } from "lucide-react";
import { toast } from "sonner";
import { useAuth, type UserRole } from "@/contexts/AuthContext";

const roleConfig = {
  patient: {
    icon: User,
    title: "Patient Portal",
    description: "Access your medical records and appointments",
    color: "bg-gradient-to-br from-blue-500 to-blue-600",
    path: "/patient/dashboard",
  },
  doctor: {
    icon: Stethoscope,
    title: "Doctor Portal",
    description: "Manage your schedule and patients",
    color: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    path: "/doctor/dashboard",
  },
  admin: {
    icon: Shield,
    title: "Admin Portal",
    description: "Hospital management and administration",
    color: "bg-gradient-to-br from-purple-500 to-purple-600",
    path: "/admin/dashboard",
  },
};

export default function Login() {
  const navigate = useNavigate();
  const { login, isLoading: authLoading } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>("patient");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast.error("Please enter an email address");
      return;
    }

    setIsLoading(true);

    try {
      // Use auth context to login and persist the session
      await login(email, selectedRole);
      toast.success(`Welcome! Logged in as ${selectedRole}`);
      navigate(roleConfig[selectedRole].path);
    } catch (error) {
      toast.error("Login failed. Please try again.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-500 to-emerald-500 p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-32 left-10 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
        
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm group-hover:bg-white/30 transition-all duration-300">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-white block">MediCare</span>
              <span className="text-xs text-white/70">Healthcare Platform</span>
            </div>
          </Link>
        </div>

        <div className="text-white relative z-10">
          <h1 className="text-5xl font-bold leading-tight">
            Your Health,<br />Our Priority
          </h1>
          <p className="mt-6 text-lg text-white/90 max-w-md leading-relaxed">
            Experience seamless healthcare management. Book appointments, access medical records, and connect with our expert medical professionals anytime, anywhere.
          </p>
          
      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 mb-8 transition-colors font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>

          <Card className="border-0 shadow-2xl">
            <CardHeader className="text-center pb-4 bg-gradient-to-r from-blue-50 to-emerald-50">
              <div className="flex justify-center mb-4 lg:hidden">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-blue-500 shadow-lg">
                  <Heart className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardTitle className="text-3xl font-bold text-slate-900">Welcome Back</CardTitle>
              <CardDescription className="text-base mt-2 text-slate-600">
                Select your role to continue
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-8">
              {/* Role Selection */}
              <div className="grid grid-cols-3 gap-3 mb-8">
                {(Object.entries(roleConfig) as [UserRole, typeof roleConfig.patient][]).map(
                  ([role, config]) => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`flex flex-col items-center gap-3 p-5 rounded-2xl border-2 transition-all duration-300 ${
                        selectedRole === role
                          ? `${config.color} text-white border-transparent shadow-lg`
                          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                          selectedRole === role
                            ? "bg-white/20 backdrop-blur"
                            : config.color
                        } text-white transition-all`}
                      >
                        <config.icon className="h-6 w-6" />
                      </div>
                      <span className={`text-sm font-semibold capitalize ${
                        selectedRole === role ? "text-white" : "text-slate-700"
                      }`}>
                        {role}
                      </span>
                    </button>
                  )
                )}
              </div>se your role and login to your portal
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              {/* Role Selection */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {(Object.entries(roleConfig) as [UserRole, typeof roleConfig.patient][]).map(
                  ([role, config]) => (
                    <button
                      key={role}
                      onClick={() => setSelectedRole(role)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                        selectedRole === role
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${config.color} text-white`}
                      >
                        <config.icon className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-medium text-foreground capitalize">
                        {role}
                      </span>
                    </button>
                  )
                )}
              </div>

              <Tabs defaultValue="login" className="w-full\">
                <TabsList className=\"grid w-full grid-cols-2 bg-slate-100\">
                  <TabsTrigger value=\"login\" className=\"text-slate-700 data-[state=active]:bg-white data-[state=active]:text-blue-600\">Login</TabsTrigger>
                  <TabsTrigger value=\"register\" className=\"text-slate-700 data-[state=active]:bg-white data-[state=active]:text-blue-600\">Register</TabsTrigger>
                </TabsList>

                <TabsContent value=\"login\">
                  <form onSubmit={handleLogin} className=\"space-y-5 mt-6\">
                    <div className=\"space-y-3\">
                      <Label htmlFor=\"email\" className=\"text-slate-700 font-semibold\">Email Address</Label>
                      <Input
                        id=\"email\"
                        type=\"email\"
                        placeholder=\"you@example.com\"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading || authLoading}
                        className=\"h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg\"
                      />
                    </div>
                    <div className=\"space-y-3\">
                      <Label htmlFor=\"password\" className=\"text-slate-700 font-semibold\">Password</Label>
                      <Input
                        id=\"password\"
                        type=\"password\"
                        placeholder=\"••••••••\"
                        disabled={isLoading || authLoading}
                        defaultValue=\"password\"
                        className=\"h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg\"
                      />
                    </div>
                    <div className=\"flex items-center justify-between pt-2\">
                      <label className=\"flex items-center gap-2 text-sm text-slate-600\">
                        <input type=\"checkbox\" className=\"rounded border-slate-300\" disabled={isLoading || authLoading} />
                        Remember me
                      </label>
                      <a href=\"#\" className=\"text-sm text-blue-600 hover:text-blue-700 font-medium\">
                        Forgot password?
                      </a>
                    </div>
                    <Button type=\"submit\" className=\"w-full h-11 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold rounded-lg shadow-lg\" disabled={isLoading || authLoading}>
                      {isLoading || authLoading ? \"Signing in...\" : `Sign in as ${selectedRole}`}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value=\"register\">
                  <form onSubmit={handleLogin} className=\"space-y-5 mt-6\">
                    <div className=\"grid grid-cols-2 gap-4\">
                      <div className=\"space-y-3\">
                        <Label htmlFor=\"firstName\" className=\"text-slate-700 font-semibold\">First Name</Label>
                        <Input id=\"firstName\" placeholder=\"John\" disabled={isLoading || authLoading} className=\"h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg\" />
                      </div>
                      <div className=\"space-y-3\">
                        <Label htmlFor=\"lastName\" className=\"text-slate-700 font-semibold\">Last Name</Label>
                        <Input id=\"lastName\" placeholder=\"Doe\" disabled={isLoading || authLoading} className=\"h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg\" />
                      </div>
                    </div>
                    <div className=\"space-y-3\">
                      <Label htmlFor=\"regEmail\" className=\"text-slate-700 font-semibold\">Email</Label>
                      <Input 
                        id=\"regEmail\" 
                        type=\"email\" 
                        placeholder=\"your@email.com\"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading || authLoading}
                        className=\"h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg\"
                      />
                    </div>
                    <div className=\"space-y-3\">
                      <Label htmlFor=\"regPassword\" className=\"text-slate-700 font-semibold\">Password</Label>
                      <Input id=\"regPassword\" type=\"password\" placeholder=\"••••••••\" disabled={isLoading || authLoading} className=\"h-11 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg\" />
                    </div>
                    <Button type=\"submit\" className=\"w-full h-11 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white font-semibold rounded-lg shadow-lg\" disabled={isLoading || authLoading}>
                      {isLoading || authLoading ? "Creating account..." : "Create Account"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>

              <p className=\"mt-6 text-center text-xs text-slate-600\">
                By continuing, you agree to our{\" \"}
                <a href=\"#\" className=\"text-blue-600 hover:text-blue-700 font-medium\">Terms of Service</a>
                {\" \"}and{\" \"}
                <a href=\"#\" className=\"text-blue-600 hover:text-blue-700 font-medium\">Privacy Policy</a>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
