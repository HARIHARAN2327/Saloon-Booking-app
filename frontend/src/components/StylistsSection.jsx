import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, ArrowRight, ArrowLeft } from 'lucide-react';
import { stylists } from '../mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';

const StylistsSection = () => {
  const ref = useRef(null);
  const scrollRef = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="stylists" ref={ref} className="relative py-24 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-rose-400/5 rounded-full blur-3xl"></div>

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
            Meet the Artists
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            Behind your next look
          </p>
        </motion.div>

        {/* Carousel Controls */}
        <div className="flex justify-end gap-4 mb-6">
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('left')}
            className="bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => scroll('right')}
            className="bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20"
          >
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Stylists Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {stylists.map((stylist, index) => (
            <motion.div
              key={stylist.id}
              initial={{ opacity: 0, x: 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.1
              }}
              className="flex-shrink-0 w-80 snap-center"
            >
              <Card className="h-full bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-sm border-white/10 hover:border-rose-400/50 transition-all duration-300 group overflow-hidden">
                {/* Image Container with 3D Effect */}
                <div className="relative h-80 overflow-hidden">
                  <motion.img
                    src={stylist.image}
                    alt={stylist.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    whileHover={{ scale: 1.1 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full px-3 py-1 flex items-center gap-1">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <span className="text-white font-bold text-sm">{stylist.rating}</span>
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3
                    className="text-2xl font-bold text-white mb-2"
                    style={{ fontFamily: '"Bebas Neue", sans-serif' }}
                  >
                    {stylist.name}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{stylist.reviews} reviews</p>

                  {/* Specialty Tags */}
                  <div className="flex flex-wrap gap-2">
                    {stylist.specialty.map((spec) => (
                      <Badge
                        key={spec}
                        variant="secondary"
                        className="bg-gradient-to-r from-rose-400/20 to-amber-300/20 text-rose-300 border-0"
                      >
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-6 pt-0">
                  <Button
                    className="w-full bg-gradient-to-r from-rose-400 to-amber-300 text-white border-0 hover:shadow-lg hover:shadow-rose-500/50 transition-all duration-300"
                    onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Book with {stylist.name.split(' ')[0]}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StylistsSection;