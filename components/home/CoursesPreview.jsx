import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Monitor,
  Table2,
  Calculator,
  PieChart,
  ArrowRight,
} from "lucide-react";

export default function CoursesPreview() {
  const courses = [
    {
      title: "Basic Computer Course",
      duration: "3 Months",
      icon: Monitor,
      desc: "Build a strong digital foundation with hands-on training in MS Office, internet & typing.",
      theme: {
        light: "bg-primary/10 text-primary",
        border: "group-hover:border-primary/20",
        shadow: "group-hover:shadow-primary/5",
        bgIcon: "text-primary/5",
      },
    },
    {
      title: "Advanced Excel Training",
      duration: "3 Months",
      icon: Table2,
      desc: "Master Excel for office work, MIS reporting, and data analysis with real-world assignments.",
      theme: {
        light: "bg-primary/10 text-primary",
        border: "group-hover:border-primary/20",
        shadow: "group-hover:shadow-primary/5",
        bgIcon: "text-primary/5",
      },
    },
    {
      title: "Tally Prime with GST",
      duration: "2-3 Months",
      icon: Calculator,
      desc: "Learn accounting software used in every Indian business. Covers GST, payroll, inventory.",
      theme: {
        light: "bg-accent/10 text-accent",
        border: "group-hover:border-accent/20",
        shadow: "group-hover:shadow-accent/5",
        bgIcon: "text-accent/5",
      },
    },
    {
      title: "Basic E-Accounting",
      duration: "2 Months",
      icon: PieChart,
      desc: "Get started with digital accounting principles, ledger management, and financial reporting.",
      theme: {
        light: "bg-accent/10 text-accent",
        border: "group-hover:border-accent/20",
        shadow: "group-hover:shadow-accent/5",
        bgIcon: "text-accent/5",
      },
    },
  ];

  return (
    <section className="py-24 bg-slate-50/50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl text-left">
            <Badge
              variant="secondary"
              className="mb-6 py-1.5 px-4 text-sm font-semibold text-primary bg-primary/10 hover:bg-primary/15 border-none"
            >
              Explore Our Programs
            </Badge>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Our Job-Oriented Courses
            </h2>
            <p className="text-lg text-slate-600 font-medium leading-relaxed">
              Courses carefully designed to bridge the gap between education and
              employment, giving you the skills companies are looking for.
            </p>
          </div>
          <Link href="/courses">
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-base font-semibold border-2 hover:bg-primary hover:text-white transition-all duration-300"
            >
              View All Courses
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course, idx) => {
            const IconComponent = course.icon;

            return (
              <Card
                key={idx}
                className={`group relative overflow-hidden flex flex-col bg-white border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${course.theme.shadow} ${course.theme.border} animate-slide-up`}
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <IconComponent
                  className={`absolute -right-8 -bottom-8 w-48 h-48 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-12 ${course.theme.bgIcon}`}
                />

                <CardHeader className="relative z-10 pb-4">
                  <div className="flex justify-between items-start mb-4">
                    <div
                      className={`p-3 rounded-xl transition-colors duration-300 ${course.theme.light}`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <Badge
                      variant="outline"
                      className="font-semibold bg-white/80 backdrop-blur-sm border-slate-200 text-slate-500"
                    >
                      {course.duration}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 leading-tight group-hover:text-primary transition-colors">
                    {course.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative z-10 flex-grow pb-2">
                  <CardDescription className="text-base text-slate-600 font-medium leading-relaxed">
                    {course.desc}
                  </CardDescription>
                </CardContent>

                <CardFooter className="relative z-10 pt-4 border-t border-slate-100 mt-auto">
                  <Link
                    href={`/courses/${course.title.toLowerCase().replace(/ /g, "-")}`}
                    className="w-full"
                  >
                    <Button
                      variant="ghost"
                      className="w-full justify-between group/btn hover:bg-transparent hover:text-primary p-0 h-auto font-semibold text-slate-600"
                    >
                      Know More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
