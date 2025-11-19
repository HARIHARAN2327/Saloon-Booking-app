import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Scissors, Palette, Sparkles, Heart, User, Sparkle, Star, Zap, ArrowRight } from 'lucide-react';
import { services } from '../mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';

const iconMap = {
  Scissors,
  Palette,
  Sparkles,
  Heart,
  User,
  Sparkle,
  Star,
  Zap
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="services" ref={ref} className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-amber-300/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-rose-400/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2
            className="text-5xl md:text-7xl font-bold text-white mb-4"
            style={{ fontFamily: '"Bebas Neue", sans-serif' }}
          >
            Curated Services
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            For every version of you
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 100, rotate: Math.random() * 10 - 5 }}
                animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 80
                }}
                whileHover={{ y: -15, scale: 1.03 }}
              >
                <Card className="h-full bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-sm border-white/10 hover:border-rose-400/50 transition-all duration-300 group relative overflow-hidden">
                  {/* Hover Glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-rose-400/0 to-amber-300/0 group-hover:from-rose-400/10 group-hover:to-amber-300/10 transition-all duration-300"></div>

                  <CardHeader className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-rose-400 to-amber-300 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 shadow-lg shadow-rose-500/30">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    <CardTitle className="text-white text-2xl" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>
                      {service.name}
                    </CardTitle>
                    <CardDescription className="text-gray-400" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                      {service.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="relative">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">{service.duration}</span>
                      <span className="text-rose-400 font-bold text-lg">{service.price}</span>
                    </div>
                  </CardContent>

                  <CardFooter className="relative">
                    <Button
                      variant="ghost"
                      className="w-full text-white hover:bg-white/10 hover:text-rose-400 transition-all duration-300 group/btn"
                      onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Book Now
                      <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;