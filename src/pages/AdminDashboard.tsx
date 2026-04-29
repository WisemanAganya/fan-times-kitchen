import { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, getDocs, query, orderBy, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { Sale, Booking, Ticket, Event, Menu, Recipe, BlogPost } from '../types';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, AreaChart, Area } from 'recharts';
import { TrendingUp, Users, DollarSign, Calendar, ArrowUpRight, ArrowDownRight, CheckCircle, Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';

type TabType = 'overview' | 'events' | 'bookings' | 'menus' | 'blog';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [sales, setSales] = useState<Sale[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [menus, setMenus] = useState<Menu[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [newEvent, setNewEvent] = useState<Partial<Event>>({});
  const [newMenu, setNewMenu] = useState<Partial<Menu>>({});
  const [newRecipe, setNewRecipe] = useState<Partial<Recipe>>({});
  const [newBlogPost, setNewBlogPost] = useState<Partial<BlogPost>>({});
  const [editingItem, setEditingItem] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [salesSnap, bookingsSnap, ticketsSnap, eventsSnap, menusSnap, recipesSnap, blogSnap] = await Promise.all([
          getDocs(collection(db, 'sales')),
          getDocs(collection(db, 'bookings')),
          getDocs(collection(db, 'tickets')),
          getDocs(collection(db, 'events')),
          getDocs(collection(db, 'menus')),
          getDocs(collection(db, 'recipes')),
          getDocs(query(collection(db, 'blogPosts'), orderBy('date', 'desc')))
        ]);

        setSales(salesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Sale)));
        setBookings(bookingsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking)));
        setTickets(ticketsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Ticket)));
        setEvents(eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event)));
        setMenus(menusSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Menu)));
        setRecipes(recipesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe)));
        setBlogPosts(blogSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'admin_data');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Management functions
  const createEvent = async () => {
    try {
      await addDoc(collection(db, 'events'), { ...newEvent, soldTickets: 0 });
      setNewEvent({});
      // Refresh events
      const eventsSnap = await getDocs(collection(db, 'events'));
      setEvents(eventsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Event)));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'events');
    }
  };

  const updateBookingStatus = async (bookingId: string, status: Booking['status']) => {
    try {
      await updateDoc(doc(db, 'bookings', bookingId), { status });
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status } : b));
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'bookings');
    }
  };

  const createMenu = async () => {
    try {
      await addDoc(collection(db, 'menus'), newMenu);
      setNewMenu({});
      const menusSnap = await getDocs(collection(db, 'menus'));
      setMenus(menusSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Menu)));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'menus');
    }
  };

  const createBlogPost = async () => {
    try {
      await addDoc(collection(db, 'blogPosts'), { ...newBlogPost, date: new Date().toISOString() });
      setNewBlogPost({});
      const blogSnap = await getDocs(query(collection(db, 'blogPosts'), orderBy('date', 'desc')));
      setBlogPosts(blogSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'blogPosts');
    }
  };
  
  // Chart Data preparation
  const last6Months = eachMonthOfInterval({
    start: subMonths(new Date(), 5),
    end: new Date(),
  });

  const chartData = last6Months.map(month => {
    const monthStr = format(month, 'MMM');
    const start = startOfMonth(month);
    const end = endOfMonth(month);
    
    const monthSales = sales.filter(s => {
      const d = new Date(s.date);
      return d >= start && d <= end;
    });

    return {
      name: monthStr,
      revenue: monthSales.reduce((acc, s) => acc + s.amount, 0),
      profit: monthSales.reduce((acc, s) => acc + s.amount, 0) * 0.45
    };
  });

  if (loading) {
     return (
       <div className="min-h-screen bg-black flex flex-col items-center justify-center">
         <div className="w-16 h-16 border-4 border-gold-500/10 border-t-gold-500 rounded-full animate-spin mb-8" />
         <p className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px]">Accessing Intelligence Suite</p>
       </div>
     );
  }

  return (
    <div className="min-h-screen bg-black text-white p-8 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-gold-500/5 rounded-full blur-[150px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-gold-500/5 rounded-full blur-[120px] -ml-40 -mb-40" />

      <div className="container mx-auto max-w-7xl relative z-10">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div>
            <span className="text-gold-500 font-black uppercase tracking-[0.4em] text-[9px] mb-4 block">Command Center</span>
            <h1 className="font-serif text-5xl font-black text-white tracking-tighter">Business <br /> <span className="text-gold-500 italic font-light">Intelligence</span></h1>
          </div>
          <div className="flex gap-4">
             <div className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
                <p className="text-[10px] font-black text-white/30 uppercase tracking-widest mb-1">Global Status</p>
                <div className="flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   <span className="text-xs font-black text-white uppercase tracking-widest">Systems Nominal</span>
                </div>
             </div>
          </div>
        </header>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: TrendingUp },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'bookings', label: 'Bookings', icon: Users },
            { id: 'menus', label: 'Menus', icon: CheckCircle },
            { id: 'blog', label: 'Blog', icon: DollarSign }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as TabType)}
              className={`px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs whitespace-nowrap transition-all ${
                activeTab === id
                  ? 'bg-gold-500 text-black shadow-lg'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4 inline mr-2" />
              {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              <StatCard 
                title="Gross Revenue" 
                value={`KES ${totalRevenue.toLocaleString()}`} 
                icon={<DollarSign className="w-5 h-5 shadow-[0_0_10px_rgba(212,175,55,0.5)]" />}
                trend="+12.5%"
                trendUp={true}
              />
              <StatCard 
                title="Operational Profit" 
                value={`KES ${totalProfit.toLocaleString()}`} 
                icon={<TrendingUp className="w-5 h-5" />}
                trend="+8.2%"
                trendUp={true}
              />
              <StatCard 
                title="Event Capacity" 
                value={tickets.length.toString()} 
                icon={<Users className="w-5 h-5" />}
                trend="+24"
                trendUp={true}
              />
              <StatCard 
                title="Active Sessions" 
                value={activeEvents.toString()} 
                icon={<Calendar className="w-5 h-5" />}
                trend="-2"
                trendUp={false}
              />
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-[2fr,1fr] gap-8 mb-16">
              <div className="premium-card bg-[#111] p-12 overflow-hidden relative">
                <div className="flex justify-between items-start mb-12">
                   <div>
                      <h3 className="font-serif text-3xl font-black text-white mb-2 tracking-tighter italic">Growth Trajectory</h3>
                      <p className="text-white/30 text-xs font-bold uppercase tracking-widest">Revenue vs Net Profit (Last 6 Months)</p>
                   </div>
                   <div className="flex gap-6">
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-gold-500" />
                         <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Revenue</span>
                      </div>
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-white/20" />
                         <span className="text-[9px] font-black text-white/40 uppercase tracking-widest">Profit</span>
                      </div>
                   </div>
                </div>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorRevDashboard" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2}/>
                          <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#000', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '24px', padding: '16px' }}
                        itemStyle={{ color: '#D4AF37', fontWeight: 'bold' }}
                        labelStyle={{ color: '#fff', fontSize: '10px', textTransform: 'uppercase', marginBottom: '8px' }}
                      />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: '10px', fontWeight: 'bold' }} dy={10} />
                      <YAxis hide />
                      <Area type="monotone" dataKey="revenue" stroke="#D4AF37" fillOpacity={1} fill="url(#colorRevDashboard)" strokeWidth={4} />
                      <Area type="monotone" dataKey="profit" stroke="rgba(255,255,255,0.1)" fillOpacity={1} fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="premium-card bg-[#111] p-12 overflow-hidden">
                <h3 className="font-serif text-3xl font-black text-white mb-12 tracking-tighter italic">Bookings</h3>
                <div className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                       <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: '10px', fontWeight: 'bold' }} />
                       <YAxis hide />
                       <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '24px' }} />
                       <Bar dataKey="revenue" fill="#D4AF37" radius={[12, 12, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'events' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-4xl font-black text-white tracking-tighter">Manage Events</h2>
              <button
                onClick={() => setEditingItem('new-event')}
                className="gold-gradient text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all"
              >
                <Plus className="w-4 h-4 inline mr-2" />
                New Event
              </button>
            </div>

            {editingItem === 'new-event' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#111] p-8 rounded-3xl border border-white/10"
              >
                <h3 className="font-serif text-2xl font-black text-white mb-6">Create New Event</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Event Title"
                    value={newEvent.title || ''}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="datetime-local"
                    value={newEvent.date || ''}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={newEvent.location || ''}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, location: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="number"
                    placeholder="Ticket Price"
                    value={newEvent.ticketPrice || ''}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, ticketPrice: Number(e.target.value) }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="number"
                    placeholder="Total Tickets"
                    value={newEvent.totalTickets || ''}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, totalTickets: Number(e.target.value) }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <textarea
                    placeholder="Description"
                    value={newEvent.description || ''}
                    onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 md:col-span-2"
                    rows={3}
                  />
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={createEvent}
                    className="gold-gradient text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm"
                  >
                    <Save className="w-4 h-4 inline mr-2" />
                    Create Event
                  </button>
                  <button
                    onClick={() => setEditingItem(null)}
                    className="bg-white/10 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm"
                  >
                    <X className="w-4 h-4 inline mr-2" />
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            <div className="grid gap-6">
              {events.map(event => (
                <div key={event.id} className="bg-[#111] p-6 rounded-3xl border border-white/5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-black text-white">{event.title}</h3>
                      <p className="text-white/60 text-sm">{format(new Date(event.date), 'PPP')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold-500 font-serif text-xl font-black">KES {event.ticketPrice}</p>
                      <p className="text-white/40 text-xs">{event.soldTickets}/{event.totalTickets} sold</p>
                    </div>
                  </div>
                  <p className="text-white/60 mb-4">{event.description}</p>
                  <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest ${
                      event.status === 'upcoming' ? 'bg-green-500/20 text-green-400' :
                      event.status === 'past' ? 'bg-gray-500/20 text-gray-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-black text-white tracking-tighter">Manage Bookings</h2>
            <div className="grid gap-6">
              {bookings.map(booking => (
                <div key={booking.id} className="bg-[#111] p-6 rounded-3xl border border-white/5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-black text-white">{booking.customerName}</h3>
                      <p className="text-white/60 text-sm">{booking.customerEmail}</p>
                      <p className="text-white/60 text-sm">{format(new Date(booking.date), 'PPP')} • {booking.guests} guests</p>
                    </div>
                    <div className="flex gap-2">
                      <select
                        value={booking.status}
                        onChange={(e) => updateBookingStatus(booking.id, e.target.value as Booking['status'])}
                        className="bg-white/5 border border-white/10 rounded-xl px-3 py-1 text-white text-xs"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                  </div>
                  {booking.notes && <p className="text-white/60 mb-4">{booking.notes}</p>}
                  {booking.totalPrice > 0 && (
                    <p className="text-gold-500 font-serif text-xl font-black">KES {booking.totalPrice}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'menus' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-4xl font-black text-white tracking-tighter">Manage Menus</h2>
              <button
                onClick={() => setEditingItem('new-menu')}
                className="gold-gradient text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all"
              >
                <Plus className="w-4 h-4 inline mr-2" />
                New Menu
              </button>
            </div>

            {editingItem === 'new-menu' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#111] p-8 rounded-3xl border border-white/10"
              >
                <h3 className="font-serif text-2xl font-black text-white mb-6">Create New Menu</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Menu Name"
                    value={newMenu.name || ''}
                    onChange={(e) => setNewMenu(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="text"
                    placeholder="Category"
                    value={newMenu.category || ''}
                    onChange={(e) => setNewMenu(prev => ({ ...prev, category: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="number"
                    placeholder="Price (optional)"
                    value={newMenu.price || ''}
                    onChange={(e) => setNewMenu(prev => ({ ...prev, price: Number(e.target.value) }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <textarea
                    placeholder="Description"
                    value={newMenu.description || ''}
                    onChange={(e) => setNewMenu(prev => ({ ...prev, description: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 md:col-span-2"
                    rows={3}
                  />
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={createMenu}
                    className="gold-gradient text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm"
                  >
                    <Save className="w-4 h-4 inline mr-2" />
                    Create Menu
                  </button>
                  <button
                    onClick={() => setEditingItem(null)}
                    className="bg-white/10 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm"
                  >
                    <X className="w-4 h-4 inline mr-2" />
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            <div className="grid gap-6">
              {menus.map(menu => (
                <div key={menu.id} className="bg-[#111] p-6 rounded-3xl border border-white/5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-black text-white">{menu.name}</h3>
                      <p className="text-gold-500 text-sm font-bold uppercase tracking-widest">{menu.category}</p>
                    </div>
                    {menu.price && (
                      <p className="text-gold-500 font-serif text-xl font-black">KES {menu.price}</p>
                    )}
                  </div>
                  <p className="text-white/60">{menu.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center">
              <h2 className="font-serif text-4xl font-black text-white tracking-tighter">Manage Blog</h2>
              <button
                onClick={() => setEditingItem('new-blog')}
                className="gold-gradient text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm hover:scale-105 transition-all"
              >
                <Plus className="w-4 h-4 inline mr-2" />
                New Post
              </button>
            </div>

            {editingItem === 'new-blog' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[#111] p-8 rounded-3xl border border-white/10"
              >
                <h3 className="font-serif text-2xl font-black text-white mb-6">Create New Blog Post</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Post Title"
                    value={newBlogPost.title || ''}
                    onChange={(e) => setNewBlogPost(prev => ({ ...prev, title: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="text"
                    placeholder="Author"
                    value={newBlogPost.author || ''}
                    onChange={(e) => setNewBlogPost(prev => ({ ...prev, author: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30"
                  />
                  <input
                    type="text"
                    placeholder="Tags (comma separated)"
                    value={newBlogPost.tags?.join(', ') || ''}
                    onChange={(e) => setNewBlogPost(prev => ({ ...prev, tags: e.target.value.split(',').map(t => t.trim()) }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 md:col-span-2"
                  />
                  <textarea
                    placeholder="Post Content (Markdown supported)"
                    value={newBlogPost.content || ''}
                    onChange={(e) => setNewBlogPost(prev => ({ ...prev, content: e.target.value }))}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 md:col-span-2"
                    rows={8}
                  />
                </div>
                <div className="flex gap-4 mt-6">
                  <button
                    onClick={createBlogPost}
                    className="gold-gradient text-black px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm"
                  >
                    <Save className="w-4 h-4 inline mr-2" />
                    Publish Post
                  </button>
                  <button
                    onClick={() => setEditingItem(null)}
                    className="bg-white/10 text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-sm"
                  >
                    <X className="w-4 h-4 inline mr-2" />
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}

            <div className="grid gap-6">
              {blogPosts.map(post => (
                <div key={post.id} className="bg-[#111] p-6 rounded-3xl border border-white/5">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-serif text-2xl font-black text-white">{post.title}</h3>
                      <p className="text-white/60 text-sm">By {post.author} • {format(new Date(post.date), 'PPP')}</p>
                    </div>
                  </div>
                  <p className="text-white/60 mb-4 line-clamp-3">{post.content}</p>
                  <div className="flex gap-2">
                    {post.tags?.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-white/10 text-white/80 text-xs font-bold uppercase tracking-widest rounded-full">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, trend, trendUp }: any) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="premium-card bg-[#111] p-10 border-white/5"
    >
      <div className="flex justify-between items-start mb-8">
        <div className="w-12 h-12 bg-gold-500 text-black rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-tighter ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
          {trend}
          {trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        </div>
      </div>
      <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">{title}</p>
      <h4 className="text-3xl font-serif font-black text-white tracking-tight leading-none italic">{value}</h4>
    </motion.div>
  );
}
