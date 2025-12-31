"use client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Link2,
  FileText,
  Grid3x3,
  User,
  MessageSquare,
  Grid,
  Mail,
  Phone,
  Download,
  Copy,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import QRCodeStyling from "qr-code-styling";
import { Share2 } from "lucide-react";

const socialMediaLogos: Record<string, string> = {
  facebook:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%231877F2'%3E%3Cpath d='M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z'/%3E%3C/svg%3E",
  instagram:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3ClinearGradient id='ig' x1='0%25' y1='100%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' style='stop-color:%23f09433'/%3E%3Cstop offset='25%25' style='stop-color:%23e6683c'/%3E%3Cstop offset='50%25' style='stop-color:%23dc2743'/%3E%3Cstop offset='75%25' style='stop-color:%23cc2366'/%3E%3Cstop offset='100%25' style='stop-color:%23bc1888'/%3E%3C/linearGradient%3E%3Cpath fill='url(%23ig)' d='M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.689-.07-4.948 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98C.014 8.333 0 8.741 0 12s.015 3.667.073 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24s3.667-.015 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z'/%3E%3C/svg%3E",
  twitter:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23000000' d='M18.244 2H21.78l-7.722 8.822L23 22h-6.85l-5.37-6.51L5.21 22H1.67l8.26-9.435L1 2h7.02l4.86 5.89L18.244 2Zm-1.2 18h1.96L7.13 4h-2.1l11.014 16Z'/%3E%3C/svg%3E",
  linkedin:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%230A66C2'%3E%3Cpath d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z'/%3E%3C/svg%3E",
  youtube:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23FF0000'%3E%3Cpath d='M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-4.64C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'/%3E%3C/svg%3E",
  whatsapp:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%2325D366'%3E%3Cpath d='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z'/%3E%3C/svg%3E",
};

const qrTemplates = [
  {
    id: "gold-black",
    name: "Gold & Black",
    dotsType: "rounded" as const,
    color: "#000000",
    bgColor: "#FFD700",
    cornersType: "extra-rounded" as const,
    socialMedia: null,
  },
  {
    id: "classic",
    name: "Classic",
    dotsType: "rounded" as const,
    color: "#000000",
    bgColor: "#ffffff",
    cornersType: "extra-rounded" as const,
    socialMedia: null,
  },
  {
    id: "purple-gradient",
    name: "Purple",
    dotsType: "dots" as const,
    color: "#6B21A8",
    bgColor: "#F3E8FF",
    cornersType: "extra-rounded" as const,
    socialMedia: null,
  },
  {
    id: "teal-gradient",
    name: "Teal",
    dotsType: "rounded" as const,
    color: "#0D9488",
    bgColor: "#CCFBF1",
    cornersType: "extra-rounded" as const,
    socialMedia: null,
  },
  {
    id: "facebook",
    name: "Facebook",
    dotsType: "rounded" as const,
    color: "#1877F2",
    bgColor: "#E7F3FF",
    cornersType: "extra-rounded" as const,
    socialMedia: "facebook",
  },
  {
    id: "instagram",
    name: "Instagram",
    dotsType: "dots" as const,
    color: "#E4405F",
    bgColor: "#FFEEF3",
    cornersType: "extra-rounded" as const,
    socialMedia: "instagram",
  },
  {
    id: "twitter",
    name: "Twitter",
    dotsType: "rounded" as const,
    color: "#1DA1F2",
    bgColor: "#E8F5FD",
    cornersType: "extra-rounded" as const,
    socialMedia: "twitter",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    dotsType: "square" as const,
    color: "#0077B5",
    bgColor: "#E7F4F9",
    cornersType: "extra-rounded" as const,
    socialMedia: "linkedin",
  },
  {
    id: "youtube",
    name: "YouTube",
    dotsType: "rounded" as const,
    color: "#FF0000",
    bgColor: "#FFE7E7",
    cornersType: "extra-rounded" as const,
    socialMedia: "youtube",
  },
  {
    id: "tiktok",
    name: "TikTok",
    dotsType: "dots" as const,
    color: "#000000",
    bgColor: "#FFF0F5",
    cornersType: "extra-rounded" as const,
    socialMedia: "tiktok",
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    dotsType: "rounded" as const,
    color: "#25D366",
    bgColor: "#E8F8EC",
    cornersType: "extra-rounded" as const,
    socialMedia: "whatsapp",
  },
];

const isValidUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    return ["http:", "https:"].includes(parsed.protocol);
  } catch {
    return false;
  }
};

const QR_SIZES = {
  small: 512,
  medium: 1024,
  large: 2048,
};

export function QrTools() {
  const [activeTab, setActiveTab] = useState("url");
  const [tabData, setTabData] = useState({
    url: "https://example.com",
    text: "",
    contact: {
      name: "",
      phone: "",
      email: "",
      company: "",
    },
    email: {
      to: "",
      subject: "",
      body: "",
    },
  });
  const [downloadSize, setDownloadSize] =
    useState<keyof typeof QR_SIZES>("small");

  const [selectedTemplate, setSelectedTemplate] = useState(qrTemplates[0]);
  const [trackScans, setTrackScans] = useState(false);
  const [removeWatermark, setRemoveWatermark] = useState(false);
  const [urlError, setUrlError] = useState<string | null>(null);

  const qrRef = useRef<HTMLDivElement>(null);
  const qrCodeRef = useRef<QRCodeStyling | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const container = qrRef.current;
    if (!container) return;

    const QR_SIZE = 200; // FIXED QR size
    const QR_MARGIN = 0; // FIXED margin inside canvas

    if (!qrCodeRef.current) {
      qrCodeRef.current = new QRCodeStyling({
        width: QR_SIZE,
        height: QR_SIZE,
        data: "https://example.com",
        margin: QR_MARGIN,

        // image: "/QR/watermark.jpg", // 👈 watermark
        // imageOptions: {
        //   crossOrigin: "anonymous",
        //   margin: 4,
        //   imageSize: 0.18, // 👈 18% of QR size (safe)
        //   hideBackgroundDots: true, // keeps QR readable
        // },
        qrOptions: {
          errorCorrectionLevel: "H", // VERY IMPORTANT
        },
        dotsOptions: {
          color: "#000000",
          type: "rounded",
        },
        backgroundOptions: {
          color: "#ffffff",
        },
        cornersSquareOptions: {
          type: "extra-rounded",
        },
      });

      qrCodeRef.current.append(container);
    }

    return () => {
      qrCodeRef.current = null;
    };
  }, []);

  useEffect(() => {
    console.log("[v0] Mounting QR Code to DOM");
    if (qrCodeRef.current && qrRef.current && !qrRef.current.hasChildNodes()) {
      qrCodeRef.current.append(qrRef.current);
      console.log("[v0] QR Code mounted");
    }
  }, [qrCodeRef.current]);

  useEffect(() => {
    if (!qrCodeRef.current) return;

    qrCodeRef.current.update({
      qrOptions: {
        errorCorrectionLevel: "H",
      },
      data: getQrValue(),
      dotsOptions: {
        color: selectedTemplate.color,
        type: selectedTemplate.dotsType,
      },
      backgroundOptions: {
        color: selectedTemplate.bgColor,
      },
      cornersSquareOptions: {
        type: selectedTemplate.cornersType,
      },
      ...(selectedTemplate.socialMedia && {
        image: socialMediaLogos[selectedTemplate.socialMedia],
        imageOptions: {
          crossOrigin: "anonymous",
          margin: 4,
          imageSize: 0.4,
        },
      }),
    });
  }, [activeTab, tabData, selectedTemplate]);

  const getQrValue = () => {
    switch (activeTab) {
      case "url":
        return tabData.url || "https://example.com";

      case "text":
        return tabData.text || " ";

      case "contact":
        return `BEGIN:VCARD
        VERSION:3.0
        FN:${tabData.contact.name}
        ORG:${tabData.contact.company}
        TEL:${tabData.contact.phone}
        EMAIL:${tabData.contact.email}
        END:VCARD`;

      case "email":
        return `mailto:${tabData.email.to}?subject=${encodeURIComponent(
          tabData.email.subject
        )}&body=${encodeURIComponent(tabData.email.body)}`;

      default:
        return "https://example.com";
    }
  };

  const updateContact = (field: string, value: string) => {
    setTabData((prev) => ({
      ...prev,
      contact: { ...prev.contact, [field]: value },
    }));
  };

  const updateEmail = (field: string, value: string) => {
    setTabData((prev) => ({
      ...prev,
      email: { ...prev.email, [field]: value },
    }));
  };

  const handleDownload = async () => {
    if (!qrCodeRef.current) return;

    const size = QR_SIZES[downloadSize];

    // Save current display size
    const currentSize = qrCodeRef.current._options.width;

    // Upscale for export
    await qrCodeRef.current.update({
      width: size,
      height: size,
    });

    // Download high-res QR
    await qrCodeRef.current.download({
      name: "qr-code",
      extension: "png",
    });

    // Restore on-screen size
    await qrCodeRef.current.update({
      width: currentSize,
      height: currentSize,
    });
  };

  const handleCopy = async () => {
    if (qrCodeRef.current) {
      const canvas = qrRef.current?.querySelector("canvas");
      if (canvas) {
        canvas.toBlob((blob) => {
          if (blob) {
            navigator.clipboard
              .write([new ClipboardItem({ "image/png": blob })])
              .then(() => {
                toast({
                  title: "Copied to Clipboard",
                  description: "QR code copied successfully",
                });
              });
          }
        });
      }
    }
  };

  const tabs = [
    { id: "url", icon: Link2, label: "URL" },
    // { id: "pdf", icon: FileText, label: "PDF" },
    // { id: "multi-uri", icon: Grid3x3, label: "Multi-Uri" },
    { id: "contact", icon: User, label: "Contact" },
    { id: "text", icon: MessageSquare, label: "Plain Text" },
    // { id: "app", icon: Grid, label: "App" },
    // { id: "sms", icon: MessageSquare, label: "SMS" },
    { id: "email", icon: Mail, label: "Email" },
    // { id: "phone", icon: Phone, label: "Phone" },
  ];

  const handleScrollUp = () => {
    const container = document.getElementById("template-carousel");
    if (container) {
      container.scrollBy({ top: -100, behavior: "smooth" });
    }
  };

  const handleScrollDown = () => {
    const container = document.getElementById("template-carousel");
    if (container) {
      container.scrollBy({ top: 100, behavior: "smooth" });
    }
  };

  const handleShare = async () => {
    try {
      const canvas = qrRef.current?.querySelector("canvas");
      if (!canvas) return;

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve)
      );

      if (!blob) return;

      const file = new File([blob], "qr-code.png", { type: "image/png" });

      // Native share (mobile & supported browsers)
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: "QR Code",
          text: "Here’s my QR code",
          files: [file],
        });
      } else {
        // Fallback → copy image
        await navigator.clipboard.write([
          new ClipboardItem({ "image/png": blob }),
        ]);

        toast({
          title: "Copied to Clipboard",
          description: "QR code copied. You can now share it.",
        });
      }
    } catch (err) {
      toast({
        title: "Share failed",
        description: "Your browser does not support sharing",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
          The QR Code Generator (TQRCG)
        </h1>
        <p className="text-lg text-gray-600">
          All-in-one tool to create free QR Codes, edit them, and track campaign
          performance.
        </p>
      </div>

      {/* Main dark card */}
      <div className="max-w-7xl mx-auto bg-[#2a2a2a] rounded-3xl p-8 md:p-10 shadow-2xl">
        {/* Icon tabs */}

        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:gap-[50px]">
          {/* Left side - Form */}
          <div className="space-y-6 w-full">
            <div className="flex flex-wrap gap-3 md:gap-6 mb-8 justify-center md:justify-start">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-col items-center gap-2 p-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? "bg-[#3a3a3a] text-[#9AE19D]"
                      : "text-gray-400 hover:text-gray-200 hover:bg-[#333333]"
                  }`}
                >
                  <tab.icon className="w-6 h-6" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
            {activeTab === "url" && (
              <>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Redirect to an existing web URL
                </h2>
                <div className="space-y-2">
                  <Input
                    value={tabData.url}
                    onChange={(e) => {
                      const value = e.target.value;
                      setTabData((prev) => ({ ...prev, url: e.target.value }));
                      if (!value) {
                        setUrlError("URL is required");
                        return;
                      }

                      if (!isValidUrl(value)) {
                        setUrlError(
                          "Please enter a valid URL (https://example.com)"
                        );
                      } else {
                        setUrlError(null);
                      }
                    }}
                    placeholder="https://example.com"
                    className={`bg-white text-gray-900 border-0 h-12 text-base ${
                      urlError ? "ring-2 ring-red-500" : "focus:ring-[#9AE19D]"
                    }`}
                  />
                  {urlError && (
                    <p className="text-sm text-red-400 mt-1">{urlError}</p>
                  )}

                  <p className="text-sm text-gray-400">
                    Try something like https://example.com/
                  </p>
                </div>
              </>
            )}

            {activeTab === "text" && (
              <>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Plain Text QR Code
                </h2>
                <div className="space-y-2">
                  <Textarea
                    value={tabData.text}
                    onChange={(e) =>
                      setTabData((prev) => ({ ...prev, text: e.target.value }))
                    }
                    placeholder="Enter your text here..."
                    className="bg-white text-gray-900 border-0 min-h-[120px]"
                  />
                </div>
              </>
            )}

            {activeTab === "contact" && (
              <>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Contact Information (vCard)
                </h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-white">Full Name</Label>
                    <Input
                      value={tabData.contact.name}
                      onChange={(e) => updateContact("name", e.target.value)}
                      placeholder="John Doe"
                      className="bg-white text-gray-900 border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Company</Label>
                    <Input
                      value={tabData.contact.company}
                      onChange={(e) => updateContact("company", e.target.value)}
                      placeholder="Company Name"
                      className="bg-white text-gray-900 border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Phone</Label>
                    <Input
                      value={tabData.contact.phone}
                      onChange={(e) => updateContact("phone", e.target.value)}
                      placeholder="+1234567890"
                      className="bg-white text-gray-900 border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Email</Label>
                    <Input
                      value={tabData.contact.email}
                      onChange={(e) => updateContact("email", e.target.value)}
                      placeholder="john@example.com"
                      className="bg-white text-gray-900 border-0"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTab === "email" && (
              <>
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Email QR Code
                </h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-white">Recipient Email</Label>
                    <Input
                      value={tabData.email.to}
                      onChange={(e) => updateEmail("to", e.target.value)}
                      placeholder="recipient@example.com"
                      className="bg-white text-gray-900 border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Subject</Label>
                    <Input
                      value={tabData.email.subject}
                      onChange={(e) => updateEmail("subject", e.target.value)}
                      placeholder="Subject"
                      className="bg-white text-gray-900 border-0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-white">Body</Label>
                    <Textarea
                      value={tabData.email.body}
                      onChange={(e) => updateEmail("body", e.target.value)}
                      placeholder="Email body"
                      className="bg-white text-gray-900 border-0 min-h-[120px]"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex flex-wrap gap-6 pt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={trackScans}
                    onChange={(e) => setTrackScans(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-[#9AE19D] transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                </div>
                <span className="text-white text-sm">Track your scans ⚡</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={removeWatermark}
                    onChange={(e) => setRemoveWatermark(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-[#9AE19D] transition-colors"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5"></div>
                </div>
                <span className="text-white text-sm">Remove watermark ⚡</span>
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start w-full">
            {/* QR Preview */}
            <div className="bg-[#3a3a3a] rounded-2xl p-4 sm:p-6 flex flex-col items-center w-full sm:max-w-md">
              {/* Text Section */}
              <div className="text-center mb-4 sm:mb-6">
                <p className="text-xs sm:text-sm text-gray-400 mb-2">
                  To enable tracking,
                </p>
                <a
                  href="#"
                  className="text-[#9AE19D] underline text-xs sm:text-sm"
                >
                  create a Dynamic QR Code
                </a>
              </div>

              {/* QR Container */}
              {/* <div
                ref={qrRef}
                className="mb-4 sm:mb-6 bg-white p-3 sm:p-4 rounded-xl w-full max-w-[220px] sm:max-w-[260px] flex justify-center"
              /> */}
              <div className="mb-4 sm:mb-6 w-full max-w-[260px] aspect-square bg-white rounded-xl flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center">
                  <div
                    ref={qrRef}
                    className="w-[200px] h-[200px] flex items-center justify-center"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                {/* Primary download */}
                <Button
                  onClick={handleDownload}
                  className="bg-gray-500 hover:bg-gray-600 text-white w-full sm:w-auto"
                  size="lg"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <div className="w-full sm:w-44">
                  <select
                    value={downloadSize}
                    onChange={(e) =>
                      setDownloadSize(e.target.value as keyof typeof QR_SIZES)
                    }
                    className="w-full rounded-md bg-[#3a3a3a] border border-gray-600 text-sm px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#9AE19D]"
                  >
                    <option value="small">Small (512 × 512)</option>
                    <option value="medium">Medium (1024 × 1024)</option>
                    <option value="large">Large (2048 × 2048)</option>
                  </select>
                </div>

                {/* Icon actions */}
                <div className="flex gap-2 justify-center">
                  {/* <Button
                    onClick={handleDownload}
                    variant="outline"
                    className="border-gray-500 hover:bg-gray-600 bg-transparent"
                    size="icon"
                    title="Download"
                  >
                    <Download className="w-4 h-4" />
                  </Button> */}

                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    className="border-gray-500 hover:bg-gray-600 bg-transparent"
                    size="icon"
                    title="Copy"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>

                  <Button
                    onClick={handleShare}
                    variant="outline"
                    className="border-gray-500 hover:bg-gray-600 bg-transparent"
                    size="icon"
                    title="Share"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Template Selector */}
            <div className="w-full sm:w-auto flex flex-col items-center gap-2">
              {/* Scroll Up (desktop only) */}
              <button
                onClick={handleScrollUp}
                className="hidden sm:flex bg-[#3a3a3a] hover:bg-[#4a4a4a] p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                <ChevronUp className="w-5 h-5" />
              </button>

              {/* Carousel */}
              <div
                id="template-carousel"
                className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto max-w-full sm:max-h-[400px] px-[15px] sm:px-[15px] custom-scrollbar"
              >
                {qrTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedTemplate.id === template.id
                        ? "border-[#9AE19D] shadow-lg"
                        : "border-gray-600 hover:border-gray-400"
                    }`}
                  >
                    <div
                      className="w-full h-full flex items-center justify-center"
                      style={{ backgroundColor: template.bgColor }}
                    >
                      {/* Demo QR image */}
                      <img
                        src="/QR/qr.png"
                        alt="QR preview"
                        className="w-12 h-12 object-contain"
                      />

                      {template.socialMedia &&
                        socialMediaLogos[template.socialMedia] && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white rounded-half p-0.5 shadow-sm">
                              <img
                                src={socialMediaLogos[template.socialMedia]}
                                alt={template.name}
                                className="w-3 h-3"
                              />
                            </div>
                          </div>
                        )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Scroll Down (desktop only) */}
              <button
                onClick={handleScrollDown}
                className="hidden sm:flex bg-[#3a3a3a] hover:bg-[#4a4a4a] p-2 rounded-lg text-gray-400 hover:text-white transition-colors"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 bg-white rounded-2xl p-6 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="text-4xl font-bold">
            <span className="text-blue-500">G</span>
            <span className="text-red-500">o</span>
            <span className="text-yellow-500">o</span>
            <span className="text-blue-500">g</span>
            <span className="text-green-500">l</span>
            <span className="text-red-500">e</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">4.8</span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>
          </div>
          <p className="text-gray-600">Trusted by 4M+ users</p>
        </div>
        <div className="flex items-center gap-4">
          <Button className="bg-[#7cb342] hover:bg-[#6a9c38] text-white px-8">
            Sign up free
          </Button>
          <p className="text-gray-500 text-sm">🚫 No credit card required</p>
        </div>
      </div>
    </div>
  );
}
