"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { ExamCard } from "@/components/exam-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter } from "lucide-react";
import examsData from "@/lib/data/exams.json";
import { Suspense } from "react";

const categories = ["All", "SSC", "UPSC", "Banking", "Railway", "Defence", "State PSC"];
const statuses = ["All", "Open", "Upcoming", "Closed"];

function ExamsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredExams = useMemo(() => {
    return examsData.exams.filter((exam) => {
      const matchesSearch =
        exam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        selectedCategory === "All" || exam.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "All" || exam.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [searchQuery, selectedCategory, selectedStatus]);

  const openExams = filteredExams.filter((e) => e.status === "Open").length;
  const upcomingExams = filteredExams.filter((e) => e.status === "Upcoming").length;
  const closedExams = filteredExams.filter((e) => e.status === "Closed").length;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Government Exams</h1>
        <p className="text-muted-foreground">
          Browse all government exam notifications across categories
        </p>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-lg border border-border p-4 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="h-5 w-5 text-muted-foreground" />
          <h2 className="font-semibold text-foreground">Filters</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search exams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger>
              <SelectValue placeholder="Select Status" />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {(selectedCategory !== "All" || selectedStatus !== "All" || searchQuery) && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedCategory !== "All" && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedCategory("All")}
              >
                {selectedCategory} &times;
              </Button>
            )}
            {selectedStatus !== "All" && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSelectedStatus("All")}
              >
                {selectedStatus} &times;
              </Button>
            )}
            {searchQuery && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSearchQuery("")}
              >
                "{searchQuery}" &times;
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-success/10 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-success">{openExams}</p>
          <p className="text-sm text-muted-foreground">Open</p>
        </div>
        <div className="bg-warning/10 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-warning">{upcomingExams}</p>
          <p className="text-sm text-muted-foreground">Upcoming</p>
        </div>
        <div className="bg-destructive/10 rounded-lg p-4 text-center">
          <p className="text-2xl font-bold text-destructive">{closedExams}</p>
          <p className="text-sm text-muted-foreground">Closed</p>
        </div>
      </div>

      {/* Exams Grid */}
      {filteredExams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExams.map((exam) => (
            <ExamCard
              key={exam.id}
              id={exam.id}
              name={exam.name}
              category={exam.category}
              notificationDate={exam.notificationDate}
              applyLastDate={exam.applyLastDate}
              status={exam.status as "Open" | "Upcoming" | "Closed"}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <p className="text-muted-foreground">No exams found matching your criteria.</p>
          <Button
            variant="link"
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
              setSelectedStatus("All");
            }}
          >
            Clear all filters
          </Button>
        </div>
      )}
    </div>
  );
}

export default function ExamsPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
            <div className="h-32 bg-muted rounded"></div>
          </div>
        </div>
      }
    >
      <ExamsContent />
    </Suspense>
  );
}
