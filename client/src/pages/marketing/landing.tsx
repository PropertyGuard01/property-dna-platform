import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Shield, Users, FileText, CheckCircle, ArrowRight, Star, Eye, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Unique Property DNA Code",
    description: "Generate a permanent, unique identifier for your property - like a BBM pin that travels with your erf forever. One property, one code, one complete history.",
    highlight: "Digital identity for life"
  },
  {
    icon: Shield,
    title: "AI Compliance Engine",
    description: "Automatically scan policies against SANS codes and NHBRC specs. Get alerts for missing COCs, overdue maintenance, and coverage gaps before claims.",
    highlight: "Stop losing money to technicalities"
  },
  {
    icon: FileText,
    title: "Complete Property Archive",
    description: "Store title deeds, bonds, architect plans, approved plans, warranties, roof certificates, and property descriptions with tamper-proof verification.",
    highlight: "Unbreakable ownership trail"
  },
  {
    icon: Users,
    title: "Service Provider Ecosystem",
    description: "Verified contractors and suppliers can upload warranties, service requirements, and product info directly to your property's DNA record.",
    highlight: "Professional network integration"
  },
  {
    icon: Eye,
    title: "Transfer & Share Management",
    description: "Transfer ownership or share management access with property managers while maintaining complete audit trails and verification requirements.",
    highlight: "Secure ownership transfers"
  },
  {
    icon: BarChart3,
    title: "Lifetime Property Intelligence",
    description: "AI continuously monitors compliance, tracks maintenance schedules, and generates reports that protect your investment and legal position.",
    highlight: "Smart property management"
  }
];

const userTypes = [
  {
    title: "Home Owners",
    description: "Get your property's DNA code and basic compliance checking. Perfect for single property owners who want protection.",
    icon: Shield,
    color: "bg-green-500",
    pricing: "From R99/month",
    features: ["1 Property DNA Code", "AI Policy Analysis", "Basic COC Tracking"]
  },
  {
    title: "Property Managers",
    description: "Manage multiple properties with advanced features, client portals, and bulk operations for your portfolio.",
    icon: Building2,
    color: "bg-blue-500",
    pricing: "From R299/month",
    features: ["Unlimited Properties", "Client Management", "Advanced Reports", "Multi-user Access"]
  },
  {
    title: "Investors",
    description: "Portfolio management tools, investment analytics, and due diligence features for property investment decisions.",
    icon: BarChart3,
    color: "bg-purple-500",
    pricing: "From R199/month",
    features: ["Multiple Properties", "Investment Analytics", "Due Diligence Tools", "Transfer Management"]
  },
  {
    title: "Developers",
    description: "Register properties for resale with complete documentation packages. Perfect for developers selling multiple units.",
    icon: Zap,
    color: "bg-red-500",
    pricing: "From R499/month",
    features: ["Bulk Property Registration", "Sales Documentation", "Transfer Tools", "Buyer Handover"]
  },
  {
    title: "Service Providers",
    description: "Connect with property owners, upload warranties and service documents directly to property DNA records.",
    icon: Users,
    color: "bg-orange-500",
    pricing: "From R149/month",
    features: ["Client Property Access", "Digital Warranties", "Service Scheduling", "Professional Verification"]
  }
];

const testimonials = [
  {
    name: "Sarah Thompson",
    role: "Portfolio Manager, Cape Town",
    content: "Property DNA prevented a R3.2M claim rejection by alerting us to an expired electrical COC. The AI caught what our team missed.",
    rating: 5,
    savings: "R3.2M saved"
  },
  {
    name: "Johan van der Merwe",
    role: "Property Investor, Johannesburg",
    content: "After the expropriation bill passed, I needed secure off-site documentation. Property DNA gave me peace of mind with complete ownership trails.",
    rating: 5,
    savings: "Legal protection secured"
  },
  {
    name: "Priya Patel",
    role: "Homeowner, Durban",
    content: "When our roof was damaged, Property DNA's compliance check ensured all maintenance was up to date. Full claim paid out in 2 weeks.",
    rating: 5,
    savings: "R450K claim approved"
  }
];

export default function LandingPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Building2 className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold text-gray-900">Property DNA</span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-600 hover:text-gray-900">Features</a>
            <a href="#for-whom" className="text-gray-600 hover:text-gray-900">Solutions</a>
            <a href="#testimonials" className="text-gray-600 hover:text-gray-900">Reviews</a>
            <a href="#pricing" className="text-gray-600 hover:text-gray-900">Pricing</a>
          </nav>
          <div className="flex items-center space-x-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge variant="destructive" className="mb-6">
            🚨 70% of Insurance Claims Rejected Due to Missing Documentation
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Every Property Deserves a
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> Digital DNA</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            <strong>Create a unique digital identity that travels with your property forever.</strong> Stop insurance claim rejections, 
            protect against expropriation, and connect with verified service providers - all through your property's unique DNA code.
          </p>
          
          {/* DNA Code Demo */}
          <div className="bg-white rounded-lg border-2 border-blue-200 p-8 mb-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Your Property's Unique DNA Code</h3>
            <div className="bg-gray-50 rounded-lg p-6 font-mono text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">DNA-ERF-7841-CT-2024</div>
              <div className="text-sm text-gray-600">123 Main Street, Cape Town</div>
            </div>
            <p className="text-center text-gray-600 mt-4">
              One property, one permanent identifier, one complete history
            </p>
          </div>
          
          {/* Key Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <Building2 className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Unique Digital Identity</h3>
              <p className="text-sm text-gray-600">Every property gets a permanent DNA code that travels with it forever</p>
            </div>
            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
              <Shield className="w-8 h-8 text-red-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">AI Compliance Monitoring</h3>
              <p className="text-sm text-gray-600">Automatic checking against SANS codes, NHBRC specs, and policy requirements</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Service Provider Ecosystem</h3>
              <p className="text-sm text-gray-600">Contractors and suppliers connect directly to your property's DNA record</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup">
              <Button size="lg" className="px-8 bg-red-600 hover:bg-red-700">
                Protect My Property Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8">
              Watch Demo
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">No credit card required • Used by 2,000+ SA property owners</p>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4 bg-red-900 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">The Hidden Cost of Missing Documentation</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-4xl font-bold mb-2">70%</div>
              <p className="text-red-200">Insurance claims rejected due to missing COCs or maintenance records</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">R2.5M</div>
              <p className="text-red-200">Average insurance claim value lost to technicalities</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">45%</div>
              <p className="text-red-200">Properties lack proper maintenance documentation</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">89%</div>
              <p className="text-red-200">Owners worried about expropriation documentation</p>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/signup">
              <Button size="lg" className="bg-white text-red-900 hover:bg-gray-100">
                Don't Become Another Statistic
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How Your Property DNA Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Six core features that create a comprehensive digital identity for your property, ensuring compliance, protection, and professional connectivity.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="mb-3 text-xs">{feature.highlight}</Badge>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* For Whom Section */}
      <section id="for-whom" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Pricing That Works for Everyone
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From basic homeowner protection to enterprise property management. Choose the plan that fits your needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userTypes.map((type, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all hover:scale-105">
                <CardContent className="p-0">
                  <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center mb-4`}>
                    <type.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="mb-3">{type.pricing}</Badge>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{type.title}</h3>
                  <p className="text-gray-600 mb-4">{type.description}</p>
                  <ul className="text-sm text-gray-600 mb-4 space-y-1">
                    {type.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup">
                    <Button variant="outline" size="sm" className="w-full">
                      Get Started <ArrowRight className="ml-2 w-3 h-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Expropriation Protection Section */}
      <section className="py-20 px-4 bg-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge variant="destructive" className="mb-4">
              🏠 Expropriation Without Compensation is Law
            </Badge>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Protect Your Property Rights with Unbreakable Documentation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              With South Africa's expropriation laws now in effect, having complete, tamper-proof documentation 
              of your property ownership and improvements is more critical than ever.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What You Need to Protect Yourself:</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-gray-900">Complete ownership trail</strong> - Every deed, transfer, and legal document
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-gray-900">Property improvement records</strong> - Proof of all investments and upgrades
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-gray-900">Secure off-site storage</strong> - Protected from physical loss or damage
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <strong className="text-gray-900">Tamper-proof verification</strong> - SHA-256 hashing ensures document integrity
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-lg border border-blue-200">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Legal Peace of Mind</h4>
              <p className="text-gray-600 mb-6">
                Property DNA creates an unbreakable chain of custody for your property documents. 
                Every upload is timestamped, hashed, and stored with forensic-level security that courts recognize.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-blue-800">
                  <strong>"Having complete, verified documentation was crucial when our client faced expropriation proceedings. 
                  The detailed ownership trail helped secure fair compensation."</strong>
                  <br />
                  <span className="text-blue-600">- Legal Professional, Property Law Firm</span>
                </p>
              </div>
              <Link href="/signup">
                <Button className="w-full">
                  Secure My Property Documentation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Provider Revenue Model Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Contractors & Suppliers: Connect with Property Owners
            </h2>
            <p className="text-xl max-w-3xl mx-auto">
              Join the Property DNA network and deliver warranties, service schedules, and product information directly to your clients' property records.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">Why Service Providers Choose Property DNA:</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <strong>Direct Client Connection</strong> - Upload warranties and service docs straight to property owners
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <strong>Professional Verification</strong> - Get verified status with proper certifications and COCs
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <strong>Automated Service Reminders</strong> - System alerts property owners when service is due
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                  <div>
                    <strong>Lead Generation</strong> - Connect with property owners who need your services
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/10 p-8 rounded-lg backdrop-blur-sm">
              <h4 className="text-xl font-semibold mb-4">Service Provider Benefits</h4>
              <ul className="space-y-3 text-white/90">
                <li>• Digital warranty delivery system</li>
                <li>• Automated service scheduling</li>
                <li>• Property owner client database</li>
                <li>• Professional directory listing</li>
                <li>• Service history tracking</li>
                <li>• Revenue growth opportunities</li>
              </ul>
              <div className="mt-6 pt-6 border-t border-white/20">
                <div className="text-2xl font-bold mb-2">From R149/month</div>
                <p className="text-white/80 mb-4">Connect with thousands of property owners</p>
                <Link href="/signup">
                  <Button className="w-full bg-white text-orange-600 hover:bg-gray-100">
                    Join Service Provider Network
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Real South Africans, Real Savings
            </h2>
            <p className="text-xl text-gray-600">See what our customers are saying about Property DNA</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <Badge variant="outline" className="mb-4 text-green-700 border-green-300">
                    {testimonial.savings}
                  </Badge>
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-4">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-red-600 to-orange-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Don't Wait Until It's Too Late
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Every day without proper documentation puts your property at risk. Join 2,000+ South African property owners who've protected their investments with Property DNA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup">
              <Button size="lg" className="px-8 bg-white text-red-600 hover:bg-gray-100">
                Protect My Property Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8 border-white text-white hover:bg-white/10">
              Schedule Demo
            </Button>
          </div>
          <div className="flex items-center justify-center mt-8 space-x-8 text-sm text-gray-500">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              14-day free trial
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              No credit card required
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
              Cancel anytime
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Building2 className="text-white w-5 h-5" />
              </div>
              <span className="text-lg font-semibold text-gray-900">Property DNA</span>
            </div>
            <div className="text-sm text-gray-600">
              © 2024 Property DNA. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}