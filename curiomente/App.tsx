import React, { useState, useEffect } from 'react';
import { MenuIcon, HomeIcon, CompassIcon, HeartIcon, RefreshIcon, AtomIcon, PawIcon, ScrollIcon, CpuIcon } from './components/Icons';
import Drawer from './components/Drawer';
import Modal from './components/Modal';
import { ScreenName, Fact, CategoryType } from './types';
import { fetchRandomFact } from './services/geminiService';

// --- Screen Components ---

const HomeScreen = ({ 
  fact, 
  loading, 
  onNewFact, 
  onToggleFavorite, 
  isFavorite 
}: { 
  fact: Fact | null, 
  loading: boolean, 
  onNewFact: () => void,
  onToggleFavorite: (fact: Fact) => void,
  isFavorite: boolean
}) => {
  return (
    <div className="flex flex-col h-full p-6 animate-fade-in justify-center pb-24">
      <div className="mb-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Fato do Momento</h2>
        <p className="text-indigo-200 text-sm">Expandindo sua mente, um fato por vez.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-xl min-h-[300px] flex flex-col items-center justify-center relative border-4 border-amber-400 transform transition-all hover:scale-[1.02] duration-300">
        {loading ? (
          <div className="flex flex-col items-center space-y-4">
             <div className="animate-spin h-12 w-12 border-4 border-indigo-600 rounded-full border-t-transparent"></div>
             <p className="text-indigo-600 font-medium animate-pulse">Consultando biblioteca universal...</p>
          </div>
        ) : fact ? (
          <>
            <div className="absolute top-4 right-4">
              <button onClick={() => onToggleFavorite(fact)} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
                <HeartIcon className={isFavorite ? "text-rose-500" : "text-slate-300"} filled={isFavorite} size={28} />
              </button>
            </div>
            <div className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              {fact.category}
            </div>
            <p className="text-2xl text-slate-800 text-center font-serif leading-relaxed mb-6">
              "{fact.content}"
            </p>
            {fact.source && (
              <p className="text-xs text-slate-400 text-center mt-auto border-t border-slate-100 pt-2 w-full">
                Fonte: {fact.source}
              </p>
            )}
          </>
        ) : (
          <p className="text-slate-400">Pressione atualizar para começar.</p>
        )}
      </div>

      <button 
        onClick={onNewFact}
        disabled={loading}
        className="mt-8 bg-amber-500 hover:bg-amber-400 text-indigo-950 font-bold py-4 px-8 rounded-2xl flex items-center justify-center space-x-3 shadow-lg active:transform active:scale-95 transition-all w-full"
      >
        <RefreshIcon size={24} />
        <span>Gerar Novo Fato</span>
      </button>
    </div>
  );
};

const ExploreScreen = ({ onCategorySelect }: { onCategorySelect: (cat: CategoryType) => void }) => {
  const categories: { id: CategoryType, icon: any, color: string, label: string, desc: string }[] = [
    { id: 'Ciência', icon: AtomIcon, color: 'card-science', label: 'Ciência', desc: 'Física, Química e Espaço' },
    { id: 'História', icon: ScrollIcon, color: 'card-history', label: 'História', desc: 'Eventos e Civilizações' },
    { id: 'Animais', icon: PawIcon, color: 'card-animals', label: 'Animais', desc: 'Biologia e Natureza' },
    { id: 'Tecnologia', icon: CpuIcon, color: 'card-tech', label: 'Tecnologia', desc: 'Inovação e Futuro' },
  ];

  return (
    <div className="p-6 pb-24 space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-white mb-4">O que você quer aprender?</h2>
      <div className="grid grid-cols-1 gap-4">
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            onClick={() => onCategorySelect(cat.id)}
            className={`${cat.color} p-6 rounded-2xl flex items-center space-x-4 shadow-lg active:scale-95 transition-transform text-left group`}
          >
            <div className="bg-white/20 p-3 rounded-full text-white">
              <cat.icon size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{cat.label}</h3>
              <p className="text-white/80 text-sm">{cat.desc}</p>
            </div>
            <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-white">
              ➜
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

const FavoritesScreen = ({ favorites, onRemove }: { favorites: Fact[], onRemove: (id: string) => void }) => {
  return (
    <div className="p-6 pb-24 animate-fade-in h-full flex flex-col">
      <h2 className="text-2xl font-bold text-white mb-6">Meus Favoritos ({favorites.length})</h2>
      
      {favorites.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-indigo-300 opacity-50">
          <HeartIcon size={64} className="mb-4" />
          <p>Nenhum fato salvo ainda.</p>
        </div>
      ) : (
        <div className="space-y-4 overflow-y-auto">
          {favorites.map((fact) => (
            <div key={fact.id} className="bg-indigo-900 p-4 rounded-xl border border-indigo-800 relative group">
              <span className="text-xs font-bold text-amber-400 uppercase mb-1 block">{fact.category}</span>
              <p className="text-indigo-100 text-sm mb-2 pr-8">{fact.content}</p>
              <button 
                onClick={() => onRemove(fact.id)}
                className="absolute top-4 right-4 text-rose-400 hover:text-rose-300 p-1"
              >
                <HeartIcon filled size={18} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenName>('Home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // App State
  const [currentFact, setCurrentFact] = useState<Fact | null>(null);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState<Fact[]>([]);
  
  // Modal State for Category Result
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalFact, setModalFact] = useState<Fact | null>(null);
  const [modalLoading, setModalLoading] = useState(false);

  // Load initial fact
  useEffect(() => {
    loadNewFact();
  }, []);

  const loadNewFact = async () => {
    setLoading(true);
    const data = await fetchRandomFact();
    const newFact: Fact = {
      id: Date.now().toString(),
      category: data.category as CategoryType,
      content: data.content,
      source: data.source
    };
    setCurrentFact(newFact);
    setLoading(false);
  };

  const handleCategorySelect = async (category: CategoryType) => {
    setModalLoading(true);
    setModalFact(null);
    setIsModalOpen(true);
    
    const data = await fetchRandomFact(category);
    const newFact: Fact = {
      id: Date.now().toString(),
      category: data.category as CategoryType,
      content: data.content,
      source: data.source
    };
    setModalFact(newFact);
    setModalLoading(false);
  };

  const toggleFavorite = (fact: Fact) => {
    const exists = favorites.find(f => f.content === fact.content);
    if (exists) {
      setFavorites(favorites.filter(f => f.content !== fact.content));
    } else {
      setFavorites([...favorites, { ...fact, isFavorite: true }]);
    }
  };

  const isFav = (fact: Fact | null) => {
    if (!fact) return false;
    return favorites.some(f => f.content === fact.content);
  };

  const getTitle = () => {
    switch(activeScreen) {
      case 'Explorar': return 'Explorar';
      case 'Favoritos': return 'Favoritos';
      case 'Configuracoes': return 'Configurações';
      default: return 'CurioMente';
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-black">
      {/* Mobile Wrapper */}
      <div className="w-full max-w-md h-[100dvh] bg-indigo-950 relative overflow-hidden shadow-2xl flex flex-col">
        
        {/* Status Bar */}
        <div className="h-8 bg-indigo-950 w-full flex items-center justify-between px-4 text-[10px] text-indigo-300 select-none z-10">
          <span>09:41</span>
          <div className="flex space-x-1">
             <span>5G</span>
             <span>100%</span>
          </div>
        </div>

        {/* Header */}
        <header className="h-16 px-4 flex items-center justify-between bg-indigo-950/90 backdrop-blur-md border-b border-indigo-900 sticky top-0 z-10">
          <button onClick={() => setIsDrawerOpen(true)} className="p-2 rounded-full hover:bg-indigo-900 transition-colors">
            <MenuIcon className="text-white" />
          </button>
          <h1 className="text-lg font-bold text-white tracking-wide">{getTitle()}</h1>
          <div className="w-10"></div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto no-scrollbar relative bg-indigo-950">
          {activeScreen === 'Home' && (
            <HomeScreen 
              fact={currentFact} 
              loading={loading} 
              onNewFact={loadNewFact} 
              onToggleFavorite={toggleFavorite}
              isFavorite={isFav(currentFact)}
            />
          )}
          {activeScreen === 'Explorar' && <ExploreScreen onCategorySelect={handleCategorySelect} />}
          {activeScreen === 'Favoritos' && (
            <FavoritesScreen 
              favorites={favorites} 
              onRemove={(id) => setFavorites(favorites.filter(f => f.id !== id))} 
            />
          )}
          {activeScreen === 'Configuracoes' && <div className="p-8 text-center text-indigo-400">Configurações do App</div>}
        </main>

        {/* Bottom Tabs */}
        <nav className="h-20 bg-indigo-950 border-t border-indigo-900 flex items-center justify-around px-2 z-20 pb-2 shadow-[0_-5px_10px_rgba(0,0,0,0.2)]">
          <button 
            onClick={() => setActiveScreen('Home')}
            className={`flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${activeScreen === 'Home' ? 'text-amber-400' : 'text-indigo-400'}`}
          >
            <HomeIcon size={24} />
            <span className="text-[10px] font-medium">Início</span>
          </button>
          
          <button 
             onClick={() => setActiveScreen('Explorar')}
             className={`flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${activeScreen === 'Explorar' ? 'text-amber-400' : 'text-indigo-400'}`}
          >
            <CompassIcon size={24} />
            <span className="text-[10px] font-medium">Explorar</span>
          </button>

          <button 
             onClick={() => setActiveScreen('Favoritos')}
             className={`flex flex-col items-center justify-center w-16 h-full space-y-1 transition-colors ${activeScreen === 'Favoritos' ? 'text-amber-400' : 'text-indigo-400'}`}
          >
            <HeartIcon size={24} />
            <span className="text-[10px] font-medium">Favoritos</span>
          </button>
        </nav>

        {/* Overlays */}
        <Drawer 
          isOpen={isDrawerOpen} 
          onClose={() => setIsDrawerOpen(false)} 
          onNavigate={setActiveScreen} 
        />
        
        <Modal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          title={modalFact?.category || "Carregando..."}
        >
          {modalLoading ? (
             <div className="flex justify-center py-8">
               <div className="animate-spin h-8 w-8 border-2 border-indigo-500 rounded-full border-t-transparent"></div>
             </div>
          ) : modalFact ? (
            <div className="text-center">
              <p className="text-lg text-white mb-6 leading-relaxed">"{modalFact.content}"</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-semibold transition-colors"
                >
                  Fechar
                </button>
                <button 
                  onClick={() => {
                     toggleFavorite(modalFact);
                     setIsModalOpen(false);
                  }}
                  className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 text-indigo-900 rounded-xl font-bold transition-colors flex items-center justify-center gap-2"
                >
                  <HeartIcon size={18} filled={isFav(modalFact)} />
                  {isFav(modalFact) ? 'Salvo' : 'Salvar'}
                </button>
              </div>
            </div>
          ) : null}
        </Modal>

      </div>
    </div>
  );
}