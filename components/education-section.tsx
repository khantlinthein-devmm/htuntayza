import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Calendar } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      title: "High School Diploma",
      institution: "Local High School",
      year: "2025",
      status: "Completed",
      icon: GraduationCap,
    },
    {
      title: "Barista Advanced Diploma",
      institution: "Coffee Training Institute",
      year: "In Progress",
      status: "In Progress",
      icon: Award,
    },
    {
      title: "SCA Intermediate Certificate",
      institution: "Specialty Coffee Association",
      year: "In Progress",
      status: "In Progress",
      icon: Award,
    },
  ]

  return (
    <section id="education" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Education & Certifications</h2>
          <p className="text-lg text-muted-foreground">Committed to continuous learning and professional development</p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((item, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-lg text-card-foreground">{item.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{item.institution}</p>
              </CardHeader>

              <CardContent className="text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{item.year}</span>
                </div>

                <Badge
                  variant={item.status === "Completed" ? "default" : "secondary"}
                  className={item.status === "Completed" ? "bg-primary" : ""}
                >
                  {item.status}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
