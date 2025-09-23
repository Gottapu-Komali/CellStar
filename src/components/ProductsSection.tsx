import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Zap, Star } from "lucide-react";
import productsImage from "@/assets/products-showcase.jpg";

const ProductsSection = () => {
  const products = [
    {
      name: "CellStart Regenerative",
      category: "Cellular Repair",
      description: "Advanced cellular regeneration formula that promotes natural healing and tissue repair at the molecular level.",
      features: ["99% Pure Active Compounds", "Clinically Tested", "Fast-Acting Formula"],
      rating: 4.9,
      reviews: 1250,
      icon: <Heart className="w-6 h-6 text-[hsl(var(--accent))]" />,
      popular: true
    },
    {
      name: "CellStart Immunity",
      category: "Immune Support",
      description: "Powerful immune system enhancement that strengthens your body's natural defense mechanisms.",
      features: ["Broad-Spectrum Protection", "Natural Ingredients", "Daily Support"],
      rating: 4.8,
      reviews: 890,
      icon: <Shield className="w-6 h-6 text-[hsl(var(--primary))]" />,
      popular: false
    },
    {
      name: "CellStart Energy",
      category: "Cellular Energy",
      description: "Mitochondrial optimization formula that enhances cellular energy production for sustained vitality.",
      features: ["Sustained Energy Release", "Mental Clarity", "Physical Performance"],
      rating: 4.7,
      reviews: 675,
      icon: <Zap className="w-6 h-6 text-[hsl(var(--accent))]" />,
      popular: false
    }
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-b from-background to-[hsl(var(--muted))]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-[hsl(var(--accent))]/10 rounded-full px-4 py-2 mb-4">
            <Heart size={16} className="text-[hsl(var(--accent))]" />
            <span className="text-[hsl(var(--accent))] text-sm font-medium">Our Products</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Revolutionary Solutions for
            <span className="block text-[hsl(var(--accent))]">Optimal Health</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our scientifically-formulated products designed to enhance your cellular health 
            and unlock your body's full potential.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Product Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <img 
                src={productsImage} 
                alt="CellStart Products" 
                className="w-full h-96 object-cover rounded-2xl shadow-[var(--shadow-card)]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--primary))]/20 to-transparent rounded-2xl"></div>
            </div>
          </div>

          {/* Product Cards */}
          <div className="order-1 lg:order-2 space-y-6">
            {products.map((product, index) => (
              <Card 
                key={index} 
                className="p-6 border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-medical)] transition-all duration-300 hover:scale-102 bg-background"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-[hsl(var(--primary))]/10 to-[hsl(var(--accent))]/10 rounded-xl">
                    {product.icon}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-semibold text-foreground">
                        {product.name}
                      </h3>
                      {product.popular && (
                        <Badge className="bg-[hsl(var(--accent))] text-accent-foreground">
                          Most Popular
                        </Badge>
                      )}
                    </div>
                    
                    <p className="text-[hsl(var(--primary))] text-sm font-medium mb-3">
                      {product.category}
                    </p>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[hsl(var(--accent))] text-[hsl(var(--accent))]" />
                        <span className="text-sm font-medium text-foreground">{product.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({product.reviews} reviews)
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    
                    <Button variant="medical-outline" size="sm">
                      Learn More
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-[hsl(var(--primary))]/5 via-[hsl(var(--muted))] to-[hsl(var(--accent))]/5 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Ready to Transform Your Health?
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have experienced the power of CellStart's 
            revolutionary cellular health solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="cellular" size="lg">
              Shop All Products
            </Button>
            <Button variant="medical-outline" size="lg">
              Consult with Expert
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
