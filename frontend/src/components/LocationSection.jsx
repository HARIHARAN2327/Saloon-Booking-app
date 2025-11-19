import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { locations } from '../mockData';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const LocationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="contact" ref={ref} className="relative py-24 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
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
            Visit Us
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            Find your nearest LuxeGlow Studio location
          </p>
        </motion.div>

        {/* Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 rounded-2xl overflow-hidden border border-white/10"
        >
          <div className="w-full h-96 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-400/10 via-transparent to-transparent"></div>
            <div className="relative z-10 text-center">
              <MapPin className="w-16 h-16 text-rose-400 mx-auto mb-4" />
              <p className="text-gray-400 text-lg" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
                Interactive Map Coming Soon
              </p>
            </div>
          </div>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: 0.3 + index * 0.1
              }}
            >
              <Card className="h-full bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-sm border-white/10 hover:border-rose-400/50 transition-all duration-300 group">
                <CardHeader>
                  <CardTitle className="text-white text-2xl flex items-center gap-2" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>
                    <MapPin className="w-6 h-6 text-rose-400" />
                    {location.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3 text-gray-400">
                    <MapPin className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    <p style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{location.address}</p>
                  </div>
                  <div className="flex items-start gap-3 text-gray-400">
                    <Clock className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
                    <p style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{location.hours}</p>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400">
                    <Phone className="w-5 h-5 text-rose-400 flex-shrink-0" />
                    <a href={`tel:${location.phone}`} className="hover:text-rose-400 transition-colors">
                      {location.phone}
                    </a>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full mt-4 text-white border-white/20 hover:bg-white/10 hover:border-rose-400 transition-all duration-300 group/btn"
                  >
                    <Navigation className="w-4 h-4 mr-2 group-hover/btn:rotate-45 transition-transform" />
                    Get Directions
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LocationSection;