import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Shield, Users, FileText, CheckCircle, ArrowRight, Star, Eye, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "AI Insurance Compliance",
    description: "Prevent claim rejections by automatically checking policy compliance. Get alerts for missing COCs, overdue maintenance, and coverage gaps before you need to claim.",
    highlight: "Stop losing money to technicalities"
  },
  {
    icon: FileText,
    title: "Expropriation Protection",
    description: "Secure cloud storage with complete ownership trail and property documentation. Protect your legal position with tamper-proof records stored off-site.",
    highlight: "Safeguard against property seizure"
  },
  {
    icon: Users,
    title: "Verified Service Network",
    description: "Access our database of qualified contractors, suppliers, and service providers. All vetted professionals with proper certifications and COCs.",
    highlight: "Find trusted professionals instantly"
  },
  {
    icon: Building2,
    title: "Property Documentation Hub",
    description: "Store all property documents, insurance policies, maintenance records, and certificates in one secure, organized location.",
    highlight: "Everything in one place"
  },
  {
    icon: Eye,
    title: "Claim Rejection Prevention",
    description: "AI analyzes your policies and property conditions to identify potential claim rejection risks before they become problems.",
    highlight: "Stay ahead of insurance issues"
  },
  {
    icon: BarChart3,
    title: "Legal-Grade Reports",
    description: "Generate comprehensive property reports with complete audit trails, perfect for legal proceedings and insurance claims.",
    highlight: "Court-ready documentation"
  }
];

const userTypes = [
  {
    title: "Property Managers",
    description: "Manage portfolios efficiently with AI-powered insights and automated documentation.",
    icon: Building2,
    color: "bg-blue-500"
  },
  {
    title: "Home Owners",
    description: "Keep track of your property documents, policies, and maintenance in one secure place.",
    icon: Shield,
    color: "bg-green-500"
  },
  {
    title: "Investors",
    description: "Make data-driven investment decisions with comprehensive property intelligence.",
    icon: BarChart3,
    color: "bg-purple-500"
  },
  {
    title: "Contractors",
    description: "Access project documents securely and collaborate efficiently with property teams.",
    icon: Users,
    color: "bg-orange-500"
  },
  {
    title: "Developers",
    description: "Integrate Property DNA APIs into your applications with comprehensive developer tools.",
    icon: Zap,
    color: "bg-red-500"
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
            Stop Losing Money to
            <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent"> Insurance Technicalities</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            <strong>Protect yourself from insurance claim rejections and expropriation risks.</strong> Our AI analyzes your policies 
            to ensure compliance, while secure cloud storage creates an unbreakable ownership trail for your property.
          </p>
          
          {/* Key Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl mx-auto">
            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
              <Shield className="w-8 h-8 text-red-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Prevent Claim Rejections</h3>
              <p className="text-sm text-gray-600">AI checks for missing COCs, maintenance gaps, and policy compliance issues</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <FileText className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Expropriation Protection</h3>
              <p className="text-sm text-gray-600">Secure off-site storage with complete ownership documentation trail</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <Users className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Verified Service Network</h3>
              <p className="text-sm text-gray-600">Access qualified contractors and suppliers with valid certifications</p>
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
              Three Critical Protections for SA Property Owners
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Address the biggest risks facing South African property owners today with intelligent automation and secure storage.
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
              Built for Every Property Professional
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you're managing a single property or a massive portfolio, Property DNA scales to meet your needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {userTypes.map((type, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all hover:scale-105">
                <CardContent className="p-0">
                  <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center mb-4`}>
                    <type.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{type.title}</h3>
                  <p className="text-gray-600 mb-4">{type.description}</p>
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