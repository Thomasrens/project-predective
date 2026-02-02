import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Award } from "lucide-react";
import examsData from "@/lib/data/exams.json";

export default function ResultsPage() {
  const examsWithResults = examsData.exams.map((exam) => ({
    ...exam,
    resultStatus: exam.status === "Closed" ? "Declared" : "Pending",
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Exam Results</h1>
        <p className="text-muted-foreground">
          Check latest results for all government examinations. Click on the result link to view your scorecard.
        </p>
      </div>

      {/* Results Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card className="bg-success/10 border-success/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
                <Award className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-success">
                  {examsWithResults.filter((e) => e.resultStatus === "Declared").length}
                </p>
                <p className="text-sm text-muted-foreground">Results Declared</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-warning/10 border-warning/20">
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-warning/20 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-warning">
                  {examsWithResults.filter((e) => e.resultStatus === "Pending").length}
                </p>
                <p className="text-sm text-muted-foreground">Results Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Exam Results</CardTitle>
          <CardDescription>View and check results for all government examinations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Exam Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Exam Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {examsWithResults.map((exam) => (
                  <tr key={exam.id} className="border-b border-border hover:bg-muted/50">
                    <td className="py-3 px-4">
                      <span className="font-medium text-foreground">{exam.name}</span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="outline">{exam.category}</Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground">
                      {new Date(exam.examDate).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        className={
                          exam.resultStatus === "Declared"
                            ? "bg-success text-success-foreground"
                            : "bg-warning text-warning-foreground"
                        }
                      >
                        {exam.resultStatus}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <a href={exam.resultLink} target="_blank" rel="noopener noreferrer">
                        <Button
                          variant={exam.resultStatus === "Declared" ? "default" : "outline"}
                          size="sm"
                          className="gap-1"
                        >
                          <ExternalLink className="h-3 w-3" />
                          {exam.resultStatus === "Declared" ? "View Result" : "Check Status"}
                        </Button>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="mt-8 bg-primary/5 border-primary/20">
        <CardContent className="pt-6">
          <h3 className="font-semibold text-foreground mb-2">Important Notes</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>- Results are declared on official websites only. Always verify from official sources.</li>
            <li>- Keep your registration number and date of birth handy to check results.</li>
            <li>- Download and save your scorecard immediately after results are declared.</li>
            <li>- For any discrepancy, contact the respective examination body.</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
