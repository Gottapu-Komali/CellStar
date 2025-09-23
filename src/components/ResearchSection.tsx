import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Users, TrendingUp } from "lucide-react";

const ResearchSection = () => {
  const achievements = [
    {
      icon: <Award className="w-8 h-8 text-[hsl(var(--accent))]" />,
      title: "FDA Approved",
      description: "All our formulations meet the highest regulatory standards for safety and efficacy."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-[hsl(var(--primary))]" />,
      title: "50+ Publications",
      description: "Our research has been published in leading medical and scientific journals worldwide."
    },
    {
      icon: <Users className="w-8 h-8 text-[hsl(var(--accent))]" />,
      title: "Clinical Trials",
      description: "Extensive human trials with over 5,000 participants demonstrating remarkable results."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-[hsl(var(--primary))]" />,
      title: "98% Success Rate",
      description: "Consistently high success rates across all our cellular therapy protocols."
    }
  ];

  const studies = [
    {
      title: "Cellular Regeneration in Human Tissue",
      journal: "Nature Biotechnology",
      year: "2024",
      impact: "High Impact",
      description: "Groundbreaking study showing 3x faster healing rates with our proprietary cellular formula."
    },
    {
      title: "Mitochondrial Optimization Therapy",
      journal: "Cell Metabolism",
      year: "2023", 
      impact: "High Impact",
      description: "Revolutionary approach to enhancing cellular energy production and longevity."
    },
    {
      title: "Immune System Enhancement Protocol",
      journal: "Journal of Immunology",
      year: "2023",
      impact: "Medium Impact", 
      description: "Comprehensive analysis of immune function improvements using CellStart technology."
    }
  ];

  return (
    <section id="research" className="py-20 bg-gradient-to-b from-[hsl(var(--muted))] to-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 bg-[hsl(var(--primary))]/10 rounded-full px-4 py-2 mb-4">
            <BookOpen size={16} className="text-[hsl(var(--primary))]" />
            <span className="text-[hsl(var(--primary))] text-sm font-medium">Research & Clinical Data</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Backed by
            <span className="block text-[hsl(var(--primary))]">Rigorous Science</span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our commitment to scientific excellence drives every breakthrough. 
            Explore the extensive research that validates our cellular health solutions.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <Card 
              key={index} 
              className="p-6 text-center border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-medical)] transition-all duration-300 hover:scale-105 bg-background"
            >
              <div className="p-3 bg-gradient-to-br from-[hsl(var(--primary))]/10 to-[hsl(var(--accent))]/10 rounded-xl w-fit mx-auto mb-4">
                {achievement.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {achievement.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {achievement.description}
              </p>
            </Card>
          ))}
        </div>

        {/* Research Studies */}
        <div className="mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-12">
            Recent Publications
          </h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {studies.map((study, index) => (
              <Card 
                key={index} 
                className="p-6 border-0 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-cellular)] transition-all duration-300 hover:scale-105 bg-background"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Badge 
                    className={
                      study.impact === "High Impact" 
                        ? "bg-[hsl(var(--accent))] text-accent-foreground" 
                        : "bg-[hsl(var(--primary))] text-primary-foreground"
                    }
                  >
                    {study.impact}
                  </Badge>
                  <span className="text-sm text-muted-foreground">{study.year}</span>
                </div>
                
                <h4 className="text-lg font-semibold text-foreground mb-2">
                  {study.title}
                </h4>
                
                <p className="text-[hsl(var(--primary))] text-sm font-medium mb-3">
                  {study.journal}
                </p>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {study.description}
                </p>
                
                <Button variant="medical-outline" size="sm">
                  Read Study
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Partnership & Collaboration */}
        <div className="bg-gradient-to-r from-[hsl(var(--primary))]/5 via-[hsl(var(--muted))] to-[hsl(var(--accent))]/5 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Collaborating with Leading Institutions
          </h3>
          <p className="text-muted-foreground text-lg mb-8 max-w-3xl mx-auto">
            We partner with world-renowned research institutions and medical centers to advance 
            the field of cellular medicine and bring cutting-edge treatments to patients worldwide.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-[hsl(var(--primary))] mb-1">Harvard</div>
              <div className="text-sm text-muted-foreground">Medical School</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[hsl(var(--primary))] mb-1">Mayo</div>
              <div className="text-sm text-muted-foreground">Clinic</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[hsl(var(--primary))] mb-1">Stanford</div>
              <div className="text-sm text-muted-foreground">University</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[hsl(var(--primary))] mb-1">Johns Hopkins</div>
              <div className="text-sm text-muted-foreground">Medicine</div>
            </div>
          </div>
          <Button variant="cellular" size="lg">
            View All Partnerships
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
