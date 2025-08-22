import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Coffee, Users, Utensils, Package, Clock, Smile } from "lucide-react"

export function SkillsSection() {
  const skills = [
    {
      name: "Customer Service",
      level: 95,
      icon: Users,
      description: "Friendly and professional interactions",
    },
    {
      name: "Latte Art",
      level: 90,
      icon: Coffee,
      description: "Creating beautiful coffee art designs",
    },
    {
      name: "Food & Beverage Pairing",
      level: 85,
      icon: Utensils,
      description: "Matching flavors for optimal experience",
    },
    {
      name: "Inventory Management",
      level: 80,
      icon: Package,
      description: "Efficient stock control and organization",
    },
    {
      name: "Speed & Efficiency",
      level: 92,
      icon: Clock,
      description: "Quick order processing and preparation",
    },
    {
      name: "Team Collaboration",
      level: 88,
      icon: Smile,
      description: "Working effectively with colleagues",
    },
  ]

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <p className="text-lg text-muted-foreground">
            Core competencies developed through hands-on experience and training
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <skill.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">{skill.name}</h3>
                    <p className="text-sm text-muted-foreground">{skill.description}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-card-foreground">Proficiency</span>
                    <span className="text-sm text-primary font-semibold">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
