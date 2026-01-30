import { useState, useMemo } from "react";
import { Search, MapPin, Star, DollarSign, Calendar, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { Doctor, Department } from "@/types/appointment";

// Mock data
const DEPARTMENTS: Department[] = [
  {
    id: "dept-1",
    name: "Cardiology",
    description: "Heart and cardiovascular diseases",
    doctors: [
      {
        id: "doc-1",
        name: "Dr. Rajesh Kumar",
        email: "rajesh@hospital.com",
        departmentId: "dept-1",
        departmentName: "Cardiology",
        specialization: "Interventional Cardiologist",
        rating: 4.8,
        consultationFee: 500,
        availableSlots: [],
        workingHours: { startTime: "09:00", endTime: "18:00", slotDuration: 30 },
        isAvailable: true,
      },
    ],
  },
  {
    id: "dept-2",
    name: "Orthopedic",
    description: "Bones and joint disorders",
    doctors: [
      {
        id: "doc-2",
        name: "Dr. Priya Sharma",
        email: "priya@hospital.com",
        departmentId: "dept-2",
        departmentName: "Orthopedic",
        specialization: "Orthopedic Surgeon",
        rating: 4.6,
        consultationFee: 400,
        availableSlots: [],
        workingHours: { startTime: "10:00", endTime: "17:00", slotDuration: 30 },
        isAvailable: true,
      },
    ],
  },
  {
    id: "dept-3",
    name: "ENT",
    description: "Ear, Nose and Throat",
    doctors: [
      {
        id: "doc-3",
        name: "Dr. Amit Patel",
        email: "amit@hospital.com",
        departmentId: "dept-3",
        departmentName: "ENT",
        specialization: "ENT Specialist",
        rating: 4.7,
        consultationFee: 350,
        availableSlots: [],
        workingHours: { startTime: "11:00", endTime: "19:00", slotDuration: 20 },
        isAvailable: true,
      },
    ],
  },
  {
    id: "dept-4",
    name: "Dermatology",
    description: "Skin diseases and conditions",
    doctors: [
      {
        id: "doc-4",
        name: "Dr. Neha Singh",
        email: "neha@hospital.com",
        departmentId: "dept-4",
        departmentName: "Dermatology",
        specialization: "Dermatologist",
        rating: 4.9,
        consultationFee: 300,
        availableSlots: [],
        workingHours: { startTime: "09:00", endTime: "17:00", slotDuration: 25 },
        isAvailable: true,
      },
    ],
  },
];

interface DoctorFilterProps {
  onDoctorSelect?: (doctor: Doctor) => void;
}

export function DoctorFilter({ onDoctorSelect }: DoctorFilterProps) {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState("");

  const doctors = useMemo(() => {
    let result: Doctor[] = [];

    // Get all doctors
    DEPARTMENTS.forEach((dept) => {
      result = [...result, ...dept.doctors];
    });

    // Filter by department
    if (selectedDepartment) {
      result = result.filter((doc) => doc.departmentId === selectedDepartment);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(query) ||
          doc.specialization.toLowerCase().includes(query) ||
          doc.departmentName.toLowerCase().includes(query)
      );
    }

    return result;
  }, [selectedDepartment, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card className="shadow-lg border-0">
        <div className="bg-gradient-to-r from-blue-50 to-emerald-50 border-b border-blue-100">
          <CardHeader>
            <CardTitle className="text-2xl text-slate-900 flex items-center gap-2">
              <Filter className="h-6 w-6 text-blue-600" />
              Find a Doctor
            </CardTitle>
            <CardDescription className="text-slate-600">Browse by department or search by name</CardDescription>
          </CardHeader>
        </div>
        <CardContent className="space-y-6 pt-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-blue-600" />
            <Input
              placeholder="Search doctors, specialization..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-11 border-2 border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-lg text-slate-900 placeholder-slate-400"
            />
          </div>

          {/* Department Filter */}
          <div className="space-y-3">
            <label className="text-sm font-bold text-slate-700">Filter by Department</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <button
                onClick={() => setSelectedDepartment("")}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  selectedDepartment === ""
                    ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
                    : "bg-slate-100 text-slate-700 border-2 border-slate-200 hover:border-blue-400 hover:bg-blue-50"
                }`}
              >
                All
              </button>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept.id}
                  onClick={() => setSelectedDepartment(dept.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    selectedDepartment === dept.id
                      ? "bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg"
                      : "bg-slate-100 text-slate-700 border-2 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50"
                  }`}
                >
                  {dept.name}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Doctor List */}
      <div className="space-y-4">
        {doctors.length === 0 ? (
          <Card className="shadow-lg border-0">
            <CardContent className="py-12 text-center">
              <p className="text-slate-600 font-medium text-lg">No doctors found. Try adjusting your filters.</p>
            </CardContent>
          </Card>
        ) : (
          doctors.map((doctor) => (
            <Card key={doctor.id} className="shadow-lg hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
              <div className="h-1 bg-gradient-to-r from-blue-600 to-emerald-500"></div>
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
                  <div className="flex-1 space-y-4">
                    <div>
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-slate-900">Dr. {doctor.name}</h3>
                          <p className="text-sm text-slate-600 font-medium">{doctor.specialization}</p>
                        </div>
                        <Badge className="bg-gradient-to-r from-blue-100 to-blue-50 text-blue-700 border border-blue-200 font-semibold">{doctor.departmentName}</Badge>
                      </div>

                      {/* Doctor Stats */}
                      <div className="grid grid-cols-3 gap-4 mt-4 p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                            <span className="font-bold text-slate-900">{doctor.rating}/5</span>
                          </div>
                          <p className="text-xs text-slate-600">Rating</p>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-5 w-5 text-green-600" />
                            <span className="font-bold text-slate-900">₹{doctor.consultationFee}</span>
                          </div>
                          <p className="text-xs text-slate-600">Consultation</p>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-5 w-5 text-blue-600" />
                            <span className="font-bold text-slate-900 text-sm">{doctor.workingHours.startTime}-{doctor.workingHours.endTime}</span>
                          </div>
                          <p className="text-xs text-slate-600">Hours</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3 w-full md:w-auto">
                    <Button
                      onClick={() => onDoctorSelect?.(doctor)}
                      className="flex-1 md:flex-none h-11 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold rounded-lg shadow-lg"
                    >
                      Book Now
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

export { DEPARTMENTS };
