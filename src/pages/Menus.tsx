import { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Menu, Recipe } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Info, Utensils, Book } from 'lucide-react';

export default function Menus() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const menuSnap = await getDocs(collection(db, 'menus'));
        const recipeSnap = await getDocs(collection(db, 'recipes'));
        
        const menuData = menuSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Menu));
        const recipeData = recipeSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Recipe));
        
        setMenus(menuData);
        setRecipes(recipeData);
        if (menuData.length > 0) setSelectedMenu(menuData[0].id);
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'menus');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#5A5A40]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <header className="mb-12 md:mb-20 text-center">
          <span className="text-gold-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">The Culinary Library</span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-black mb-6 tracking-tighter">Our Menus</h1>
          <p className="text-black/50 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Explore our artisanal selections. Each menu is carefully crafted to highlight seasonal Kenyan flavors and global techniques.
          </p>
        </header>

        <div className="grid lg:grid-cols-[1fr,2fr] gap-20">
          {/* Menu Sidebar */}
          <div className="space-y-6">
            {menus.length === 0 && (
               <div className="p-12 bg-black/5 rounded-[2rem] border border-dashed border-black/10 text-center">
                 <Utensils className="w-10 h-10 text-black/10 mx-auto mb-4" />
                 <p className="text-black/40 font-bold uppercase tracking-widest text-xs">Awaiting the chef's update</p>
               </div>
            )}
            {menus.map((menu) => (
              <button
                key={menu.id}
                onClick={() => setSelectedMenu(menu.id)}
                className={`w-full text-left p-8 rounded-[2rem] transition-all duration-500 border group ${
                  selectedMenu === menu.id 
                    ? 'bg-black text-white shadow-2xl shadow-black/20 border-transparent scale-[1.02]' 
                    : 'bg-white text-black border-black/5 hover:border-gold-500/50 hover:bg-gold-50/50'
                }`}
              >
                <div className="flex justify-between items-start mb-6">
                  <span className={`text-[10px] uppercase tracking-widest font-black transition-colors ${selectedMenu === menu.id ? 'text-gold-500' : 'text-black/40 group-hover:text-gold-500'}`}>
                    {menu.category}
                  </span>
                  {menu.price && <span className="font-serif text-xl font-black">KES {menu.price}</span>}
                </div>
                <h3 className="font-serif text-3xl font-black mb-4 tracking-tight">{menu.name}</h3>
                <p className={`text-sm font-light leading-relaxed ${selectedMenu === menu.id ? 'text-white/60' : 'text-black/50'}`}>
                  {menu.description}
                </p>
              </button>
            ))}
          </div>

          {/* Recipes Display */}
          <div className="premium-card p-8 md:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-bl-[200px] -mr-32 -mt-32" />
            
            <AnimatePresence mode="wait">
              {selectedMenu ? (
                <motion.div
                  key={selectedMenu}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  className="space-y-16 relative z-10"
                >
                  <div className="border-b border-black/5 pb-12">
                    <h2 className="font-serif text-4xl md:text-5xl font-black text-black mb-6 tracking-tighter italic">
                      {menus.find(m => m.id === selectedMenu)?.name}
                    </h2>
                    <p className="text-black/40 text-xl font-light leading-tight">
                      {menus.find(m => m.id === selectedMenu)?.description}
                    </p>
                  </div>

                  <div className="grid gap-20">
                    {recipes.filter(r => r.menuId === selectedMenu).length === 0 ? (
                       <div className="py-24 text-center">
                         <ChefHat className="w-20 h-20 mx-auto mb-6 text-black/5 animate-pulse" />
                         <p className="text-black/30 font-bold uppercase tracking-[0.2em] text-xs">Recipe details are being curated</p>
                       </div>
                    ) : (
                      recipes.filter(r => r.menuId === selectedMenu).map(recipe => (
                        <div key={recipe.id} className="space-y-10 group">
                          <header className="flex items-center gap-6">
                            <div className="w-12 h-12 bg-black text-white rounded-xl flex items-center justify-center group-hover:bg-gold-500 group-hover:text-black transition-all rotate-3 group-hover:rotate-0">
                              <Utensils className="w-6 h-6" />
                            </div>
                            <h4 className="text-3xl font-serif font-black text-black tracking-tight">{recipe.title}</h4>
                          </header>
                          
                          <div className="grid md:grid-cols-[1.5fr,2fr] gap-12">
                            <div className="bg-black text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/20 rounded-bl-full" />
                              <h5 className="font-black text-gold-500 mb-6 flex items-center gap-2 uppercase tracking-widest text-[10px]">
                                <Info className="w-3 h-3" /> Ingredients
                              </h5>
                              <ul className="space-y-3 text-sm font-light text-white/70">
                                {recipe.ingredients.map((ing, i) => (
                                  <li key={i} className="flex items-start gap-3">
                                    <span className="w-1.5 h-1.5 bg-gold-500 rounded-full mt-1.5 shrink-0" />
                                    {ing}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="space-y-6">
                              <h5 className="font-black text-black/20 flex items-center gap-2 uppercase tracking-[0.3em] text-[10px]">
                                <Book className="w-3 h-3" /> The Secret
                              </h5>
                              <div className="text-black/60 leading-relaxed font-light prose prose-stone whitespace-pre-wrap text-lg">
                                {recipe.instructions}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-black/5 py-40">
                  <Utensils className="w-32 h-32 mb-6" />
                  <p className="text-2xl font-serif italic">Select a menu to begin</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
