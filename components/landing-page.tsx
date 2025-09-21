"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Scale, FileText, Shield, Zap, CheckCircle, ArrowRight } from "lucide-react"

interface LandingPageProps {
  onGetStarted: () => void
  onSignIn: () => void
}

export default function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Scale className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-gradient-purple">LegalAI</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
            </div>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground" onClick={onSignIn}>
                Sign In
              </Button>
              <Button className="gradient-purple text-white hover:opacity-90" onClick={onGetStarted}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            The fastest and most powerful
            <br />
            <span className="text-gradient-purple">platform for legal document analysis</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Transform complex legal documents into plain-language summaries powered by advanced AI models and tools.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="gradient-purple text-white hover:opacity-90 px-8 py-4 text-lg"
              onClick={onGetStarted}
            >
              Try Now <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg bg-transparent"
            >
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">LawFirm</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">LegalTech</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">ContractPro</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">JusticeAI</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">LegalSoft</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">AI-Powered Legal Analysis</h2>
            <p className="text-xl text-muted-foreground">
              Our advanced AI models analyze legal documents with precision and speed
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 gradient-purple rounded-lg flex items-center justify-center mb-6">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Document Analysis</h3>
                <p className="text-muted-foreground mb-4">
                  Upload contracts, agreements, and legal documents for instant AI-powered analysis and risk assessment.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                    Contract review and analysis
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                    Risk identification
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 gradient-purple rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Instant Summaries</h3>
                <p className="text-muted-foreground mb-4">
                  Get plain-language summaries of complex legal documents in seconds, not hours.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                    Plain-language explanations
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                    Key points extraction
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 gradient-purple rounded-lg flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-foreground">Security First</h3>
                <p className="text-muted-foreground mb-4">
                  Enterprise-grade security ensures your sensitive legal documents remain protected.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                    End-to-end encryption
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle className="w-4 h-4 mr-2 text-primary" />
                    GDPR compliant
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="border-l border-border pl-8 first:border-l-0 first:pl-0">
              <div className="text-3xl font-bold text-gradient-purple mb-2">95%</div>
              <div className="text-foreground">accuracy rate</div>
              <div className="text-sm text-muted-foreground mt-1">in document analysis</div>
            </div>
            <div className="border-l border-border pl-8">
              <div className="text-3xl font-bold text-gradient-purple mb-2">10x</div>
              <div className="text-foreground">faster</div>
              <div className="text-sm text-muted-foreground mt-1">than manual review</div>
            </div>
            <div className="border-l border-border pl-8">
              <div className="text-3xl font-bold text-gradient-purple mb-2">50k+</div>
              <div className="text-foreground">documents</div>
              <div className="text-sm text-muted-foreground mt-1">analyzed monthly</div>
            </div>
            <div className="border-l border-border pl-8">
              <div className="text-3xl font-bold text-gradient-purple mb-2">24/7</div>
              <div className="text-foreground">availability</div>
              <div className="text-sm text-muted-foreground mt-1">instant analysis</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Simple, fast, and secure legal document analysis in three steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 gradient-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Upload Document</h3>
              <p className="text-muted-foreground">
                Upload your legal document in PDF, Word, or text format. Our system supports all major file types.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold mb-4">AI Analysis</h3>
              <p className="text-muted-foreground">
                Our advanced AI models analyze your document, identifying key clauses, risks, and important terms.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 gradient-purple rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Get Results</h3>
              <p className="text-muted-foreground">
                Receive a comprehensive analysis with plain-language summaries and actionable insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to transform your legal document workflow?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of professionals who trust LegalAI for their document analysis needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="gradient-purple text-white hover:opacity-90 px-8 py-4 text-lg"
              onClick={onGetStarted}
            >
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg bg-transparent"
            >
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Scale className="w-6 h-6 text-primary" />
                <span className="text-lg font-bold text-gradient-purple">LegalAI</span>
              </div>
              <p className="text-muted-foreground text-sm">
                AI-powered legal document analysis platform for modern professionals.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    API
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Careers
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 LegalAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
