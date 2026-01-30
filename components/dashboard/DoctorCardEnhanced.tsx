import { Star, MapPin, Award, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Doctor } from "@/types/appointment";

interface DoctorCardEnhancedProps {
  doctor: Doctor;
  onBook?: (doctor: Doctor) => void;
}

export function DoctorCardEnhanced({ doctor, onBook }: DoctorCardEnhancedProps) {
  // Generate unique avatar based on doctor name
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${doctor.name}`;

  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border-0 h-full flex flex-col">
      {/* Header Background */}
      <div className="h-24 bg-gradient-to-r from-blue-600 to-emerald-500"></div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        {/* Doctor Image */}
        <div className="-mt-16 mb-4 flex justify-center">
          <img
            src={avatarUrl}
            alt={doctor.name}
            className="h-32 w-32 rounded-2xl border-4 border-white shadow-lg object-cover"
          />
        </div>

        {/* Doctor Info */}
        <div className="text-center mb-4">
          <h3 className="text-xl font-bold text-slate-900">Dr. {doctor.name}</h3>
          <p className="text-sm text-slate-600 font-medium mt-1">{doctor.specialization}</p>
          <p className="text-xs text-slate-500 mt-1">{doctor.departmentName}</p>
        </div>

        {/* Rating */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-bold text-slate-900">{doctor.rating}</span>
            <span className="text-xs text-slate-600">(420 reviews)</span>
          </div>
        </div>

        {/* Experience Badge */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Award className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-semibold text-slate-700">12+ Years Experience</span>
        </div>

        {/* Fee */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-3 rounded-lg mb-4 border border-green-200">
          <p className="text-xs text-slate-600">Consultation Fee</p>
          <p className="text-lg font-bold text-green-600">₹{doctor.consultationFee}</p>
        </div>

        {/* Specialties Tags */}
        <div className="flex flex-wrap gap-2 mb-4 justify-center">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Online
          </Badge>
          <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
            Available Now
          </Badge>
        </div>

        {/* Quick Contact */}
        <div className="flex gap-2 mb-4">
          <Button variant="outline" className="flex-1 text-slate-700 border-slate-300 hover:bg-slate-50">
            <PhoneCall className="h-4 w-4 mr-2" />
            Call
          </Button>
          <Button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white" onClick={() => onBook?.(doctor)}>
            Book Now
          </Button>
        </div>

        {/* Description */}
        <p className="text-xs text-slate-600 text-center leading-relaxed">
          Specialist in {doctor.specialization.toLowerCase()} with expertise in patient care and modern medical practices.
        </p>
      </div>
    </Card>
  );
}
