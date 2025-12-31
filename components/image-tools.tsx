"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Upload, Download } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function ImageTools() {
  const [image, setImage] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>("")
  const { toast } = useToast()

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      toast({
        title: "Image uploaded",
        description: "Ready for processing",
      })
    }
  }

  const handleProcess = (type: string) => {
    if (!image) {
      toast({
        title: "No image selected",
        description: "Please upload an image first",
        variant: "destructive",
      })
      return
    }
    toast({
      title: "Processing...",
      description: `Applying ${type}`,
    })
  }

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Image Processing</h2>
        <p className="text-muted-foreground">Resize, compress, and enhance your images</p>
      </div>

      <Card className="max-w-4xl mx-auto bg-secondary p-8">
        <Tabs defaultValue="resize" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 gap-2 h-auto bg-secondary/50 p-1">
            <TabsTrigger value="resize">Resize</TabsTrigger>
            <TabsTrigger value="compress">Compress</TabsTrigger>
            <TabsTrigger value="bg-remove">BG Remover</TabsTrigger>
            <TabsTrigger value="upscale">Upscale</TabsTrigger>
          </TabsList>

          <TabsContent value="resize" className="mt-6">
            <ImageProcessor
              title="Resize Image"
              description="Upload an image and adjust its dimensions"
              onImageUpload={handleImageUpload}
              onProcess={() => handleProcess("resize")}
              image={image}
              imagePreview={imagePreview}
              showDimensions
            />
          </TabsContent>

          <TabsContent value="compress" className="mt-6">
            <ImageProcessor
              title="Compress Image"
              description="Reduce image file size while maintaining quality"
              onImageUpload={handleImageUpload}
              onProcess={() => handleProcess("compression")}
              image={image}
              imagePreview={imagePreview}
              showQuality
            />
          </TabsContent>

          <TabsContent value="bg-remove" className="mt-6">
            <ImageProcessor
              title="Remove Background"
              description="Automatically remove the background from your image"
              onImageUpload={handleImageUpload}
              onProcess={() => handleProcess("background removal")}
              image={image}
              imagePreview={imagePreview}
            />
          </TabsContent>

          <TabsContent value="upscale" className="mt-6">
            <ImageProcessor
              title="Upscale Image"
              description="Enhance and upscale your image using AI"
              onImageUpload={handleImageUpload}
              onProcess={() => handleProcess("upscaling")}
              image={image}
              imagePreview={imagePreview}
              showScale
            />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}

function ImageProcessor({
  title,
  description,
  onImageUpload,
  onProcess,
  image,
  imagePreview,
  showDimensions = false,
  showQuality = false,
  showScale = false,
}: {
  title: string
  description: string
  onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onProcess: () => void
  image: File | null
  imagePreview: string
  showDimensions?: boolean
  showQuality?: boolean
  showScale?: boolean
}) {
  return (
    <div className="space-y-6 text-secondary-foreground">
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-secondary-foreground/70">{description}</p>
      </div>

      <div className="border-2 border-dashed border-secondary-foreground/20 rounded-lg p-12 text-center hover:border-secondary-foreground/40 transition-colors">
        <input type="file" id="image-upload" className="hidden" accept="image/*" onChange={onImageUpload} />
        <label htmlFor="image-upload" className="cursor-pointer">
          {imagePreview ? (
            <img src={imagePreview || "/placeholder.svg"} alt="Preview" className="max-h-64 mx-auto rounded-lg" />
          ) : (
            <>
              <Upload className="h-12 w-12 mx-auto mb-4 text-secondary-foreground/50" />
              <p className="text-lg font-medium mb-2">Drop image here or click to upload</p>
              <p className="text-sm text-secondary-foreground/70">Supported formats: JPG, PNG, GIF, WebP</p>
            </>
          )}
        </label>
      </div>

      {showDimensions && (
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="width">Width (px)</Label>
            <Input id="width" type="number" placeholder="800" className="bg-secondary-foreground/5" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="height">Height (px)</Label>
            <Input id="height" type="number" placeholder="600" className="bg-secondary-foreground/5" />
          </div>
        </div>
      )}

      {showQuality && (
        <div className="space-y-2">
          <Label htmlFor="quality">Quality (%)</Label>
          <Input id="quality" type="range" min="1" max="100" defaultValue="80" className="bg-secondary-foreground/5" />
        </div>
      )}

      {showScale && (
        <div className="space-y-2">
          <Label htmlFor="scale">Scale Factor</Label>
          <select
            id="scale"
            className="w-full p-2 rounded-md bg-secondary-foreground/5 border border-secondary-foreground/20"
          >
            <option value="2">2x</option>
            <option value="4">4x</option>
            <option value="8">8x</option>
          </select>
        </div>
      )}

      <div className="flex gap-3">
        <Button onClick={onProcess} className="flex-1 bg-primary hover:bg-primary/90" disabled={!image}>
          <Download className="h-4 w-4 mr-2" />
          Process & Download
        </Button>
      </div>
    </div>
  )
}
