import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, Calendar, Stethoscope, Award, AlertCircle } from "lucide-react";

// Mock data for analytics
const appointmentTrendData = [
  { date: "Mon", appointments: 24, completed: 20, pending: 4 },
  { date: "Tue", appointments: 32, completed: 28, pending: 4 },
  { date: "Wed", appointments: 28, completed: 25, pending: 3 },
  { date: "Thu", appointments: 35, completed: 31, pending: 4 },
  { date: "Fri", appointments: 42, completed: 38, pending: 4 },
  { date: "Sat", appointments: 18, completed: 16, pending: 2 },
  { date: "Sun", appointments: 8, completed: 7, pending: 1 },
];

const departmentData = [
  { name: "Cardiology", value: 28, fill: "#3b82f6" },
  { name: "Orthopedic", value: 22, fill: "#ef4444" },
  { name: "ENT", value: 18, fill: "#f59e0b" },
  { name: "Dermatology", value: 15, fill: "#10b981" },
  { name: "Others", value: 17, fill: "#8b5cf6" },
];

const doctorPerformanceData = [
  { name: "Dr. Rajesh Kumar", patients: 45, rating: 4.8, appointments: 120 },
  { name: "Dr. Priya Sharma", patients: 38, rating: 4.6, appointments: 105 },
  { name: "Dr. Amit Patel", patients: 42, rating: 4.7, appointments: 115 },
  { name: "Dr. Neha Singh", patients: 35, rating: 4.9, appointments: 98 },
];

interface AnalyticsStat {
  label: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
}

export function AdminAnalyticsDashboard() {
  const stats: AnalyticsStat[] = [
    {
      label: "Total Appointments",
      value: "187",
      change: 12.5,
      icon: <Calendar className="h-5 w-5" />,
    },
    {
      label: "Completed",
      value: "165",
      change: 8.2,
      icon: <TrendingUp className="h-5 w-5" />,
    },
    {
      label: "Active Doctors",
      value: "24",
      change: 2.1,
      icon: <Stethoscope className="h-5 w-5" />,
    },
    {
      label: "Registered Patients",
      value: "1,240",
      change: 15.3,
      icon: <Users className="h-5 w-5" />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <Card key={idx}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
                  <p className="text-xs text-green-600 mt-1">
                    ↑ {stat.change}% from last week
                  </p>
                </div>
                <div className="p-3 bg-secondary rounded-lg text-primary">
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointment Trend - Full Width */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Appointment Trend</CardTitle>
            <CardDescription>Last 7 days performance</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={appointmentTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="appointments"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Total"
                />
                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Completed"
                />
                <Line
                  type="monotone"
                  dataKey="pending"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  name="Pending"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Appointments by Department</CardTitle>
            <CardDescription>This month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Doctor Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor Performance Report</CardTitle>
          <CardDescription>Performance metrics and patient feedback</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={doctorPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="patients" fill="#3b82f6" name="Patients Treated" />
              <Bar dataKey="appointments" fill="#10b981" name="Total Appointments" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Performance Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Doctor Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b">
                <tr>
                  <th className="text-left py-2 px-2">Doctor Name</th>
                  <th className="text-right py-2 px-2">Patients</th>
                  <th className="text-right py-2 px-2">Appointments</th>
                  <th className="text-right py-2 px-2">Rating</th>
                  <th className="text-right py-2 px-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {doctorPerformanceData.map((doctor, idx) => (
                  <tr key={idx} className="border-b hover:bg-secondary">
                    <td className="py-3 px-2 font-medium">{doctor.name}</td>
                    <td className="text-right py-3 px-2">{doctor.patients}</td>
                    <td className="text-right py-3 px-2">{doctor.appointments}</td>
                    <td className="text-right py-3 px-2">
                      <span className="flex items-center justify-end gap-1">
                        <Award className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                        {doctor.rating}
                      </span>
                    </td>
                    <td className="text-right py-3 px-2">
                      <span className="inline-block px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-8 w-8 text-orange-600" />
              <div>
                <p className="text-sm font-medium text-orange-900">Pending Approvals</p>
                <p className="text-2xl font-bold text-orange-900">12</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-blue-600" />
              <div>
                <p className="text-sm font-medium text-blue-900">Today's Appointments</p>
                <p className="text-2xl font-bold text-blue-900">8</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <div>
                <p className="text-sm font-medium text-green-900">Monthly Revenue</p>
                <p className="text-2xl font-bold text-green-900">₹2.4L</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
