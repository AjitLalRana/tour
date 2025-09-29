import React from "react";
import { Sparkles, Brain, MapPin, Calendar, Camera, Users } from "lucide-react";

const AISection = () => {
  const features = [
    {
      icon: Brain,
      title: "Smart Recommendations",
      description:
        "AI analyzes your preferences to suggest perfect destinations and activities.",
    },
    {
      icon: Calendar,
      title: "Optimized Itineraries",
      description:
        "Automatically create day-by-day plans that maximize your time and experience.",
    },
    {
      icon: MapPin,
      title: "Local Insights",
      description:
        "Discover hidden gems and local favorites that typical tourists miss.",
    },
    {
      icon: Camera,
      title: "Photo Opportunities",
      description:
        "Get recommendations for the best spots and times for stunning photos.",
    },
  ];

  return (
    <section
      id="plan-trip"
      className="py-20 overflow-x-hidden "
      style={{
    background: "linear-gradient(90deg, rgba(13,18,18,1) 0%, rgba(87,125,115,1) 50%, rgba(56,56,5,1) 100%)"
  }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 rounded-full px-6 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-accent" />
            <span className="text-accent font-medium text-sm">
              AI-Powered Planning
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let AI Create Your
            <span className="block text-white p-4">
              Perfect Journey
            </span>
          </h2>

          <p className="text-xl text-indigo-100 max-w-3xl mx-auto">
            Our advanced AI understands your travel style, budget, and
            preferences to craft personalized itineraries that make every moment
            count.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 ">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border rounded-xl shadow-md text-center p-6 bg-white group hover:shadow-2xl transition hover:scale-101 cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s`, background: "radial-gradient(circle,rgba(222, 206, 212, 1) 0%, rgba(148, 187, 233, 1) 100%)"  }}
              
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Main CTA Section */}
        <div className="relative">
          <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-center">
            <div className="p-12">
              <div className="max-w-3xl mx-auto">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 rounded-full mb-6">
                  <Sparkles className="h-10 w-10 text-accent" />
                </div>

                <h3 className="text-3xl md:text-5xl font-bold text-white mb-6 px-8">
                  Ready to Start Your AI-Powered Adventure?
                </h3>

                <p className="text-xl text-amber-300 mb-8 px-8">
                  Join thousands of travelers who've discovered their perfect
                  trips with our AI planner.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="animate-pulse border border-primary-foreground/30 bg-accent hover:bg-accent/90 text-white text-[1em] px-8 py-6 rounded-full flex items-center justify-center cursor-pointer hover:shadow-xl hover:scale-98 transition ">
                    <Brain className="mr-2 h-[1rem] w-[1rem" />
                    Try AI Planner Now
                  </button>

                  <button className="animate-pulse border border-primary-foreground/30 text-white text-lg px-8 py-6 rounded-full flex items-center justify-center hover:bg-primary-foreground/10  cursor-pointer hover:shadow-xl hover:scale-98 transition">
                    <Users className="mr-2 h-5 w-5" />
                    See Success Stories
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block absolute -bottom-50 -left-30 z-0">
            <img src="/handicraft-image/statue.png" alt="" />
          </div>
          <div className="hidden md:block absolute -bottom-50 -right-30 z-0">
            <img src="/handicraft-image/statue.png" alt="" />
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center md:px-16">
          {[
            { number: "98%", label: "Satisfaction Rate" },
            { number: "15min", label: "Average Planning Time" },
            { number: "500+", label: "Cities Covered" },
            { number: "24/7", label: "AI Support" },
          ].map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-primary">
                {stat.number}
              </div>
              <div className="text-white">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AISection;
