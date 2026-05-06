import { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType, auth } from '../lib/firebase';
import { collection, getDocs, addDoc, query, where, doc, updateDoc, increment } from 'firebase/firestore';
import { Event, Ticket } from '../types';
import { motion } from 'motion/react';
import { MapPin, Calendar, Clock, Ticket as TicketIcon, CheckCircle, AlertCircle, ChefHat, Users } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';
import { format } from 'date-fns';

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [userTickets, setUserTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState<string | null>(null);
  const { user, signIn } = useAuth();

  useEffect(() => {
    async function fetchData() {
      try {
        const eventsSnap = await getDocs(collection(db, 'events'));
        const eventsData = eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event));
        setEvents(eventsData);

        if (auth.currentUser) {
          const ticketsSnap = await getDocs(query(collection(db, 'tickets'), where('userId', '==', auth.currentUser.uid)));
          const ticketsData = ticketsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ticket));
          setUserTickets(ticketsData);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'events');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [user]);

  const buyTicket = async (event: Event) => {
    if (!user) {
      await signIn();
      return;
    }

    setPurchasing(event.id);
    try {
      const newTicket: Omit<Ticket, 'id'> = {
        eventId: event.id,
        userId: user.uid,
        purchaseDate: new Date().toISOString(),
        price: event.ticketPrice,
        status: 'valid'
      };
      
      // Create ticket
      const ticketDocRef = await addDoc(collection(db, 'tickets'), newTicket);
      
      // Update event sold tickets count
      const eventRef = doc(db, 'events', event.id);
      await updateDoc(eventRef, {
        soldTickets: increment(1)
      });
      
      // Create sales record
      const saleData = {
        amount: event.ticketPrice,
        type: 'ticket' as const,
        referenceId: ticketDocRef.id,
        date: new Date().toISOString(),
        description: `Ticket purchase for ${event.title}`
      };
      await addDoc(collection(db, 'sales'), saleData);
      
      // Update local state
      setUserTickets(prev => [...prev, { id: ticketDocRef.id, ...newTicket }]);
      setEvents(prev => prev.map(e => 
        e.id === event.id ? { ...e, soldTickets: e.soldTickets + 1 } : e
      ));
      
      alert('Ticket purchased successfully!');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'tickets');
    } finally {
      setPurchasing(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-gold-500/10 border-t-gold-500 rounded-full animate-spin mb-8" />
        <p className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px]">Preparing the Calendar</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-24 px-6 overflow-hidden">
      <div className="container mx-auto max-w-7xl relative">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-gold-500/5 rounded-full blur-[120px] -mr-40 -mt-40 animate-pulse" />

        <header className="mb-24 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <span className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px] mb-6 block">Exclusive Access</span>
              <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl font-black text-white leading-[0.8] tracking-tighter mb-8">
                The <span className="text-gold-500 italic font-light">Calendar</span>
              </h1>
              <p className="text-xl text-white/50 font-light leading-relaxed">
                From live flame grills to intimate supper clubs. Secure your pass to the most exclusive culinary gatherings in Nairobi.
              </p>
            </div>
            {user && userTickets.length > 0 && (
              <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl flex items-center gap-6">
                <TicketIcon className="w-10 h-10 text-gold-500" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30">Your Collection</p>
                  <p className="text-xl font-serif font-black">{userTickets.length} ACTIVE PASSES</p>
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-12 relative z-10">
          {events.length === 0 && (
            <div className="col-span-full py-40 text-center bg-white/5 rounded-[4rem] border border-dashed border-white/10">
               <Calendar className="w-20 h-20 text-white/5 mx-auto mb-6" />
               <p className="text-white/20 font-black uppercase tracking-[0.3em]">The kitchen is preparing the next season</p>
            </div>
          )}
          
          {events.map((event) => {
            const hasTicket = userTickets.some(t => t.eventId === event.id);
            const isSoldOut = event.soldTickets >= event.totalTickets;

            return (
              <motion.div
                key={event.id}
                whileHover={{ y: -10 }}
                className="group relative bg-[#111] rounded-[3rem] p-8 md:p-12 border border-white/5 overflow-hidden transition-all duration-500 hover:border-gold-500/30"
              >
                {/* Background Accents */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-bl-[150px] group-hover:bg-gold-500/10 transition-colors" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-12">
                    <div className="bg-gold-500 text-black px-6 py-4 rounded-2xl shadow-xl shadow-gold-500/20">
                       <p className="text-[10px] font-black uppercase tracking-tighter leading-none mb-1">
                         {format(new Date(event.date), 'MMM')}
                       </p>
                       <p className="text-4xl font-serif font-black leading-none">
                         {format(new Date(event.date), 'dd')}
                       </p>
                    </div>
                    <div className="text-right">
                       <p className="text-gold-500 text-[10px] font-black uppercase tracking-widest mb-1">{event.status}</p>
                       <div className="flex items-center justify-end gap-2 text-white/40">
                          <MapPin className="w-3 h-3" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">{event.location}</span>
                       </div>
                    </div>
                  </div>

                  <h3 className="font-serif text-3xl md:text-5xl font-black text-white mb-6 tracking-tighter leading-none group-hover:text-gold-200 transition-colors">
                    {event.title}
                  </h3>
                  
                  <p className="text-white/40 text-lg font-light leading-relaxed mb-10 line-clamp-3">
                    {event.description}
                  </p>

                  <div className="space-y-3 mb-10 opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">
                       <Clock className="w-4 h-4 text-gold-500" />
                       {format(new Date(event.date), 'h:mm a')}
                    </div>
                    <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest">
                       <Users className="w-4 h-4 text-gold-500" />
                       {event.totalTickets - event.soldTickets} PASSES REMAINING
                    </div>
                  </div>

                  <div className="mt-auto pt-10 border-t border-white/5 flex items-center justify-between">
                    <div>
                       <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Access Pass</p>
                       <p className="text-3xl font-serif font-black text-gold-500">KES {event.ticketPrice}</p>
                    </div>

                    {hasTicket ? (
                      <div className="bg-white/10 text-white border border-white/10 px-10 py-5 rounded-2xl flex items-center gap-3 font-black text-xs uppercase tracking-widest">
                        <CheckCircle className="w-4 h-4 text-gold-500" />
                        Ticketed
                      </div>
                    ) : isSoldOut ? (
                      <div className="bg-white/5 text-white/20 px-10 py-5 rounded-2xl flex items-center gap-3 font-black text-xs uppercase tracking-widest">
                        <AlertCircle className="w-4 h-4" />
                        Closed
                      </div>
                    ) : (
                      <button
                        onClick={() => buyTicket(event)}
                        disabled={purchasing === event.id}
                        className="bg-white text-black px-10 py-5 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-gold-500 hover:scale-105 active:scale-95 shadow-[0_10px_30px_rgba(255,255,255,0.1)] transition-all disabled:opacity-50"
                      >
                        {purchasing === event.id ? 'Securing...' : 'Secure Pass'}
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  );
}
