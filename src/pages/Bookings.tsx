import { useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { motion } from 'motion/react';
import { Calendar, Users, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../components/AuthProvider';

export default function Bookings() {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    date: '',
    guests: 1,
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { user, signIn } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      await signIn();
      return;
    }

    setSubmitting(true);
    try {
      const bookingData = {
        ...formData,
        status: 'pending',
        totalPrice: 0 // Will be set by admin
      };

      await addDoc(collection(db, 'bookings'), bookingData);
      setSubmitted(true);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'bookings');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-8" />
          <h1 className="font-serif text-4xl font-black text-black mb-4">Booking Submitted</h1>
          <p className="text-black/60 mb-8">
            Thank you for your interest in a private event at F.T Kitchen. We'll review your request and get back to you within 24 hours.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="bg-black text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-gold-500 hover:text-black transition-all"
          >
            Make Another Booking
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <header className="text-center mb-16">
          <span className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">Private Events</span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-black mb-6 tracking-tighter">
            Book Your <span className="text-gold-500 italic font-light">Experience</span>
          </h1>
          <p className="text-black/50 max-w-2xl mx-auto text-xl font-light leading-relaxed">
            From intimate dinner parties to corporate gatherings, let us create an unforgettable culinary experience tailored to your needs.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black rounded-[3rem] p-8 md:p-12 text-white"
          >
            <h2 className="font-serif text-3xl font-black mb-8 tracking-tighter">Request a Booking</h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gold-500 mb-3">Full Name</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="Your full name"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gold-500 mb-3">Email Address</label>
                <input
                  type="email"
                  name="customerEmail"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gold-500 mb-3">Preferred Date</label>
                <input
                  type="datetime-local"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gold-500 mb-3">Number of Guests</label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:border-gold-500 focus:outline-none transition-colors"
                >
                  {Array.from({ length: 50 }, (_, i) => i + 1).map(num => (
                    <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gold-500 mb-3">Special Requests</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your event, dietary requirements, or any special arrangements..."
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gold-500 text-black px-8 py-5 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-gold-600 disabled:opacity-50 transition-all"
              >
                {submitting ? 'Submitting...' : 'Submit Booking Request'}
              </button>
            </form>
          </motion.div>

          {/* Info Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="bg-black/5 border border-black/10 rounded-[3rem] p-8">
              <Calendar className="w-8 h-8 text-gold-500 mb-4" />
              <h3 className="font-serif text-2xl font-black text-black mb-3">Flexible Scheduling</h3>
              <p className="text-black/60 font-light leading-relaxed">
                We accommodate various event types from intimate gatherings to large celebrations, with flexible timing to suit your needs.
              </p>
            </div>

            <div className="bg-black/5 border border-black/10 rounded-[3rem] p-8">
              <Users className="w-8 h-8 text-gold-500 mb-4" />
              <h3 className="font-serif text-2xl font-black text-black mb-3">Customized Experience</h3>
              <p className="text-black/60 font-light leading-relaxed">
                Our team works with you to create a personalized menu and atmosphere that perfectly matches your vision and preferences.
              </p>
            </div>

            <div className="bg-black/5 border border-black/10 rounded-[3rem] p-8">
              <MessageSquare className="w-8 h-8 text-gold-500 mb-4" />
              <h3 className="font-serif text-2xl font-black text-black mb-3">Dedicated Support</h3>
              <p className="text-black/60 font-light leading-relaxed">
                From initial planning to execution, our experienced team provides full support to ensure your event is a complete success.
              </p>
            </div>

            <div className="bg-gold-500/10 border border-gold-500/20 rounded-[3rem] p-8">
              <AlertCircle className="w-8 h-8 text-gold-500 mb-4" />
              <h3 className="font-serif text-2xl font-black text-black mb-3">Response Time</h3>
              <p className="text-black/80 font-light leading-relaxed">
                We typically respond to booking requests within 24 hours. For urgent matters, please call us directly at 0720 818 383.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}