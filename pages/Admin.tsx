import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Building2,
  Users,
  Shield,
  Bell,
  Database,
  Settings,
  ChevronRight,
  Mail,
  Clock,
  Calendar,
} from "lucide-react";

const adminModules = [
  {
    title: "Hospital Settings",
    description: "Configure hospital information and branding",
    icon: Building2,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "User Management",
    description: "Manage staff accounts and permissions",
    icon: Users,
    color: "bg-accent/10 text-accent",
  },
  {
    title: "Security & Access",
    description: "Configure security settings and access controls",
    icon: Shield,
    color: "bg-success/10 text-success",
  },
  {
    title: "Notifications",
    description: "Manage notification preferences and alerts",
    icon: Bell,
    color: "bg-warning/10 text-warning",
  },
  {
    title: "Data Management",
    description: "Backup, export, and manage hospital data",
    icon: Database,
    color: "bg-destructive/10 text-destructive",
  },
  {
    title: "System Configuration",
    description: "Advanced system settings and integrations",
    icon: Settings,
    color: "bg-muted-foreground/10 text-muted-foreground",
  },
];

export default function Admin() {
  return (
    <DashboardLayout title="Admin Panel" subtitle="System configuration and management">
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="hospital">Hospital</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {adminModules.map((module) => (
              <Card
                key={module.title}
                className="group cursor-pointer transition-all duration-200 hover:shadow-lg hover:border-primary/30"
              >
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className={`rounded-xl p-3 ${module.color}`}>
                    <module.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-base font-semibold">{module.title}</CardTitle>
                    <CardDescription className="mt-1">{module.description}</CardDescription>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </CardHeader>
              </Card>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Staff Members
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">156</p>
                <p className="mt-1 text-sm text-muted-foreground">32 doctors, 98 nurses, 26 admin</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  System Uptime
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-success">99.9%</p>
                <p className="mt-1 text-sm text-muted-foreground">Last 30 days</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Storage Used
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-foreground">47.2 GB</p>
                <p className="mt-1 text-sm text-muted-foreground">of 100 GB allocated</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="hospital">
          <Card>
            <CardHeader>
              <CardTitle>Hospital Information</CardTitle>
              <CardDescription>
                Update your hospital's basic information and settings.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="hospitalName">Hospital Name</Label>
                  <Input id="hospitalName" defaultValue="MediCare General Hospital" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hospitalCode">Hospital Code</Label>
                  <Input id="hospitalCode" defaultValue="MCH-001" />
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email</Label>
                  <Input id="email" type="email" defaultValue="contact@medicare.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Contact Phone</Label>
                  <Input id="phone" defaultValue="+1 (555) 123-4567" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" defaultValue="123 Healthcare Avenue, Medical District, NY 10001" />
              </div>

              <div className="flex justify-end">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Configure how you receive notifications and alerts.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-primary/10 p-2">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Email Notifications</p>
                      <p className="text-sm text-muted-foreground">
                        Receive email updates for important events
                      </p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-accent/10 p-2">
                      <Calendar className="h-5 w-5 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Appointment Reminders</p>
                      <p className="text-sm text-muted-foreground">
                        Send reminders before scheduled appointments
                      </p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-warning/10 p-2">
                      <Clock className="h-5 w-5 text-warning" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Schedule Changes</p>
                      <p className="text-sm text-muted-foreground">
                        Notify when doctor schedules are updated
                      </p>
                    </div>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between rounded-lg border border-border p-4">
                  <div className="flex items-center gap-4">
                    <div className="rounded-lg bg-destructive/10 p-2">
                      <Bell className="h-5 w-5 text-destructive" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Emergency Alerts</p>
                      <p className="text-sm text-muted-foreground">
                        Critical system and patient alerts
                      </p>
                    </div>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="flex justify-end">
                <Button>Save Preferences</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
}
