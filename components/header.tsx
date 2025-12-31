"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, FileText, ImageIcon, QrCode } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <QrCode className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="hidden sm:inline">Multi Tool Generator</span>
            <span className="sm:hidden">MTG</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/#qr-codes"
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
            >
              <QrCode className="h-4 w-4" />
              QR Codes
            </Link>
            <Link
              href="/#documents"
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              Documents
            </Link>
            <Link
              href="/#images"
              className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
            >
              <ImageIcon className="h-4 w-4" />
              Images
            </Link>

            <Link
              href="/contact"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-4">
            <Link
              href="/#documents"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
            >
              Documents
            </Link>
            <Link
              href="/#images"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
            >
              Images
            </Link>
            <Link
              href="/#qr-codes"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
            >
              QR Codes
            </Link>
            <Link
              href="/contact"
              className="block py-2 text-sm font-medium hover:text-primary transition-colors"
            >
              Contact
            </Link>
            <div className="flex flex-col gap-2 pt-4">
              <Button variant="outline" size="sm">
                Sign In
              </Button>
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
