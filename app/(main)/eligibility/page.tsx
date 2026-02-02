"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { GraduationCap, Search, ArrowRight, CheckCircle, XCircle } from "lucide-react";
import examsData from "@/lib/data/exams.json";

const qualifications = [
  { value: "10th", label: "10th Pass", description: "Completed 10th standard" },
  { value: "12th", label: "12th Pass", description: "Completed 12th standard (Intermediate)" },
  { value: "Graduation", label: "Graduation", description: "Bachelor's degree in any discipline" },
  { value: "Post-Graduation", label: "Post-Graduation", description: "Master's degree or higher" },
];

const qualificationHierarchy: Record<string, string[]> = {
  "10th": ["10th"],
  "12th": ["10th", "12th"],
  Graduation: ["10th", "12th", "Graduation"],
  "Post-Graduation": ["10th", "12th", "Graduation", "Post-Graduation"],
};

export default function EligibilityPage() {
  const [selectedQualification, setSelectedQualification] = useState<string>("");

  const eligibleExams = useMemo(() => {
    if (!selectedQualification) return [];

    const eligibleQualifications = qualificationHierarchy[selectedQualification] || [];
    return examsData.exams.filter((exam) =>
      eligibleQualifications.includes(exam.eligibility.qualification)
    );
  }, [selectedQualification]);

  const ineligibleExams = useMemo(() => {
    if (!selectedQualification) return [];

    const eligibleQualifications = qualificationHierarchy[selectedQualification] || [];
    return examsData.exams.filter(
      (exam) => !eligibleQualifications.includes(exam.eligibility.qualification)
    );
  }, [selectedQualification]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Eligibility Checker</h1>
        <p className="text-muted-foreground">
          Find government exams that match your educational qualification.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Qualification Selector */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-primary" />
                Select Your Qualification
              </CardTitle>
              <CardDescription>
                Choose your highest educational qualification
              </CardDescription>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={selectedQualification}
                onValueChange={setSelectedQualification}
                className="space-y-3"
              >
                {qualifications.map((qual) => (
                  <div key={qual.value} className="flex items-start space-x-3">
                    <RadioGroupItem value={qual.value} id={qual.value} className="mt-1" />
                    <Label htmlFor={qual.value} className="cursor-pointer flex-1">
                      <span className="font-medium text-foreground">{qual.label}</span>
                      <p className="text-sm text-muted-foreground">{qual.description}</p>
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              {selectedQualification && (
                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <p className="text-sm text-foreground">
                    <strong>{eligibleExams.length}</strong> exams available for{" "}
                    <strong>
                      {qualifications.find((q) => q.value === selectedQualification)?.label}
                    </strong>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-8">
          {!selectedQualification ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Select Your Qualification
                </h3>
                <p className="text-muted-foreground">
                  Choose your educational qualification from the left panel to see eligible exams.
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              {/* Eligible Exams */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <h2 className="text-xl font-semibold text-foreground">
                    Eligible Exams ({eligibleExams.length})
                  </h2>
                </div>

                {eligibleExams.length > 0 ? (
                  <div className="space-y-4">
                    {eligibleExams.map((exam) => (
                      <Card key={exam.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="py-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">{exam.category}</Badge>
                                <Badge
                                  className={
                                    exam.status === "Open"
                                      ? "bg-success text-success-foreground"
                                      : exam.status === "Upcoming"
                                        ? "bg-warning text-warning-foreground"
                                        : "bg-destructive text-destructive-foreground"
                                  }
                                >
                                  {exam.status}
                                </Badge>
                              </div>
                              <h3 className="font-semibold text-foreground mb-1">{exam.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                Qualification: {exam.eligibility.qualification} | Age:{" "}
                                {exam.eligibility.ageLimit}
                              </p>
                            </div>
                            <Link href={`/exams/${exam.id}`}>
                              <Button variant="outline" size="sm" className="gap-1 bg-transparent">
                                Details
                                <ArrowRight className="h-3 w-3" />
                              </Button>
                            </Link>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="py-8 text-center">
                      <p className="text-muted-foreground">
                        No eligible exams found for this qualification.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Not Eligible Exams */}
              {ineligibleExams.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <XCircle className="h-5 w-5 text-destructive" />
                    <h2 className="text-xl font-semibold text-foreground">
                      Requires Higher Qualification ({ineligibleExams.length})
                    </h2>
                  </div>

                  <div className="space-y-4 opacity-70">
                    {ineligibleExams.map((exam) => (
                      <Card key={exam.id} className="bg-muted/50">
                        <CardContent className="py-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge variant="outline">{exam.category}</Badge>
                              </div>
                              <h3 className="font-semibold text-foreground mb-1">{exam.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                Required: <strong>{exam.eligibility.qualification}</strong> | Age:{" "}
                                {exam.eligibility.ageLimit}
                              </p>
                            </div>
                            <Badge variant="secondary">Not Eligible</Badge>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
