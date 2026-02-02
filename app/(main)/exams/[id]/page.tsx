import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Clock,
  Users,
  BookOpen,
  FileText,
  ExternalLink,
  ArrowLeft,
  CheckCircle,
} from "lucide-react";
import examsData from "@/lib/data/exams.json";
import { cn } from "@/lib/utils";

interface ExamDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function ExamDetailsPage({ params }: ExamDetailsPageProps) {
  const { id } = await params;
  const exam = examsData.exams.find((e) => e.id === id);

  if (!exam) {
    notFound();
  }

  const statusStyles = {
    Open: "bg-success text-success-foreground",
    Upcoming: "bg-warning text-warning-foreground",
    Closed: "bg-destructive text-destructive-foreground",
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/exams" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors">
        <ArrowLeft className="h-4 w-4" />
        Back to Exams
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-start gap-3 flex-wrap mb-4">
              <Badge variant="outline">{exam.category}</Badge>
              <Badge className={cn(statusStyles[exam.status as keyof typeof statusStyles])}>
                {exam.status}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{exam.name}</h1>
            <p className="text-muted-foreground">
              Get complete details about eligibility, syllabus, exam pattern, and important dates.
            </p>
          </div>

          {/* Eligibility */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-primary" />
                Eligibility Criteria
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-foreground">
                  <strong>Qualification:</strong> {exam.eligibility.qualification}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-foreground">
                  <strong>Age Limit:</strong> {exam.eligibility.ageLimit}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-foreground">
                  <strong>Nationality:</strong> {exam.eligibility.nationality}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Syllabus */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Syllabus
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {exam.syllabus.map((topic, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-sm flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-foreground">{topic}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Exam Pattern */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                Exam Pattern
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(exam.examPattern).map(([stage, details], index) => (
                <div key={stage}>
                  <h4 className="font-semibold text-foreground capitalize mb-1">
                    {stage.replace(/([A-Z])/g, " $1").trim()}
                  </h4>
                  <p className="text-muted-foreground">{details}</p>
                  {index < Object.entries(exam.examPattern).length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Important Dates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Important Dates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Calendar className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Notification Date</p>
                  <p className="font-semibold text-foreground">
                    {new Date(exam.notificationDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Last Date to Apply</p>
                  <p className="font-semibold text-foreground">
                    {new Date(exam.applyLastDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                  <FileText className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Exam Date</p>
                  <p className="font-semibold text-foreground">
                    {new Date(exam.examDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <a href={exam.officialLink} target="_blank" rel="noopener noreferrer" className="block">
                <Button className="w-full gap-2" disabled={exam.status === "Closed"}>
                  <ExternalLink className="h-4 w-4" />
                  {exam.status === "Closed" ? "Applications Closed" : "Apply Online"}
                </Button>
              </a>
              <a href={exam.resultLink} target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="outline" className="w-full gap-2 bg-transparent">
                  <FileText className="h-4 w-4" />
                  Check Results
                </Button>
              </a>
              <Link href="/study-materials" className="block">
                <Button variant="secondary" className="w-full gap-2">
                  <BookOpen className="h-4 w-4" />
                  Study Materials
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="pt-6">
              <h4 className="font-semibold text-foreground mb-2">Preparation Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>- Start with NCERT books for basics</li>
                <li>- Practice previous year papers</li>
                <li>- Focus on time management</li>
                <li>- Join online mock test series</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
