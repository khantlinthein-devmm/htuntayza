import { Coffee, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Coffee className="w-6 h-6 text-primary" />
            <span className="text-lg font-semibold text-card-foreground">Htun Tay Za</span>
          </div>

          <p className="text-muted-foreground mb-4">Professional Barista | Latte Art Specialist | Coffee Enthusiast</p>

          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>and lots of coffee</span>
          </div>

          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">© 2025 Htun Tay Za. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
