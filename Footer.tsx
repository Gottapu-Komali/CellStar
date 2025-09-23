import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Twitter, Linkedin, Facebook } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import SecureLink from "@/components/SecureLink";

const Footer = () => {
  return (
    <footer id="contact" className="bg-gradient-to-b from-background to-[hsl(var(--muted))] border-t border-border">
      <div className="container mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-background rounded-full"></div>
              </div>
              <span className="text-2xl font-bold text-foreground">CellStart</span>
            </div>
            <p className="text-muted-foreground text-lg mb-6 max-w-md">
              Revolutionary cellular health solutions backed by 15+ years of scientific research. 
              Enhancing your quality of life through the power of cellular regeneration.
            </p>
            <div className="flex space-x-4">
              <SecureLink href="https://twitter.com/cellstart" external>
                <Button variant="ghost" size="icon" className="hover:bg-[hsl(var(--primary))]/10">
                  <Twitter size={20} className="text-[hsl(var(--primary))]" />
                </Button>
              </SecureLink>
              <SecureLink href="https://linkedin.com/company/cellstart" external>
                <Button variant="ghost" size="icon" className="hover:bg-[hsl(var(--primary))]/10">
                  <Linkedin size={20} className="text-[hsl(var(--primary))]" />
                </Button>
              </SecureLink>
              <SecureLink href="https://facebook.com/cellstart" external>
                <Button variant="ghost" size="icon" className="hover:bg-[hsl(var(--primary))]/10">
                  <Facebook size={20} className="text-[hsl(var(--primary))]" />
                </Button>
              </SecureLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <SecureLink href="#home" className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                  About Us
                </SecureLink>
              </li>
              <li>
                <SecureLink href="#science" className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                  Our Science
                </SecureLink>
              </li>
              <li>
                <SecureLink href="#research" className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                  Research
                </SecureLink>
              </li>
              <li>
                <SecureLink href="#" disabled className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                  Careers
                </SecureLink>
              </li>
              <li>
                <SecureLink href="#" disabled className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                  Press
                </SecureLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[hsl(var(--primary))]" />
                <span className="text-muted-foreground">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[hsl(var(--primary))]" />
                <span className="text-muted-foreground">info@cellstart.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[hsl(var(--primary))] mt-1" />
                <span className="text-muted-foreground">
                  123 Innovation Drive<br />
                  Fort Lauderdale, FL 33301<br />
                  United States
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-[hsl(var(--primary))]/5 via-[hsl(var(--muted))] to-[hsl(var(--accent))]/5 rounded-2xl p-8 mb-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Stay Updated on Cellular Health
            </h3>
            <p className="text-muted-foreground mb-6">
              Get the latest research findings, product updates, and health insights delivered to your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-muted-foreground text-sm">
              © 2025 CellStart. All rights reserved. A Dislapharm Company.
            </div>
            <div className="flex gap-6 text-sm">
              <SecureLink href="#" disabled className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                Privacy Policy
              </SecureLink>
              <SecureLink href="#" disabled className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                Terms of Service
              </SecureLink>
              <SecureLink href="#" disabled className="text-muted-foreground hover:text-[hsl(var(--primary))] transition-colors">
                Cookie Policy
              </SecureLink>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
