import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, User, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';
import { services, stylists, timeSlots } from '../mockData';

const BookingPreview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const [selectedService, setSelectedService] = useState('');
  const [selectedStylist, setSelectedStylist] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const handleTimeSlotClick = (time) => {
    setSelectedTime(time);
    toast.success('Seamless booking experience coming soon!', {
      description: `Selected time: ${time}`,
      duration: 3000,
    });
  };

  return (
    <section id="booking" ref={ref} className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-300/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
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
            Book Your Experience
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            See how easy it is to reserve your spot
          </p>
        </motion.div>

        {/* Booking Widget */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-lg border-white/20 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-rose-400/10 to-amber-300/10 border-b border-white/10">
              <CardTitle className="text-white text-3xl flex items-center gap-3" style={{ fontFamily: '"Bebas Neue", sans-serif' }}>
                <Sparkles className="w-8 h-8 text-rose-400" />
                Interactive Booking Preview
              </CardTitle>
            </CardHeader>

            <CardContent className="p-8 space-y-6">
              {/* Service Selection */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-2"
              >
                <label className="text-white font-medium flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-rose-400" />
                  Select Service
                </label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors">
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/10">
                    {services.map((service) => (
                      <SelectItem key={service.id} value={service.id.toString()} className="text-white hover:bg-white/10">
                        {service.name} - {service.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>

              {/* Stylist Selection */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="space-y-2"
              >
                <label className="text-white font-medium flex items-center gap-2">
                  <User className="w-4 h-4 text-rose-400" />
                  Choose Stylist
                </label>
                <Select value={selectedStylist} onValueChange={setSelectedStylist}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white hover:bg-white/10 transition-colors">
                    <SelectValue placeholder="Select your stylist" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border-white/10">
                    {stylists.map((stylist) => (
                      <SelectItem key={stylist.id} value={stylist.id.toString()} className="text-white hover:bg-white/10">
                        {stylist.name} - ⭐ {stylist.rating}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </motion.div>

              {/* Date Selection */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="space-y-2"
              >
                <label className="text-white font-medium flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-rose-400" />
                  Pick a Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-md px-4 py-3 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-400"
                  min={new Date().toISOString().split('T')[0]}
                />
              </motion.div>

              {/* Time Slots */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="space-y-2"
              >
                <label className="text-white font-medium flex items-center gap-2">
                  <Clock className="w-4 h-4 text-rose-400" />
                  Available Time Slots
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-64 overflow-y-auto p-2 bg-white/5 rounded-lg">
                  {timeSlots.map((time, index) => (
                    <motion.button
                      key={time}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.8 + index * 0.02 }}
                      onClick={() => handleTimeSlotClick(time)}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        selectedTime === time
                          ? 'bg-gradient-to-r from-rose-400 to-amber-300 text-white shadow-lg shadow-rose-500/50'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/10'
                      }`}
                    >
                      {time}
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              {/* Book Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9 }}
              >
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-rose-400 to-amber-300 text-white text-lg py-6 border-0 hover:shadow-2xl hover:shadow-rose-500/50 transition-all duration-300"
                  onClick={() => toast.info('This is a preview! Full booking system coming soon.')}
                >
                  Complete Booking
                </Button>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingPreview;