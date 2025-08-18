import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Shield, Users, FileText, CheckCircle, ArrowRight, Star, Eye, Zap, BarChart3 } from "lucide-react";

const features = [
  {
    icon: Building2,
    title: "Property Intelligence",
    description: "Generate unique DNA IDs for every property with comprehensive documentation and tracking."
  },
  {
    icon: Shield,
    title: "AI Policy Analysis",
    description: "Automatically analyze insurance policies, extract key information, and identify coverage gaps."
  },
  {
    icon: Users,
    title: "Vendor Management",
    description: "Invite vendors with scoped permissions and streamlined document access."
  },
  {
    icon: FileText,
    title: "Document Vault",
    description: "Secure cloud storage with SHA-256 verification and complete provenance tracking."
  },
  {
    icon: Eye,
    title: "Smart Insights",
    description: "Get intelligent recommendations and risk assessments powered by advanced AI."
  },
  {
    icon: BarChart3,
    title: "Comprehensive Reports",
    description: "Generate insurance-grade exports with complete audit trails and billing transparency."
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
    role: "Portfolio Manager at Premier Properties",
    content: "Property DNA has transformed how we manage our 500+ property portfolio. The AI analysis saves us hours every week.",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Real Estate Investor",
    content: "The document vault and policy analysis features have helped me identify coverage gaps that could have cost thousands.",
    rating: 5
  },
  {
    name: "Jennifer Rodriguez",
    role: "Property Developer",
    content: "The vendor management system has streamlined our contractor relationships and improved project documentation.",
    rating: 5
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
          <Badge variant="secondary" className="mb-6">
            ✨ AI-Powered Property Management Platform
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Every Property Has
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"> DNA</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Unlock the intelligence hidden in your property documents. Generate unique DNA IDs, analyze policies with AI, 
            and manage vendor relationships with enterprise-grade security.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8">
              Watch Demo
            </Button>
          </div>
          <p className="text-sm text-gray-500 mt-4">No credit card required • 14-day free trial</p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Powerful Features for Modern Property Management
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From AI-powered policy analysis to secure document management, Property DNA provides all the tools you need.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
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

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Trusted by Property Professionals
            </h2>
            <p className="text-xl text-gray-600">See what our customers are saying about Property DNA</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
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
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Ready to Unlock Your Property's DNA?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of property professionals who trust Property DNA to manage their most important assets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/signup">
              <Button size="lg" className="px-8">
                Start Your Free Trial <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="px-8">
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