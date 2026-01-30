import { Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DoctorCardProps {
  name: string;
  specialty: string;
  rating: number;
  availability: string;
  imageUrl?: string;
}

export function DoctorCard({ name, specialty, rating, availability, imageUrl }: DoctorCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg hover:border-primary/30">
      <div className="relative h-32 bg-gradient-to-br from-primary/20 to-accent/20">
        <div className="absolute -bottom-8 left-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-card bg-primary text-primary-foreground text-xl font-bold shadow-lg">
            {imageUrl ? (
              <img src={imageUrl} alt={name} className="h-full w-full rounded-xl object-cover" />
            ) : (
              name.split(" ").map((n) => n[0]).join("")
            )}
          </div>
        </div>
      </div>

      <div className="p-4 pt-10">
        <h3 className="font-semibold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{specialty}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="text-sm font-medium text-foreground">{rating}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{availability}</span>
          </div>
        </div>

        <Button className="mt-4 w-full" size="sm">
          Book Appointment
        </Button>
      </div>
    </div>
  );
}
