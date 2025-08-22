import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      company: "Note Coffee",
      location: "Pattaya",
      position: "Barista",
      duration: "2024 - 2025 (6 months)",
      type: "Full-time",
      responsibilities: [
        "Maintained a clean and professional appearance",
        "Took coffee, food and other orders efficiently",
        "Prepared beverages and food items quickly and effectively",
        "Delivered excellent customer service",
        "Managed inventory and restocked ingredients",
      ],
    },
    {
      company: "Simple Coffee",
      location: "Bangkok",
      position: "Main Barista",
      duration: "2023 - 2024",
      type: "Part-time",
      responsibilities: [
        "Delivered excellent customer service and prompt food and beverage delivery",
        "Took orders from clients quickly and effectively",
        "Washed dishes and restocked ingredients",
        "Maintained high standards of cleanliness and organization",
        "Trained new staff members on coffee preparation techniques",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Work Experience</h2>
          <p className="text-lg text-muted-foreground">
            Building expertise through hands-on experience in diverse coffee environments
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-xl text-card-foreground">{exp.position}</CardTitle>
                    <h3 className="text-lg font-semibold text-primary mt-1">{exp.company}</h3>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Badge variant="secondary" className="w-fit">
                      {exp.type}
                    </Badge>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                      <span className="text-card-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
