import { useNavigate } from 'react-router-dom';
import { Shield, Brain, Heart, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'Early Detection',
      description: 'Identifies subtle patterns in communication and behavior before they escalate',
    },
    {
      icon: Heart,
      title: 'Non-Judgmental',
      description: 'A safe space to express yourself without fear of being labeled or diagnosed',
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: 'Your data belongs to you. Delete anytime, no questions asked',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F5F2EC] via-white to-[#F5F2EC] flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-16 sm:pb-20">
          <div className="flex flex-col items-center text-center space-y-10 animate-fade-in">
            {/* Logo Icon */}
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-6 rounded-3xl shadow-2xl hover:scale-105 transition-transform">
                <Shield className="w-16 h-16 text-white" />
              </div>
            </div>

            {/* Badge */}
            <div className="flex justify-center">
              <div className="inline-flex items-center gap-2 bg-white border-2 border-[#D9D2C6] px-6 py-3 rounded-full shadow-md">
                <Sparkles className="w-5 h-5 text-[#8C7864]" />
                <span className="text-sm sm:text-base font-bold text-[#4E4034] tracking-wide uppercase">
                  AI-Powered Mental Health Support
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="max-w-4xl mx-auto space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#4E4034] leading-[1.1] tracking-tight px-4">
                Detect emotional drift
              </h1>
              <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight px-4">
                <span className="bg-gradient-to-r from-[#B7A996] via-[#8C7864] to-[#4E4034] bg-clip-text text-transparent">
                  before it becomes a crisis
                </span>
              </h2>
            </div>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl lg:text-2xl text-[#8C7864] max-w-3xl mx-auto leading-relaxed font-medium px-4">
              AI-powered early warning system for silent depression
            </p>

            {/* CTA Button */}
            <div className="flex justify-center pt-6">
              <Button 
                onClick={() => navigate('/auth')}
                size="lg"
                className="w-full sm:w-auto min-w-[280px] text-base sm:text-lg px-10 py-5 group hover:shadow-2xl transition-all font-bold"
              >
                <span className="flex items-center justify-center gap-3">
                  Get Started Free
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </Button>
            </div>

            {/* Disclaimer */}
            <div className="w-full max-w-3xl mx-auto px-4 pt-4">
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-start gap-4 text-left">
                  <div className="flex-shrink-0 mt-0.5">
                    <div className="w-10 h-10 bg-amber-200 rounded-full flex items-center justify-center shadow-sm">
                      <span className="text-amber-900 font-bold text-lg">!</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-bold text-amber-900 mb-2">
                      Not a medical diagnostic tool
                    </p>
                    <p className="text-sm sm:text-base text-amber-800 leading-relaxed">
                      SENTINEL provides early indicators only. Always consult healthcare professionals for diagnosis and treatment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#4E4034] mb-5">
              Why Choose SENTINEL?
            </h2>
            <p className="text-lg sm:text-xl text-[#8C7864] max-w-2xl mx-auto leading-relaxed">
              Built with ethics, transparency, and human dignity at the core
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col items-center text-center bg-white rounded-2xl p-10 border-2 border-[#D9D2C6] hover:border-[#B7A996] hover:shadow-xl transition-all duration-300 group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="bg-gradient-to-br from-[#F5F2EC] to-[#D9D2C6] w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-md">
                    <Icon className="w-10 h-10 text-[#8C7864]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#4E4034] mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-base text-[#8C7864] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Trust Banner */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 sm:pb-24">
          <div className="bg-gradient-to-r from-[#8C7864] to-[#4E4034] rounded-3xl p-12 sm:p-16 flex flex-col items-center text-center shadow-2xl">
            <p className="text-white text-xl sm:text-2xl lg:text-3xl font-bold mb-8 max-w-2xl leading-relaxed">
              Join thousands taking control of their mental well-being
            </p>
            <Button 
              onClick={() => navigate('/auth')}
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto min-w-[280px] bg-white text-[#4E4034] hover:bg-[#F5F2EC] shadow-lg text-base sm:text-lg px-10 py-5 font-bold"
            >
              Start Your Journey Today
            </Button>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}
