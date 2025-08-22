"use client"
import { Button } from "@/components/ui/button"
import { Coffee, MapPin, Phone, Mail } from "lucide-react"
import Image from "next/image";

export function HeroSection() {

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = "/resume/resume.pdf";
    link.download = "HtunTayZa.pdf";
    link.click();
  }
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
      <div className="absolute inset-0 bg-[url('/placeholder-9217x.png')] bg-cover bg-center opacity-20"></div>
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <Image
            src="/image/profile.jpg"
            alt="Htun Tay Za"
            className="w-48 h-48 rounded-full mx-auto mb-6 border-4 border-primary shadow-lg object-cover"
          />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">HTUN TAY ZA</h1>

        <div className="flex items-center justify-center gap-2 mb-6">
          <Coffee className="w-6 h-6 text-primary" />
          <h2 className="text-2xl md:text-3xl font-semibold text-primary">Professional Barista</h2>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Fast working and friendly barista with over 1 year of experience. Skilled in customer service, latte art, food
          pairing, and inventory management.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 text-sm">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary" />
            <span>+66 3771 3220</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            <span>htuntayzawave30@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Bangkok, Thailand</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            onClick={handleDownload}
          >
            Download Resume
          </Button>
        </div>
      </div>
    </section>
  )
}
