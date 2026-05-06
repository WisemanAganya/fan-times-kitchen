import { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType, auth } from '../lib/firebase';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { Ticket, Booking } from '../types';
import { motion } from 'motion/react';
import { Ticket as TicketIcon, Calendar, User, Mail, Clock, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';
import { format } from 'date-fns';

export default function Profile() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    async function fetchUserData() {
      if (!user) return;

      try {
        const ticketsSnap = await getDocs(query(collection(db, 'tickets'), where('userId', '==', user.uid)));
        const bookingsSnap = await getDocs(query(collection(db, 'bookings'), where('customerEmail', '==', user.email)));

        setTickets(ticketsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ticket)));
        setBookings(bookingsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking)));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'user_data');
      } finally {
        setLoading(false);
      }
    }
    fetchUserData();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-gold-500/10 border-t-gold-500 rounded-full animate-spin mb-8" />
        <p className="text-black font-black uppercase tracking-[0.4em] text-[10px]">Loading Profile</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <header className="mb-12 md:mb-16">
          <span className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Your Account</span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-black mb-6 tracking-tighter">
            Welcome Back, <span className="text-gold-500 italic font-light">{user?.displayName || 'Guest'}</span>
          </h1>
        </header>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <div className="bg-black rounded-[3rem] p-8 text-white lg:sticky lg:top-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center">
                  <User className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-black tracking-tight">{user?.displayName}</h3>
                  <p className="text-white/60 text-sm">Customer</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="w-4 h-4 text-gold-500" />
                  <span className="text-white/80">{user?.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-gold-500" />
                  <span className="text-white/80">Member since {user?.metadata?.creationTime ? format(new Date(user.metadata.creationTime), 'MMMM yyyy') : 'Recently'}</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-serif font-black text-gold-500">{tickets.length}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Active Passes</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-serif font-black text-gold-500">{bookings.length}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Bookings</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tickets & Bookings */}
          <div className="lg:col-span-2 space-y-12">
            {/* Active Tickets */}
            <section>
              <h2 className="font-serif text-4xl font-black text-black mb-8 tracking-tighter flex items-center gap-4">
                <TicketIcon className="w-8 h-8 text-gold-500" />
                Your Event Passes
              </h2>

              {tickets.length === 0 ? (
                <div className="bg-black/5 border border-black/10 rounded-[2rem] p-12 text-center">
                  <TicketIcon className="w-16 h-16 text-black/10 mx-auto mb-4" />
                  <p className="text-black/40 font-bold uppercase tracking-widest text-sm">No active passes yet</p>
                  <p className="text-black/20 text-xs mt-2">Visit our events page to secure your spot</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {tickets.map(ticket => (
                    <motion.div
                      key={ticket.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-black text-white rounded-[2rem] p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center">
                          <CheckCircle className="w-6 h-6 text-black" />
                        </div>
                        <div>
                          <p className="font-serif text-xl font-black tracking-tight">Event Ticket</p>
                          <p className="text-white/60 text-sm">Purchased {format(new Date(ticket.purchaseDate), 'MMM dd, yyyy')}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-gold-500 font-serif text-2xl font-black">KES {ticket.price}</p>
                        <p className="text-white/40 text-xs uppercase tracking-widest">{ticket.status}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </section>

            {/* Bookings */}
            <section>
              <h2 className="font-serif text-4xl font-black text-black mb-8 tracking-tighter flex items-center gap-4">
                <Calendar className="w-8 h-8 text-gold-500" />
                Your Bookings
              </h2>

              {bookings.length === 0 ? (
                <div className="bg-black/5 border border-black/10 rounded-[2rem] p-12 text-center">
                  <Calendar className="w-16 h-16 text-black/10 mx-auto mb-4" />
                  <p className="text-black/40 font-bold uppercase tracking-widest text-sm">No bookings yet</p>
                  <p className="text-black/20 text-xs mt-2">Request a private event booking</p>
                </div>
              ) : (
                <div className="grid gap-6">
                  {bookings.map(booking => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-black text-white rounded-[2rem] p-8"
                    >
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className="font-serif text-2xl font-black tracking-tight mb-2">Private Event</h3>
                          <div className="flex items-center gap-4 text-sm text-white/60">
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-gold-500" />
                              {format(new Date(booking.date), 'MMM dd, yyyy • h:mm a')}
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-gold-500" />
                              {booking.guests} guests
                            </div>
                          </div>
                        </div>
                        <div className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${
                          booking.status === 'confirmed' ? 'bg-green-500/20 text-green-400' :
                          booking.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' :
                          booking.status === 'completed' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {booking.status}
                        </div>
                      </div>

                      {booking.notes && (
                        <div className="bg-white/5 rounded-xl p-4 mb-4">
                          <p className="text-white/80 text-sm">{booking.notes}</p>
                        </div>
                      )}

                      {booking.totalPrice > 0 && (
                        <div className="flex justify-end">
                          <p className="text-gold-500 font-serif text-xl font-black">KES {booking.totalPrice}</p>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}