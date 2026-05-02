import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, TrendingUp, Users, Eye } from 'lucide-react';
import { Button } from '../components/Button';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Navigation */}
      <nav className="border-b border-[var(--border-color)] bg-[var(--surface)]/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <h1 className="text-2xl text-[var(--brand)]">Beacn</h1>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                Features
              </a>
              <a href="#product" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                Product
              </a>
              <a href="#creators" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
                Creators
              </a>
            </div>
          </div>
          <Link to="/app/discover">
            <Button variant="primary">Launch App</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-6xl text-[var(--text-primary)] mb-6 leading-tight">
            Discover promising creator launches early
          </h1>
          <p className="text-xl text-[var(--text-secondary)] mb-10 leading-relaxed">
            Beacn is the discovery and intelligence layer for creator launches on Bags.
            Track momentum, uncover signal, and monitor creator traction in one place.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/app/discover">
              <Button variant="primary" size="lg">
                Launch App <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="secondary" size="lg">View Demo</Button>
          </div>
          <div className="mt-8 text-sm text-[var(--text-secondary)]">
            Bags-native data • Creator launch intelligence
          </div>
        </div>

        {/* Hero Visual - Dashboard Preview */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--brand)]/20 to-transparent blur-3xl"></div>
          <div className="relative bg-[var(--elevated)] border border-[var(--border-color)] rounded-xl p-8 shadow-2xl shadow-[var(--brand)]/10">
            <div className="aspect-video bg-[var(--surface)] rounded-lg border border-[var(--border-color)] flex items-center justify-center">
              <div className="text-center">
                <Zap className="w-16 h-16 text-[var(--brand)] mx-auto mb-4" />
                <p className="text-[var(--text-secondary)]">Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<Eye className="w-6 h-6" />}
            title="Discover Early"
            description="Find promising creator launches before they trend across the Bags ecosystem."
          />
          <FeatureCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="Track Momentum"
            description="Monitor real-time signals, fees, and traction metrics for every launch."
          />
          <FeatureCard
            icon={<Users className="w-6 h-6" />}
            title="Follow Creators"
            description="Track top creators and get notified when they launch new projects."
          />
          <FeatureCard
            icon={<Zap className="w-6 h-6" />}
            title="Watch What Matters"
            description="Build custom watchlists and set alerts for launches you care about."
          />
        </div>
      </section>

      {/* Product Showcase */}
      <section id="product" className="max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl text-[var(--text-primary)] mb-4">
            Built for discovery
          </h2>
          <p className="text-lg text-[var(--text-secondary)]">
            Everything you need to discover and track creator launches
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-xl p-8 h-80 flex items-center justify-center">
            <p className="text-[var(--text-secondary)]">Launch Discovery Interface</p>
          </div>
          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-xl p-8 h-80 flex items-center justify-center">
            <p className="text-[var(--text-secondary)]">Analytics Dashboard</p>
          </div>
        </div>
      </section>

      {/* Why Beacn */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl text-[var(--text-primary)] mb-4">For Users</h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Discover high-signal launches early, track momentum in real-time,
              and build watchlists to stay ahead of the curve.
            </p>
          </div>
          <div>
            <h3 className="text-2xl text-[var(--text-primary)] mb-4">For Creators</h3>
            <p className="text-[var(--text-secondary)] mb-6">
              Understand your traction, monitor fees and momentum,
              and see how you rank in the ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="bg-gradient-to-br from-[var(--brand)]/10 to-transparent border border-[var(--brand)]/20 rounded-2xl p-16 text-center">
          <h2 className="text-4xl text-[var(--text-primary)] mb-6">
            Start discovering today
          </h2>
          <p className="text-lg text-[var(--text-secondary)] mb-8">
            Join the future of creator launch intelligence
          </p>
          <Link to="/app/discover">
            <Button variant="primary" size="lg">
              Launch App <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--surface)] mt-24">
        <div className="max-w-7xl mx-auto px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h1 className="text-xl text-[var(--brand)] mb-2">Beacn</h1>
              <p className="text-sm text-[var(--text-secondary)]">Built for Bags</p>
            </div>
            <div>
              <h4 className="text-[var(--text-primary)] mb-3">Product</h4>
              <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                <div>Features</div>
                <div>Pricing</div>
                <div>Updates</div>
              </div>
            </div>
            <div>
              <h4 className="text-[var(--text-primary)] mb-3">Resources</h4>
              <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                <div>Documentation</div>
                <div>API</div>
                <div>Support</div>
              </div>
            </div>
            <div>
              <h4 className="text-[var(--text-primary)] mb-3">Social</h4>
              <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                <div>Twitter</div>
                <div>Discord</div>
                <div>GitHub</div>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-[var(--border-color)] text-center text-sm text-[var(--text-secondary)]">
            © 2026 Beacn. Creator launch intelligence for Bags.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-xl p-6 hover:border-[var(--brand)]/30 transition-all duration-200">
      <div className="w-12 h-12 bg-[var(--brand)]/10 rounded-lg flex items-center justify-center text-[var(--brand)] mb-4">
        {icon}
      </div>
      <h3 className="text-[var(--text-primary)] text-lg mb-2">{title}</h3>
      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{description}</p>
    </div>
  );
}
