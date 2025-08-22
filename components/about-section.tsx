import { Card, CardContent } from "@/components/ui/card"
import { Coffee, Users, Award, Clock } from "lucide-react"
import Image from "next/image"

export function AboutSection() {
  const highlights = [
    {
      icon: Coffee,
      title: "Latte Art Specialist",
      description: "Expert in creating beautiful latte art designs",
    },
    {
      icon: Users,
      title: "Customer Service",
      description: "Friendly and professional customer interactions",
    },
    {
      icon: Award,
      title: "Quality Focus",
      description: "Committed to delivering excellent coffee experiences",
    },
    {
      icon: Clock,
      title: "Fast & Efficient",
      description: "Quick order processing and preparation",
    },
  ]

  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about coffee culture and dedicated to creating exceptional experiences for every customer
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="/image/profile.jpg"
              alt="Barista at work"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>

          <div className="space-y-6">
            <p className="text-lg leading-relaxed">
              I&apos;m a dedicated barista with over a year of hands-on experience in the coffee industry. My journey began
              with a passion for coffee culture and has evolved into expertise in specialty brewing, latte art, and
              exceptional customer service.
            </p>

            <p className="text-lg leading-relaxed">
              Currently pursuing advanced certifications including the SCA Intermediate Certificate, Im committed to
              continuous learning and staying updated with the latest coffee trends and techniques.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mt-8">
              {highlights.map((item, index) => (
                <Card key={index} className="border-border hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <item.icon className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-card-foreground mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
