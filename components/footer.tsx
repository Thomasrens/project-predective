import Link from "next/link";
import { GraduationCap } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg text-foreground">SarkariExam</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Your trusted source for government exam notifications, study materials, and career guidance.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/exams" className="text-muted-foreground hover:text-foreground transition-colors">
                  All Exams
                </Link>
              </li>
              <li>
                <Link href="/study-materials" className="text-muted-foreground hover:text-foreground transition-colors">
                  Study Materials
                </Link>
              </li>
              <li>
                <Link href="/results" className="text-muted-foreground hover:text-foreground transition-colors">
                  Results
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">Exam Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/exams?category=SSC" className="text-muted-foreground hover:text-foreground transition-colors">
                  SSC Exams
                </Link>
              </li>
              <li>
                <Link href="/exams?category=UPSC" className="text-muted-foreground hover:text-foreground transition-colors">
                  UPSC Exams
                </Link>
              </li>
              <li>
                <Link href="/exams?category=Banking" className="text-muted-foreground hover:text-foreground transition-colors">
                  Banking Exams
                </Link>
              </li>
              <li>
                <Link href="/exams?category=Railway" className="text-muted-foreground hover:text-foreground transition-colors">
                  Railway Exams
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-3">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="text-muted-foreground">Privacy Policy</span>
              </li>
              <li>
                <span className="text-muted-foreground">Terms of Service</span>
              </li>
              <li>
                <span className="text-muted-foreground">Disclaimer</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6">
          <p className="text-center text-sm text-muted-foreground">
            <strong>Disclaimer:</strong> This portal is for informational purposes only. Please verify all information from official government websites before applying.
          </p>
          <p className="text-center text-sm text-muted-foreground mt-2">
            &copy; {new Date().getFullYear()} SarkariExam Portal. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
