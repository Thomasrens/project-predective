"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExamCard } from "@/components/exam-card";
import { Search, BookOpen, FileText, Award, Users, ArrowRight, TrendingUp, Bell } from "lucide-react";
import examsData from "@/lib/data/exams.json";

const categories = [
  { name: "SSC", icon: FileText, count: 15, color: "bg-blue-500" },
  { name: "UPSC", icon: Award, count: 8, color: "bg-amber-500" },
  { name: "Banking", icon: TrendingUp, count: 12, color: "bg-emerald-500" },
  { name: "Railway", icon: Users, count: 10, color: "bg-red-500" },
  { name: "Defence", icon: Award, count: 6, color: "bg-slate-600" },
  { name: "State PSC", icon: BookOpen, count: 20, color: "bg-orange-500" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");

  const latestExams = examsData.exams.slice(0, 6);
  const filteredExams = searchQuery
    ? examsData.exams.filter((exam) =>
        exam.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exam.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : latestExams;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
              Your Gateway to Government Jobs
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8 text-pretty">
              Get latest exam notifications, study materials, and results for SSC, UPSC, Banking, Railway, and more government exams.
            </p>

            {/* Search Bar */}
            <div className="flex gap-2 max-w-xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search exams by name or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 bg-card text-card-foreground"
                />
              </div>
              <Button size="lg" variant="secondary" className="h-12">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">Exam Categories</h2>
            <Link href="/exams">
              <Button variant="ghost" className="gap-2">
                View All
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Link key={category.name} href={`/exams?category=${category.name}`}>
                  <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className={`${category.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-foreground">{category.name}</h3>
                      <p className="text-sm text-muted-foreground">{category.count}+ Exams</p>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Notifications */}
      <section className="py-12 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <Bell className="h-6 w-6 text-accent" />
              <h2 className="text-2xl font-bold text-foreground">
                {searchQuery ? "Search Results" : "Latest Notifications"}
              </h2>
            </div>
            {!searchQuery && (
              <Link href="/exams">
                <Button variant="outline" className="gap-2 bg-transparent">
                  View All Exams
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>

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
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-muted-foreground">No exams found matching your search.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">Why Choose SarkariExam?</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center">
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Bell className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-lg">Instant Notifications</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Get instant updates on new exam notifications, application deadlines, and result announcements.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-lg">Free Study Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Access curated study materials, previous year papers, and video lectures from top educators.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="h-7 w-7 text-primary" />
                </div>
                <CardTitle className="text-lg">Eligibility Checker</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Find exams matching your qualification with our smart eligibility checker tool.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Start Your Government Job Journey?</h2>
          <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
            Create a free account to save your preferences, track applications, and get personalized exam recommendations.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/login">
              <Button size="lg" variant="secondary">
                Get Started Free
              </Button>
            </Link>
            <Link href="/eligibility">
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent">
                Check Eligibility
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
