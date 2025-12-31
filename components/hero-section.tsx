import { FileText, ImageIcon, QrCode } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-balance">All-in-One Tool for Your Digital Needs</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Convert documents, process images, and generate QR codes - all in one powerful platform
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-8">
            <div className="flex flex-col items-center gap-2 p-6 rounded-lg bg-card border hover:shadow-lg transition-shadow">
              <FileText className="h-8 w-8 text-primary" />
              <span className="font-medium">Document Tools</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 rounded-lg bg-card border hover:shadow-lg transition-shadow">
              <ImageIcon className="h-8 w-8 text-primary" />
              <span className="font-medium">Image Processing</span>
            </div>
            <div className="flex flex-col items-center gap-2 p-6 rounded-lg bg-card border hover:shadow-lg transition-shadow">
              <QrCode className="h-8 w-8 text-primary" />
              <span className="font-medium">QR Generator</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
