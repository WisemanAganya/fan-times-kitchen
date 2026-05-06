import { motion } from 'motion/react';
import { Calendar, UtensilsCrossed, Ticket, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-1"></div>
          <div className="aurora-blob aurora-blob-2"></div>
        </div>
        <div className="absolute inset-0 z-0 scale-110">
          {/* Overlay for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40 z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80')] bg-cover bg-center opacity-60 grayscale-[0.5] mix-blend-overlay" />
          
          {/* animated particles or elements could go here */}
        </div>

        <div className="container mx-auto px-6 relative z-20 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="inline-flex items-center gap-3 px-6 py-2 glass-panel rounded-full mb-10"
          >
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-ping" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gold-200">Exclusive Grill Experiences</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-6xl sm:text-8xl md:text-[10rem] lg:text-[14rem] font-black text-white leading-[0.8] mb-12 tracking-tighter"
          >
            F.T <span className="text-gold-500 italic font-light block md:inline">KITCHEN</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-3xl mx-auto mb-16"
          >
            <p className="text-xl md:text-3xl font-light text-white/80 leading-tight mb-4">
              Great Food • Good Music • Awesome Vibes
            </p>
            <div className="flex items-center justify-center gap-4 text-gold-500 font-black uppercase tracking-[0.2em] text-xs">
              <span>Nyama Choma</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <span>Private Events</span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <span>Supper Clubs</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link to="/events" className="gold-gradient text-black px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-[0_20px_50px_rgba(212,175,55,0.3)]">
              Secure a Pass
            </Link>
            <Link to="/bookings" className="glass-panel text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
              Private Events
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/40">
           <span className="text-[9px] uppercase tracking-widest font-black">Explore The Craft</span>
           <div className="w-px h-16 bg-gradient-to-t from-gold-500 to-transparent" />
        </div>
      </section>

      {/* Info Section - Kenyan Context Highlighting */}
      <section className="bg-black py-32 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
        
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <span className="text-gold-500 font-black uppercase tracking-[0.3em] text-xs mb-6 block">Our Home in Langata</span>
              <h2 className="font-serif text-6xl font-black text-white leading-none mb-8">
                Just A Bar <br />
                <span className="text-gold-500 italic font-light">Offroad Langata</span>
              </h2>
              <p className="text-xl text-white/60 font-light leading-relaxed mb-12">
                Located opposite Freedom Heights Mall, we bring the ultimate vibe to the heart of Nairobi. Ample parking, great company, and the best Nyama Choma in the city.
              </p>
              
              <div className="space-y-6">
                 <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-gold-500/50 transition-all">
                    <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-500">
                       <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-white font-bold mb-1">Visit Us</h4>
                       <p className="text-white/40 text-sm">Opposite Freedom Heights Mall, Langata</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 group hover:border-gold-500/50 transition-all">
                    <div className="w-14 h-14 rounded-2xl bg-gold-500/10 flex items-center justify-center text-gold-500">
                       <Phone className="w-6 h-6" />
                    </div>
                    <div>
                       <h4 className="text-white font-bold mb-1">RSVP / Contact</h4>
                       <p className="text-white/40 text-sm">0720 818 383</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/5] bg-neutral-900 rounded-[3rem] overflow-hidden relative group">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                  alt="Grill Vibe"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-12 left-12 right-12">
                   <div className="glass-panel p-8 rounded-3xl">
                      <p className="text-gold-500 text-[10px] font-black uppercase tracking-widest mb-2">Signature Experience</p>
                      <h4 className="text-white text-2xl font-serif font-black">Live Flame Grill</h4>
                   </div>
                </div>
              </div>
              
              {/* Floating Element */}
              <div className="absolute -top-6 -right-6 md:-top-12 md:-right-12 w-32 h-32 md:w-48 md:h-48 gold-gradient rounded-full flex items-center justify-center text-center p-4 md:p-6 shadow-2xl rotate-12 flex">
                 <p className="text-black font-black text-[10px] md:text-xs uppercase tracking-tighter leading-tight">
                    Every Sat <br />
                    <span className="text-xl md:text-2xl font-serif">Feb 28</span> <br />
                    3PM Til Late
                 </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="aurora-bg">
          <div className="aurora-blob aurora-blob-1" style={{ animationDelay: '-3s' }}></div>
          <div className="aurora-blob aurora-blob-2" style={{ animationDelay: '-7s' }}></div>
        </div>
        <div className="container mx-auto px-6 max-w-7xl relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
           <ServiceCard 
             icon={<UtensilsCrossed className="w-8 h-8" />}
             title="The Menu"
             desc="From classic Nyama Choma to contemporary fusion dishes. Quality ingredients, expertly prepared."
           />
           <ServiceCard 
             icon={<Calendar className="w-8 h-8" />}
             title="Private Events"
             desc="Transform your special occasions. We handle everything from the grill to the vibes."
           />
           <ServiceCard 
             icon={<Ticket className="w-8 h-8" />}
             title="Tickets"
             desc="Secure your entry to our exclusive Saturday sessions. Smooth, digital, hassle-free."
           />
        </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, desc }: any) {
  return (
    <motion.div 
      whileHover={{ y: -15 }}
      className="glass-card p-12 group hover:bg-black/60 transition-all duration-500"
    >
      <div className="w-16 h-16 bg-gold-500/10 rounded-2xl flex items-center justify-center mb-8 text-gold-500 group-hover:bg-gold-500 group-hover:text-black transition-all">
        {icon}
      </div>
      <h3 className="font-serif text-3xl font-black text-white mb-6 tracking-tight">{title}</h3>
      <p className="text-white/60 leading-relaxed font-light">{desc}</p>
      
      <div className="mt-12 overflow-hidden h-1">
         <div className="w-full h-full bg-black/5 group-hover:bg-white/10">
            <div className="w-0 group-hover:w-full h-full bg-gold-500 transition-all duration-700" />
         </div>
      </div>
    </motion.div>
  );
}
