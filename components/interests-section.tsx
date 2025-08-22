import { Card, CardContent } from "@/components/ui/card"
import { Coffee, MapPin, ChefHat, Music, Plane } from "lucide-react"

export function InterestsSection() {
  const interests = [
    {
      title: "Specialty Coffee Brewing",
      description: "Exploring different brewing methods and coffee origins",
      icon: Coffee,
    },
    {
      title: "Latte Art",
      description: "Perfecting artistic designs in coffee",
      icon: Coffee,
    },
    {
      title: "Café Culture",
      description: "Discovering local cafés and coffee communities",
      icon: MapPin,
    },
    {
      title: "Culinary Experiments",
      description: "Cooking and trying new recipes",
      icon: ChefHat,
    },
    {
      title: "Travel & Culture",
      description: "Learning about different cultures through travel",
      icon: Plane,
    },
    {
      title: "Music & Events",
      description: "Enjoying music and participating in community events",
      icon: Music,
    },
  ]

  return (
    <section id="interests" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Interests & Passions</h2>
          <p className="text-lg text-muted-foreground">What drives my passion for coffee and hospitality</p>
        </div>

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((interest, index) => (
            <Card key={index} className="border-border hover:shadow-lg transition-shadow group">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 p-3 bg-primary/10 rounded-full w-fit group-hover:bg-primary/20 transition-colors">
                  <interest.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-semibold text-card-foreground mb-2">{interest.title}</h3>
                <p className="text-sm text-muted-foreground">{interest.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
