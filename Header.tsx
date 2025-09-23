import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import SecureLink from "@/components/SecureLink";
import { useToast } from "@/hooks/use-toast";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { toast } = useToast();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleGetStarted = () => {
    toast({
      title: "Get Started",
      description: "Contact us at info@cellstart.com to begin your cellular health journey.",
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--accent))] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-background rounded-full"></div>
            </div>
            <span className="text-xl font-bold text-foreground">CellStart</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <SecureLink href="#home" className="text-foreground hover:text-[hsl(var(--primary))] transition-colors">
              Home
            </SecureLink>
            <SecureLink href="#science" className="text-foreground hover:text-[hsl(var(--primary))] transition-colors">
              Science
            </SecureLink>
            <SecureLink href="#products" className="text-foreground hover:text-[hsl(var(--primary))] transition-colors">
              Products
            </SecureLink>
            <SecureLink href="#research" className="text-foreground hover:text-[hsl(var(--primary))] transition-colors">
              Research
            </SecureLink>
            <SecureLink href="#contact" className="text-foreground hover:text-[hsl(var(--primary))] transition-colors">
              Contact
            </SecureLink>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="medical" size="sm" onClick={handleGetStarted}>
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-foreground hover:text-[hsl(var(--primary))] transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border mt-4">
            <nav className="flex flex-col space-y-4">
              <SecureLink 
                href="#home" 
                className="text-foreground hover:text-[hsl(var(--primary))] transition-colors"
                onClick={toggleMenu}
              >
                Home
              </SecureLink>
              <SecureLink 
                href="#science" 
                className="text-foreground hover:text-[hsl(var(--primary))] transition-colors"
                onClick={toggleMenu}
              >
                Science
              </SecureLink>
              <SecureLink 
                href="#products" 
                className="text-foreground hover:text-[hsl(var(--primary))] transition-colors"
                onClick={toggleMenu}
              >
                Products
              </SecureLink>
              <SecureLink 
                href="#research" 
                className="text-foreground hover:text-[hsl(var(--primary))] transition-colors"
                onClick={toggleMenu}
              >
                Research
              </SecureLink>
              <SecureLink 
                href="#contact" 
                className="text-foreground hover:text-[hsl(var(--primary))] transition-colors"
                onClick={toggleMenu}
              >
                Contact
              </SecureLink>
              <Button variant="medical" size="sm" className="self-start" onClick={handleGetStarted}>
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
