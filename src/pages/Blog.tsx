import { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { BlogPost } from '../types';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';
import { BookOpen, User, Calendar as CalendarIcon, Tag, Share2 } from 'lucide-react';

export default function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const postsSnap = await getDocs(query(collection(db, 'blogPosts'), orderBy('date', 'desc')));
        setPosts(postsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost)));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'blogPosts');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="w-16 h-16 border-4 border-gold-500/10 border-t-gold-500 rounded-full animate-spin mb-8" />
        <p className="text-black font-black uppercase tracking-[0.4em] text-[10px]">Gathering Stories</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <header className="mb-24 text-center">
          <span className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px] mb-6 block underline underline-offset-8 decoration-gold-500/30">The Dispatch</span>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl font-black text-black mb-8 tracking-tighter leading-[0.9]">
            Kitchen Tales & <br /> 
            <span className="text-gold-500 italic font-light">Culinary Wisdom</span>
          </h1>
          <p className="text-black/50 max-w-2xl mx-auto text-xl font-light leading-relaxed">
            Behind the scenes of F.T Kitchen. Discover our favorite techniques, vendor spotlights, and the stories behind the charcoal.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-16">
          {posts.length === 0 && (
            <div className="col-span-full py-40 border border-dashed border-black/10 rounded-[3rem] text-center">
               <BookOpen className="w-16 h-16 text-black/5 mx-auto mb-6" />
               <p className="text-black/20 font-black uppercase tracking-[0.3em]">The ink is still drying. New stories coming soon.</p>
            </div>
          )}

          {posts.map((post) => (
            <motion.article 
              key={post.id}
              whileHover={{ y: -8 }}
              className="premium-card group relative p-8 md:p-12 overflow-hidden flex flex-col"
            >
              <div className="flex flex-wrap gap-6 text-[10px] uppercase font-black tracking-widest text-black/30 mb-10 pb-8 border-b border-black/5">
                <div className="flex items-center gap-2 group-hover:text-black transition-colors">
                  <User className="w-3 h-3 text-gold-500" /> {post.author}
                </div>
                <div className="flex items-center gap-2 group-hover:text-black transition-colors">
                  <CalendarIcon className="w-3 h-3 text-gold-500" /> {format(new Date(post.date), 'MMMM dd, yyyy')}
                </div>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl font-black text-black mb-8 group-hover:text-gold-500 transition-colors leading-tight tracking-tighter italic">
                {post.title}
              </h2>

              <div className="markdown-body text-black/50 leading-relaxed line-clamp-3 prose prose-stone mb-10 font-light text-lg">
                <ReactMarkdown>{post.content}</ReactMarkdown>
              </div>

              <div className="flex flex-wrap gap-2 mt-auto">
                {post.tags?.map((tag, i) => (
                  <span key={i} className="px-4 py-1.5 bg-black text-white text-[9px] font-black uppercase tracking-tighter">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Exclusive Insights Section */}
        <div className="mt-24 md:mt-40 bg-black rounded-[3rem] md:rounded-[4rem] p-8 md:p-20 text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-gold-500/10 rounded-full blur-[100px] -mr-40 -mt-40" />
           
           <h3 className="font-serif text-3xl md:text-5xl font-black text-white mb-12 md:mb-16 text-center relative z-10 tracking-tighter">Gold Standard <br /> <span className="text-gold-500 italic font-light">Insights</span></h3>
           
           <div className="grid md:grid-cols-3 gap-12 relative z-10">
              <div className="space-y-6 text-center border border-white/10 p-10 rounded-[3rem] hover:bg-white/5 transition-all">
                 <div className="text-gold-500 text-5xl font-serif mb-4 italic leading-none">01</div>
                 <p className="text-white/60 font-light text-sm italic italic">"The perfect Nyama Choma requires patience, consistent flame distance, and a secret rub of sea salt and pepper."</p>
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">Grill Method #101</span>
              </div>
              <div className="space-y-6 text-center border border-gold-500/20 p-10 rounded-[3rem] bg-gold-500/5 hover:bg-gold-500/10 transition-all">
                 <div className="text-gold-500 text-5xl font-serif mb-4 italic leading-none">02</div>
                 <p className="text-white/60 font-light text-sm italic">"Vibe is as important as flavor. The music must match the sizzle of the fat on the coals."</p>
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-gold-500">The Vibe Code</span>
              </div>
              <div className="space-y-6 text-center border border-white/10 p-10 rounded-[3rem] hover:bg-white/5 transition-all">
                 <div className="text-gold-500 text-5xl font-serif mb-4 italic leading-none">03</div>
                 <p className="text-white/60 font-light text-sm italic">"We age our ribeye for 21 days specifically to achieve that deep, buttery Nairobi-style umami."</p>
                 <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30">Science of Meat</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
