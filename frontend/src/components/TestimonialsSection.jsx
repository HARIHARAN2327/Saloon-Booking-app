import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../mockData';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const TestimonialsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section ref={ref} className="relative py-24 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-400/5 rounded-full blur-3xl"></div>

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
            Client Love
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            Loved by clients who never miss a glow-up
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                type: 'spring'
              }}
              style={{
                transform: index % 2 === 0 ? 'translateY(20px)' : 'translateY(0px)'
              }}
            >
              <Card className="h-full bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-sm border-white/10 hover:border-rose-400/50 transition-all duration-300 group relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 text-rose-400/20 group-hover:text-rose-400/30 transition-colors">
                  <Quote className="w-16 h-16" />
                </div>

                <CardContent className="p-8 relative">
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p
                    className="text-gray-300 text-lg leading-relaxed mb-6"
                    style={{ fontFamily: '"Space Grotesk", sans-serif' }}
                  >
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <Avatar className="w-14 h-14 border-2 border-rose-400/50">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback className="bg-gradient-to-br from-rose-400 to-amber-300 text-white">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="text-white font-bold" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>
                        {testimonial.name}
                      </h4>
                      <p className="text-gray-400 text-sm">Verified Client</p>
                    </div>
                  </div>
                </CardContent>

                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-400/0 to-amber-300/0 group-hover:from-rose-400/5 group-hover:to-amber-300/5 transition-all duration-300"></div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;