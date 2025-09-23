import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Atom, Dna, TestTube, Sparkles } from "lucide-react";
import scienceBackground from "@/assets/cellular-science-bg.jpg";

const ScienceSection = () => {
  const features = [
    {
      icon: <Dna className="w-8 h-8 text-[hsl(var(--primary))]" />,
      title: "Cellular Regeneration",
      description: "Our proprietary technology stimulates your body's natural cellular repair mechanisms, promoting faster healing and enhanced vitality."
    },
    {
      icon: <Atom className="w-8 h-8 text-[hsl(var(--accent))]" />,
      title: "Molecular Precision",
      description: "Precisely targeted molecular interventions that work at the cellular level to optimize your biological functions."
    },
    {
      icon: <TestTube className="w-8 h-8 text-[hsl(var(--primary))]" />,
      title: "Laboratory Tested",
      description: "Rigorously tested in our state-of-the-art laboratories with peer-reviewed research backing every formulation."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-[hsl(var(--accent))]" />,
      title: "Advanced Delivery",
      description: "Revolutionary delivery systems ensure maximum bioavailability and optimal cellular uptake for superior results."
    }
  ];

  return (
    <section id="science" className="py-20 relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
        style={{ backgroundImage: `url(${scienceBackground})` }}
      ></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-[hsl(var(--primary))]/10 rounded-full px-4 py-2 mb-4">
            <TestTube size={16} className="text-[hsl(var(--primary))]" />
            <span className="text-[hsl(var(--primary))] text-sm font-medium">Science & Innovation</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            The Science Behind
            <span className="block text-[hsl(var(--primary))]">Cellular Excellence</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our breakthrough research in cellular biology and regenerative medicine has led to 
            revolutionary treatments that harness your body's natural healing power.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="p-8 border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-medical)] transition-all duration-300 hover:scale-105 bg-gradient-to-br from-background to-[hsl(var(--muted))]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-[hsl(var(--primary))]/10 to-[hsl(var(--accent))]/10 rounded-xl">
                  {feature.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Research Highlight */}
        <div className="bg-gradient-to-r from-[hsl(var(--primary))]/5 via-[hsl(var(--muted))] to-[hsl(var(--accent))]/5 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            15+ Years of Breakthrough Research
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Our dedicated team of scientists and researchers work tirelessly to push the boundaries 
            of cellular medicine, ensuring every product meets the highest standards of efficacy and safety.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="medical" size="lg">
              View Research Papers
            </Button>
            <Button variant="cellular-outline" size="lg">
              Meet Our Scientists
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScienceSection;
