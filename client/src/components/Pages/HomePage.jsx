import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Mic, 
  Brain, 
  MessageCircle,
  BarChart3,
  Users,
  Shield,
  Globe,
  Zap,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  CheckCircle,
  TrendingUp,
  Award,
  Clock
} from "lucide-react";

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Working Unsplash image URLs
  const projectImages = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      title: "Voice Analytics Dashboard",
      description: "Real-time conversation insights"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      title: "Emotion Detection",
      description: "AI-powered sentiment analysis"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1551836026-d5c2c5af78e4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      title: "Team Analytics",
      description: "Performance metrics & insights"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      title: "Live Monitoring",
      description: "24/7 conversation tracking"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      title: "Multi-language Support",
      description: "Global sentiment analysis"
    }
  ];

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, projectImages.length]);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % projectImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + projectImages.length) % projectImages.length);
  };

  const features = [
    {
      icon: <Mic className="w-6 h-6" />,
      title: "Real-Time Analysis",
      description: "Live voice processing"
    },
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Emotion AI",
      description: "Accurate sentiment detection"
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Sentiment Tracking",
      description: "Conversation insights"
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics",
      description: "Performance metrics"
    }
  ];

  const stats = [
    { icon: <Zap className="w-5 h-5" />, value: "250K+", label: "Daily Calls" },
    { icon: <Award className="w-5 h-5" />, value: "97.8%", label: "Accuracy" },
    { icon: <Users className="w-5 h-5" />, value: "8.5K+", label: "Clients" },
    { icon: <Globe className="w-5 h-5" />, value: "50+", label: "Languages" }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "ZenCall",
      content: "Transformed our customer service approach.",
      improvement: "42% faster resolution"
    },
    {
      name: "Marcus Rivera",
      company: "SupportFirst",
      content: "Reduced escalations by 65% with real-time insights.",
      improvement: "65% less escalations"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center px-4 py-2 bg-blue-50 rounded-full mb-8"
              >
                <Sparkles className="w-4 h-4 text-blue-500 mr-2" />
                <span className="text-sm font-medium text-blue-600">Real-Time Voice AI</span>
              </motion.div>

              <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
                Understand<br />
                <span className="font-semibold">Every Conversation</span>
              </h1>

              <p className="text-lg text-gray-600 mb-10 max-w-xl">
                AI-powered voice sentiment analysis for customer service teams. 
                Detect emotions, track sentiment, and improve communication in real-time.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Link
                  to="/signup"
                  className="px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center space-x-2"
                >
                  <span className="font-medium">Start Free Trial</span>
                  <Zap className="w-5 h-5" />
                </Link>
                <Link
                  to="/demo"
                  className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center space-x-2"
                >
                  <span>View Demo</span>
                  <Play className="w-4 h-4" />
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-semibold text-gray-900 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right - Image Slideshow */}
            <div className="relative">
              <motion.div
                key={currentImageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative h-[400px] rounded-xl overflow-hidden shadow-lg"
              >
                <img
                  src={projectImages[currentImageIndex].url}
                  alt={projectImages[currentImageIndex].title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80";
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                  <h3 className="text-white text-xl font-medium mb-1">
                    {projectImages[currentImageIndex].title}
                  </h3>
                  <p className="text-gray-200 text-sm">
                    {projectImages[currentImageIndex].description}
                  </p>
                </div>
              </motion.div>

              {/* Navigation Controls */}
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2">
                <button
                  onClick={prevImage}
                  className="p-2 rounded-full bg-white/80 shadow-md hover:bg-white"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-700" />
                </button>
              </div>
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2">
                <button
                  onClick={nextImage}
                  className="p-2 rounded-full bg-white/80 shadow-md hover:bg-white"
                >
                  <ChevronRight className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              {/* Image Dots */}
              <div className="flex justify-center space-x-2 mt-6">
                {projectImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      index === currentImageIndex 
                        ? 'bg-blue-500' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              {/* Play/Pause */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/80 backdrop-blur-sm"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-gray-700" />
                ) : (
                  <Play className="w-4 h-4 text-gray-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              Powerful <span className="font-semibold">Features</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Everything you need to understand customer conversations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-6">
                  <div className="text-blue-500">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Users className="w-5 h-5 text-blue-500" />
              <span className="text-sm font-medium text-blue-600">Trusted by Teams</span>
            </div>
            <h2 className="text-3xl font-light text-gray-900">
              What <span className="font-semibold">Customers Say</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-xl border border-gray-100">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                    <div className="text-xl">👤</div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="px-4 py-2 bg-green-50 text-green-600 rounded-lg text-sm font-medium inline-block">
                  {testimonial.improvement}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-16 h-16 rounded-full bg-blue-500 flex items-center justify-center mx-auto mb-8">
            <Mic className="w-8 h-8 text-white" />
          </div>
          
          <h2 className="text-3xl font-light text-white mb-6">
            Ready to <span className="font-semibold">Get Started?</span>
          </h2>
          
          <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
            Join thousands of teams using emotional intelligence to improve customer conversations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/signup"
              className="px-8 py-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center justify-center space-x-2"
            >
              <span className="font-medium">Start Free Trial</span>
              <Sparkles className="w-5 h-5" />
            </Link>
            <Link
              to="/demo"
              className="px-8 py-4 bg-white text-gray-900 rounded-lg hover:bg-gray-100 flex items-center justify-center space-x-2"
            >
              <span>Schedule Demo</span>
              <Clock className="w-5 h-5" />
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <Shield className="w-6 h-6 text-blue-400 mx-auto mb-3" />
              <div className="text-sm text-gray-300">Enterprise Security</div>
            </div>
            <div className="text-center">
              <Globe className="w-6 h-6 text-blue-400 mx-auto mb-3" />
              <div className="text-sm text-gray-300">50+ Languages</div>
            </div>
            <div className="text-center">
              <TrendingUp className="w-6 h-6 text-blue-400 mx-auto mb-3" />
              <div className="text-sm text-gray-300">Proven Results</div>
            </div>
            <div className="text-center">
              <CheckCircle className="w-6 h-6 text-blue-400 mx-auto mb-3" />
              <div className="text-sm text-gray-300">Easy Setup</div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <Mic className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">VoxSentiment</span>
          </div>
          <div className="text-gray-500 text-sm">
            © {new Date().getFullYear()} VoxSentiment. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}