"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Upload, FileText, Download } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export function DocumentTools() {
  const [files, setFiles] = useState<File[]>([])
  const { toast } = useToast()

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || [])
    setFiles(selectedFiles)
    toast({
      title: "Files uploaded",
      description: `${selectedFiles.length} file(s) ready for conversion`,
    })
  }

  const handleConvert = (type: string) => {
    if (files.length === 0) {
      toast({
        title: "No files selected",
        description: "Please upload files first",
        variant: "destructive",
      })
      return
    }
    toast({
      title: "Converting...",
      description: `Converting to ${type}`,
    })
  }

  return (
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Document Converter</h2>
        <p className="text-muted-foreground">Convert your documents to any format with ease</p>
      </div>

      <Card className="max-w-4xl mx-auto bg-secondary p-8">
        <Tabs defaultValue="word-pdf" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-2 h-auto bg-secondary/50 p-1">
            <TabsTrigger value="word-pdf" className="text-xs md:text-sm">
              Word → PDF
            </TabsTrigger>
            <TabsTrigger value="pdf-word" className="text-xs md:text-sm">
              PDF → Word
            </TabsTrigger>
            <TabsTrigger value="excel-pdf" className="text-xs md:text-sm">
              Excel → PDF
            </TabsTrigger>
            <TabsTrigger value="pdf-editor" className="text-xs md:text-sm">
              PDF Editor
            </TabsTrigger>
            <TabsTrigger value="img-pdf" className="text-xs md:text-sm">
              Image → PDF
            </TabsTrigger>
            <TabsTrigger value="pdf-split" className="text-xs md:text-sm">
              PDF Split
            </TabsTrigger>
            <TabsTrigger value="pdf-merge" className="text-xs md:text-sm">
              PDF Merge
            </TabsTrigger>
            <TabsTrigger value="pdf-resize" className="text-xs md:text-sm">
              PDF Resize
            </TabsTrigger>
          </TabsList>

          <TabsContent value="word-pdf" className="mt-6">
            <DocumentConverter
              title="Convert Word to PDF"
              description="Upload your Word documents and convert them to PDF format"
              acceptedFormats=".doc,.docx"
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("PDF")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="pdf-word" className="mt-6">
            <DocumentConverter
              title="Convert PDF to Word"
              description="Upload your PDF files and convert them to Word format"
              acceptedFormats=".pdf"
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("Word")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="excel-pdf" className="mt-6">
            <DocumentConverter
              title="Convert Excel to PDF"
              description="Upload your Excel spreadsheets and convert them to PDF format"
              acceptedFormats=".xls,.xlsx"
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("PDF")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="pdf-editor" className="mt-6">
            <DocumentConverter
              title="Edit PDF"
              description="Upload PDF files to edit, annotate, and modify"
              acceptedFormats=".pdf"
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("Edited PDF")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="img-pdf" className="mt-6">
            <DocumentConverter
              title="Convert Images to PDF"
              description="Upload multiple images and combine them into a single PDF"
              acceptedFormats=".jpg,.jpeg,.png,.gif,.webp"
              multiple
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("PDF")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="pdf-split" className="mt-6">
            <DocumentConverter
              title="Split PDF"
              description="Upload a PDF file and split it into multiple pages"
              acceptedFormats=".pdf"
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("Split PDFs")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="pdf-merge" className="mt-6">
            <DocumentConverter
              title="Merge PDFs"
              description="Upload multiple PDF files and combine them into one"
              acceptedFormats=".pdf"
              multiple
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("Merged PDF")}
              files={files}
            />
          </TabsContent>

          <TabsContent value="pdf-resize" className="mt-6">
            <DocumentConverter
              title="Resize PDF"
              description="Upload a PDF file and adjust its size"
              acceptedFormats=".pdf"
              onFileUpload={handleFileUpload}
              onConvert={() => handleConvert("Resized PDF")}
              files={files}
            />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}

function DocumentConverter({
  title,
  description,
  acceptedFormats,
  multiple = false,
  onFileUpload,
  onConvert,
  files,
}: {
  title: string
  description: string
  acceptedFormats: string
  multiple?: boolean
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
  onConvert: () => void
  files: File[]
}) {
  return (
    <div className="space-y-6 text-secondary-foreground">
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-secondary-foreground/70">{description}</p>
      </div>

      <div className="border-2 border-dashed border-secondary-foreground/20 rounded-lg p-12 text-center hover:border-secondary-foreground/40 transition-colors">
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept={acceptedFormats}
          multiple={multiple}
          onChange={onFileUpload}
        />
        <label htmlFor="file-upload" className="cursor-pointer">
          <Upload className="h-12 w-12 mx-auto mb-4 text-secondary-foreground/50" />
          <p className="text-lg font-medium mb-2">
            {multiple ? "Drop files here or click to upload" : "Drop file here or click to upload"}
          </p>
          <p className="text-sm text-secondary-foreground/70">Supported formats: {acceptedFormats}</p>
        </label>
      </div>

      {files.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium">Selected Files:</h4>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center gap-2 p-2 rounded bg-secondary-foreground/5">
                <FileText className="h-4 w-4" />
                <span className="text-sm">{file.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button onClick={onConvert} className="flex-1 bg-primary hover:bg-primary/90" disabled={files.length === 0}>
          <Download className="h-4 w-4 mr-2" />
          Convert & Download
        </Button>
      </div>
    </div>
  )
}
