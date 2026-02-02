"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExternalLink, Youtube, Globe, FileText, Filter } from "lucide-react";
import examsData from "@/lib/data/exams.json";

const categories = ["All Exams", "SSC", "UPSC", "Banking", "Railway", "Defence"];
const types = ["All", "YouTube", "Portal", "PDF"];

export default function StudyMaterialsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Exams");
  const [selectedType, setSelectedType] = useState("All");

  const filteredMaterials = useMemo(() => {
    return examsData.studyMaterials.filter((material) => {
      const matchesCategory =
        selectedCategory === "All Exams" || material.category === selectedCategory || material.category === "All Exams";
      const matchesType =
        selectedType === "All" || material.type === selectedType;
      return matchesCategory && matchesType;
    });
  }, [selectedCategory, selectedType]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "YouTube":
        return <Youtube className="h-5 w-5" />;
      case "Portal":
        return <Globe className="h-5 w-5" />;
      case "PDF":
        return <FileText className="h-5 w-5" />;
      default:
        return <Globe className="h-5 w-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "YouTube":
        return "bg-red-100 text-red-700";
      case "Portal":
        return "bg-blue-100 text-blue-700";
      case "PDF":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Study Materials</h1>
        <p className="text-muted-foreground">
          Access free study resources, video lectures, and preparation materials for all government exams.
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <h2 className="font-semibold text-foreground">Filter Resources</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Select Type" />
              </SelectTrigger>
              <SelectContent>
                {types.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Resource Cards */}
      {filteredMaterials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => (
            <Card key={material.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <Badge className={getTypeColor(material.type)}>
                    <span className="flex items-center gap-1">
                      {getTypeIcon(material.type)}
                      {material.type}
                    </span>
                  </Badge>
                  <Badge variant="outline">{material.category}</Badge>
                </div>
                <CardTitle className="text-lg mt-3">{material.title}</CardTitle>
                <CardDescription>{material.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <a href={material.link} target="_blank" rel="noopener noreferrer">
                  <Button className="w-full gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Visit Resource
                  </Button>
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No resources found for the selected filters.</p>
            <Button
              variant="link"
              onClick={() => {
                setSelectedCategory("All Exams");
                setSelectedType("All");
              }}
            >
              Clear filters
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Tips Section */}
      <Card className="mt-12 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle>How to Use These Resources Effectively</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 font-bold">
                1
              </div>
              <p className="text-sm text-muted-foreground">
                Start with NCERT books and build strong fundamentals
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 font-bold">
                2
              </div>
              <p className="text-sm text-muted-foreground">
                Watch video lectures for complex topics and concepts
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 font-bold">
                3
              </div>
              <p className="text-sm text-muted-foreground">
                Practice with previous year papers and mock tests
              </p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 font-bold">
                4
              </div>
              <p className="text-sm text-muted-foreground">
                Stay updated with current affairs and news daily
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
