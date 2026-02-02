import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExamCardProps {
  id: string;
  name: string;
  category: string;
  notificationDate: string;
  applyLastDate: string;
  status: "Open" | "Upcoming" | "Closed";
}

export function ExamCard({
  id,
  name,
  category,
  notificationDate,
  applyLastDate,
  status,
}: ExamCardProps) {
  const statusStyles = {
    Open: "bg-success text-success-foreground",
    Upcoming: "bg-warning text-warning-foreground",
    Closed: "bg-destructive text-destructive-foreground",
  };

  const categoryStyles: Record<string, string> = {
    SSC: "bg-blue-100 text-blue-800",
    UPSC: "bg-amber-100 text-amber-800",
    Banking: "bg-emerald-100 text-emerald-800",
    Railway: "bg-red-100 text-red-800",
    Defence: "bg-slate-100 text-slate-800",
    "State PSC": "bg-orange-100 text-orange-800",
  };

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <Badge className={cn("text-xs", categoryStyles[category] || "bg-muted text-muted-foreground")}>
            {category}
          </Badge>
          <Badge className={cn("text-xs", statusStyles[status])}>
            {status}
          </Badge>
        </div>
        <h3 className="font-semibold text-lg text-foreground mt-2 leading-tight">{name}</h3>
      </CardHeader>
      <CardContent className="flex-1 space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>Notification: {new Date(notificationDate).toLocaleDateString("en-IN")}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Last Date: {new Date(applyLastDate).toLocaleDateString("en-IN")}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Link href={`/exams/${id}`} className="w-full">
          <Button variant="outline" className="w-full group bg-transparent">
            View Details
            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
