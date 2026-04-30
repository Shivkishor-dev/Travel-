/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, type ReactNode } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Globe, 
  Plane, 
  Train, 
  Bus, 
  Hotel, 
  Car, 
  FileText, 
  Star, 
  CheckCircle, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowUp,
  Clock,
  ShieldCheck,
  CreditCard,
  Headphones,
  Award,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---
interface Service {
  id: number;
  title: string;
  icon: ReactNode;
  description: string;
}

interface Package {
  id: number;
  title: string;
  image: string;
  price: string;
  duration: string;
  location: string;
}

interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  image: string;
}

// --- Data ---
const services: Service[] = [
  { id: 1, title: 'Flight Ticket Booking', icon: <Plane className="w-8 h-8 text-gold" />, description: 'Domestic and international flights at competitive prices.' },
  { id: 2, title: 'Train Ticket Booking', icon: <Train className="w-8 h-8 text-gold" />, description: 'Confirmed train reservations and tatkal booking assistance.' },
  { id: 3, title: 'Bus Booking', icon: <Bus className="w-8 h-8 text-gold" />, description: 'Luxury and budget bus tickets across India.' },
  { id: 4, title: 'Hotel Reservation', icon: <Hotel className="w-8 h-8 text-gold" />, description: 'Handpicked hotels from budget to 5-star luxury.' },
  { id: 5, title: 'Holiday Tour Packages', icon: <Globe className="w-8 h-8 text-gold" />, description: 'Customized holiday packages for families and couples.' },
  { id: 6, title: 'Car Rental', icon: <Car className="w-8 h-8 text-gold" />, description: 'Reliable car hire services for local and outstation trips.' },
  { id: 7, title: 'Visa Assistance', icon: <FileText className="w-8 h-8 text-gold" />, description: 'Exert guidance for hassle-free visa applications.' },
  { id: 8, title: 'Pilgrimage Tours', icon: <Navigation className="w-8 h-8 text-gold" />, description: 'Specialized tours for spiritual journeys like Baba Baidyanath.' },
];

const packages: Package[] = [
  { id: 1, title: 'Deoghar Darshan Package', image: 'https://images.unsplash.com/photo-1544735745-b463b39223bb?q=80&w=1200', price: '₹2,499', duration: '1 Day', location: 'Deoghar' },
  { id: 2, title: 'Baba Baidyanath Tour', image: 'https://images.unsplash.com/photo-1627814420803-fd5044439df6?q=80&w=1200', price: '₹4,999', duration: '2 Days', location: 'Jharkhand' },
  { id: 3, title: 'Jharkhand Nature Trip', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=1200', price: '₹7,999', duration: '3 Days', location: 'Netarhat' },
  { id: 4, title: 'Kolkata Weekend Tour', image: 'https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1200', price: '₹9,999', duration: '2 Days', location: 'West Bengal' },
  { id: 5, title: 'Nepal Tour Package', image: 'https://images.unsplash.com/photo-1544735745-2070e1763f06?q=80&w=1200', price: '₹24,999', duration: '5 Days', location: 'Nepal' },
  { id: 6, title: 'Goa Holiday Package', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1200', price: '₹18,999', duration: '4 Days', location: 'Goa' },
];

const testimonials: Testimonial[] = [
  { id: 1, name: 'Rahul Sharma', text: 'Excellent service! They booked my flight last minute during the rush season at a very reasonable price.', rating: 5, image: 'https://i.pravatar.cc/150?u=rahul' },
  { id: 2, name: 'Priya Verma', text: 'Our Nepal tour was perfectly organized. The coordination and hotel choices were top-notch. Highly recommended.', rating: 5, image: 'https://i.pravatar.cc/150?u=priya' },
  { id: 3, name: 'Amit Singh', text: 'The best travel agency in Deoghar. Very professional staff and transparent pricing.', rating: 5, image: 'https://i.pravatar.cc/150?u=amit' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 w-full z-50 transition-premium px-4 py-4 md:px-8",
      isScrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
            <Plane className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "font-display font-bold text-2xl tracking-tight transition-colors",
            isScrolled ? "text-primary" : "text-white"
          )}>
            Anmol <span className="text-gold">Travel</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className={cn(
                "font-medium transition-colors hover:text-gold",
                isScrolled ? "text-primary/80" : "text-white/90"
              )}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:08434493391"
            className="bg-gold text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-2 hover:bg-gold/90 transition-premium shadow-lg hover:shadow-gold/20"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={cn("md:hidden p-2", isScrolled ? "text-primary" : "text-white")}
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-8 h-8" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[60] p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display font-bold text-2xl text-primary">Anmol <span className="text-gold">Travel</span></span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-primary">
                <X className="w-8 h-8" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-xl">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="font-semibold text-primary/80 hover:text-gold"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:08434493391"
                className="mt-4 bg-gold text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 shadow-xl"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000" 
          alt="Travel Banner" 
          className="w-full h-full object-cover scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-gold/20 backdrop-blur-md rounded-full px-4 py-1.5 mb-6 text-gold font-bold text-sm border border-gold/30">
              <Award className="w-4 h-4" />
              <span>Best Travel Agency in Deoghar</span>
            </div>
            <h1 className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl text-white mb-6 leading-[1.1] tracking-tight">
              Your Trusted <span className="text-gold italic">Travel</span> Partner
            </h1>
            <p className="text-lg md:text-2xl text-white/80 mb-10 leading-relaxed font-light">
              Flight booking, train tickets, holiday tours, hotel booking & more. Discover the world with Anmol Travel's premium services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gold text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gold/90 transition-premium shadow-2xl hover:scale-105 active:scale-95 group flex items-center justify-center gap-2"
              >
                Book Now
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="https://wa.me/918434493391"
                target="_blank"
                rel="noreferrer"
                className="bg-white/10 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/20 transition-premium flex items-center justify-center gap-3 group"
              >
                <MessageCircle className="w-6 h-6 text-[#25D366] group-hover:scale-110 transition-transform" />
                WhatsApp Now
              </a>
            </div>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 mt-20">
            {[
              { label: 'Happy Customers', value: '10K+', icon: Star },
              { label: 'Destinations', value: '500+', icon: Globe },
              { label: 'Tour Packages', value: '100+', icon: Navigation },
              { label: 'Years Exp.', value: '15+', icon: Award },
            ].map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="flex flex-col"
              >
                <span className="text-gold font-bold text-2xl md:text-3xl font-display">{stat.value}</span>
                <span className="text-white/60 text-xs md:text-sm uppercase tracking-widest font-semibold">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white/40 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const SectionHeading = ({ title, subtitle, light = false }: { title: string, subtitle: string, light?: boolean }) => (
  <div className="text-center mb-16 max-w-2xl mx-auto px-4">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("font-display font-extrabold text-3xl md:text-5xl mb-4", light ? "text-white" : "text-primary")}
    >
      {title}
    </motion.h2>
    <div className="w-24 h-1.5 bg-gold mx-auto mb-6 rounded-full"></div>
    <p className={cn("text-lg", light ? "text-white/70" : "text-slate-600")}>
      {subtitle}
    </p>
  </div>
);

const App = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 1000);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="relative">
      <Navbar />
      
      <main>
        <Hero />

        {/* Services Section */}
        <section id="services" className="py-24 bg-slate-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <SectionHeading 
              title="Exclusive Services" 
              subtitle="Comprehensive travel solutions tailored for your comfort and convenience." 
            />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service, i) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 group transition-premium"
                >
                  <div className="mb-6 p-4 bg-slate-50 w-fit rounded-2xl group-hover:bg-primary group-hover:text-white transition-premium">
                    {service.icon}
                  </div>
                  <h3 className="font-display font-bold text-xl mb-3 text-primary group-hover:text-primary/80">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Packages Section */}
        <section id="packages" className="py-24">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <SectionHeading 
              title="Popular Packages" 
              subtitle="Unforgettable journeys crafted to create lifetime memories." 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {packages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group relative h-[450px] rounded-[2.5rem] overflow-hidden shadow-2xl"
                >
                  <img 
                    src={pkg.image} 
                    alt={pkg.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent"></div>
                  
                  <div className="absolute top-6 right-6">
                    <span className="bg-gold text-white font-bold py-2 px-4 rounded-full text-sm shadow-lg backdrop-blur-md">
                      {pkg.price}
                    </span>
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 text-white/70 mb-2 text-sm">
                      <Clock className="w-4 h-4" />
                      <span>{pkg.duration}</span>
                      <span className="mx-2">•</span>
                      <MapPin className="w-4 h-4" />
                      <span>{pkg.location}</span>
                    </div>
                    <h3 className="font-display font-bold text-2xl text-white mb-6 pr-4">{pkg.title}</h3>
                    <button 
                      onClick={() => setInquiryModalOpen(true)}
                      className="w-full py-4 bg-white text-primary font-bold rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold hover:text-white"
                    >
                      Book Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-16 text-center">
              <button className="inline-flex items-center gap-2 font-bold text-primary hover:text-gold transition-colors text-lg">
                View All Packages <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-primary text-white relative overflow-hidden">
          {/* Subtle Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[100px] -ml-48 -mb-48"></div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <motion.h2 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="font-display font-extrabold text-4xl md:text-5xl mb-8 leading-tight"
                >
                  Why Travel With <br/> <span className="text-gold">Anmol Travel?</span>
                </motion.h2>
                <div className="space-y-8">
                  {[
                    { title: "Trusted Local Agency", desc: "Serving Deoghar and beyond with years of trust and reliability.", icon: ShieldCheck },
                    { title: "Affordable Pricing", desc: "Get the most competitive rates for all your travel requirements.", icon: CreditCard },
                    { title: "Fast Booking Support", desc: "No more waiting. Our streamlined process ensures instant confirmations.", icon: Clock },
                    { title: "24/7 Customer Help", desc: "Our support team is always ready to assist you during your journey.", icon: Headphones },
                  ].map((item, i) => (
                    <motion.div 
                      key={item.title}
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-6"
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-gold" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                        <p className="text-white/60 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              <div className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200" 
                    alt="Travel Lifestyle" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/20"></div>
                </motion.div>
                {/* Floating Card */}
                <motion.div 
                  className="absolute -bottom-8 -left-8 md:-left-12 bg-white p-6 rounded-3xl shadow-2xl z-20 max-w-[280px]"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                      <Star className="text-gold w-6 h-6 fill-current" />
                    </div>
                    <div>
                      <p className="text-primary font-bold text-2xl">4.9/5</p>
                      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Top Rated Agency</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm italic">"The most professional travel service provider in the region."</p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="space-y-4 pt-12">
                    <motion.img 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      src="https://images.unsplash.com/photo-1544735745-b463b39223bb?q=80&w=600" 
                      className="rounded-3xl h-64 w-full object-cover shadow-xl"
                      alt="Local Sight"
                      referrerPolicy="no-referrer"
                    />
                    <motion.img 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                      src="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?q=80&w=600" 
                      className="rounded-3xl h-80 w-full object-cover shadow-xl"
                      alt="Destination"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-4">
                    <motion.img 
                      initial={{ opacity: 0, y: -30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600" 
                      className="rounded-3xl h-80 w-full object-cover shadow-xl"
                      alt="Adventure"
                      referrerPolicy="no-referrer"
                    />
                    <motion.img 
                      initial={{ opacity: 0, y: -30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 }}
                      src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=600" 
                      className="rounded-3xl h-64 w-full object-cover shadow-xl"
                      alt="Travel Gear"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-gold font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Our Story</span>
                  <h2 className="font-display font-extrabold text-4xl md:text-5xl text-primary mb-8 leading-tight">Serving Travelers with <br/> Excellence in Deoghar</h2>
                  <p className="text-slate-600 text-lg leading-relaxed mb-6">
                    Founded with a passion for wanderlust, <strong>Anmol Travel</strong> has established itself as the leading travel agency in the heart of Deoghar. Located conveniently at Jalsar Road, we have been helping thousands of travelers plan their perfect journeys across India and abroad.
                  </p>
                  <p className="text-slate-600 text-lg leading-relaxed mb-8">
                    Whether you are seeking a spiritual darshan at Baba Baidyanath Temple, a corporate business trip, or a dreamy holiday with family, we provide end-to-end solutions including ticket bookings, car rentals, and customized tour packages.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                    {[
                      "15+ Years of Industry Expertise",
                      "Government Approved Agency",
                      "Personalized Tour Planners",
                      "Transparent & Fair Pricing"
                    ].map((tick) => (
                      <div key={tick} className="flex items-center gap-2">
                        <CheckCircle className="text-gold w-5 h-5 flex-shrink-0" />
                        <span className="font-semibold text-primary/80">{tick}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setInquiryModalOpen(true)} className="bg-primary text-white px-8 py-4 rounded-xl font-bold hover:bg-primary/90 transition-premium shadow-lg">
                    Contact Our Experts
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <SectionHeading 
              title="Customer Reviews" 
              subtitle="Listen to the experiences of our happy travelers." 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((test, i) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 relative group"
                >
                  <div className="flex gap-1 mb-6">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-gold fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-600 italic mb-8 leading-relaxed">"{test.text}"</p>
                  <div className="flex items-center gap-4">
                    <img src={test.image} alt={test.name} className="w-14 h-14 rounded-full border-2 border-gold/20" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-primary">{test.name}</h4>
                      <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold">Verified Traveler</p>
                    </div>
                  </div>
                  <div className="absolute top-10 right-10 opacity-10">
                    <MessageCircle className="w-12 h-12 text-primary" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="bg-primary rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
              <div className="lg:w-1/2 p-10 md:p-16 text-white">
                <h2 className="font-display font-extrabold text-4xl mb-8">Get In Touch</h2>
                <p className="text-white/60 mb-10 leading-relaxed text-lg">
                  Have a question or ready to book your next trip? Our team is standing by to help you plan the perfect journey.
                </p>
                
                <div className="space-y-8">
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="text-gold w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Our Location</h4>
                      <p className="text-white/60">Infront of Hotel Sharda Inn, Jalsar Rd, Shivganga Muhalla, Deoghar, Jharkhand 814112</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Phone className="text-gold w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Call Us Anywhere</h4>
                      <p className="text-white/60">084344 93391</p>
                      <p className="text-white/60">Available: 9:00 AM - 9:00 PM</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-6 items-start">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Mail className="text-gold w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-1">Email Support</h4>
                      <p className="text-white/60">info@anmoltravel.com</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12">
                  <a 
                    href="https://wa.me/918434493391" 
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-bold hover:bg-[#20bd5a] transition-premium shadow-lg"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Message on WhatsApp
                  </a>
                </div>
              </div>
              
              <div className="lg:w-1/2 min-h-[400px] relative">
                {/* Embed Placeholder/Iframe */}
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.545195232677!2d86.702!3d24.489!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDI5JzIwLjQiTiA4NsKwNDInMDcuMiJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true}
                  loading="lazy"
                  className="absolute inset-0 grayscale contrast-125 opacity-70"
                ></iframe>
                {/* Overlay for premium look */}
                <div className="absolute inset-0 bg-primary/20 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 pt-24 pb-12 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center">
                  <Plane className="text-white w-6 h-6" />
                </div>
                <span className="font-display font-bold text-2xl">Anmol <span className="text-gold">Travel</span></span>
              </div>
              <p className="text-white/50 leading-relaxed mb-8 pr-4">
                Your premier travel partner in Deoghar, dedicated to craft perfect journeys with a touch of premium service.
              </p>
              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter', 'linkedin'].map((social) => (
                  <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold transition-premium hover:scale-110">
                    <Globe className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8">Quick Links</h4>
              <ul className="space-y-4 text-white/50">
                <li><a href="#" className="hover:text-gold transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-gold transition-colors">Our Services</a></li>
                <li><a href="#packages" className="hover:text-gold transition-colors">Tour Packages</a></li>
                <li><a href="#about" className="hover:text-gold transition-colors">About Anmol Travel</a></li>
                <li><a href="#contact" className="hover:text-gold transition-colors">Contact Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8">Popular Services</h4>
              <ul className="space-y-4 text-white/50">
                <li><a href="#" className="hover:text-gold transition-colors">Flight Ticket Booking</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Train Ticket Reservation</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Spiritual Tour Packages</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">International Holidays</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Luxury Hotel Booking</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-8">Newsletter</h4>
              <p className="text-white/50 mb-6 font-light">Subscribe to get special offers and travel updates.</p>
              <form className="relative">
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-6 focus:outline-none focus:border-gold transition-premium"
                />
                <button className="absolute right-2 top-2 bg-gold text-white p-2 rounded-lg hover:scale-105 transition-transform">
                  <ArrowUp className="w-5 h-5 rotate-90" />
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-12 text-center text-white/40 text-sm font-light">
            <p>Copyright © 2026 Anmol Travel. All rights reserved.</p>
            <div className="flex justify-center gap-6 mt-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              onClick={scrollToTop}
              className="w-14 h-14 bg-white text-primary rounded-full shadow-2xl flex items-center justify-center hover:bg-gold hover:text-white transition-premium"
            >
              <ArrowUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>
        
        <a 
          href="tel:08434493391"
          className="w-14 h-14 bg-gold text-white rounded-full shadow-2xl flex items-center justify-center animate-bounce animate-float lg:hidden"
        >
          <Phone className="w-6 h-6" />
        </a>
        
        <a 
          href="https://wa.me/918434493391"
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
        >
          <MessageCircle className="w-7 h-7" />
        </a>
      </div>

      {/* Inquiry Modal */}
      <AnimatePresence>
        {inquiryModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInquiryModalOpen(false)}
              className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9 }}
              className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="bg-primary p-8 text-white relative">
                <button onClick={() => setInquiryModalOpen(false)} className="absolute top-6 right-6 text-white/60 hover:text-white">
                  <X className="w-6 h-6" />
                </button>
                <h3 className="font-display font-bold text-3xl mb-2">Book Your Trip</h3>
                <p className="text-white/60">Fill out the form and our experts will call you shortly.</p>
              </div>
              
              <form className="p-8 space-y-6" onSubmit={(e) => { e.preventDefault(); setInquiryModalOpen(false); alert('Registration Success! We will contact you soon.'); }}>
                <div>
                  <label className="block text-slate-700 font-bold mb-2">Full Name</label>
                  <input type="text" required placeholder="Ex: John Doe" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-6 focus:outline-none focus:border-gold transition-premium" />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-2">Phone Number</label>
                  <input type="tel" required placeholder="Ex: +91 0000 000000" className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-6 focus:outline-none focus:border-gold transition-premium" />
                </div>
                <div>
                  <label className="block text-slate-700 font-bold mb-2">Service Required</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-4 px-6 focus:outline-none focus:border-gold transition-premium">
                    <option>Flight Booking</option>
                    <option>Train Reservation</option>
                    <option>Domestic Holiday Package</option>
                    <option>International Holiday Package</option>
                    <option>Spiritual Tour</option>
                    <option>Car Rental</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-5 bg-gold text-white font-bold rounded-2xl hover:scale-105 active:scale-95 transition-premium shadow-xl">
                  Submit Inquiry
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Structured Data for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "TravelAgency",
          "name": "Anmol Travel",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Infront of Hotel Sharda Inn, Jalsar Rd, Shivganga Muhalla",
            "addressLocality": "Deoghar",
            "addressRegion": "Jharkhand",
            "postalCode": "814112",
            "addressCountry": "IN"
          },
          "telephone": "+91-84344-93391",
          "url": "https://anmoltravel.com",
          "logo": "https://yourwebsite.com/logo.png",
          "image": "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=600",
          "priceRange": "$$",
          "openingHours": "Mo-Su 09:00-21:00"
        })}
      </script>
    </div>
  );
};

export default App;
