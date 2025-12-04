import React from 'react';
import { SettingsIcon, XIcon, HomeIcon, CompassIcon, HeartIcon } from './Icons';
import { ScreenName } from '../types';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: ScreenName) => void;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, onNavigate }) => {
  const handleNav = (screen: ScreenName) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`absolute inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      
      {/* Drawer Content */}
      <div className={`absolute top-0 left-0 h-full w-3/4 max-w-xs bg-indigo-950 border-r border-indigo-900 z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-amber-500 bg-clip-text text-transparent">
              CurioMente
            </h2>
            <button onClick={onClose} className="p-1">
              <XIcon className="text-indigo-400" />
            </button>
          </div>

          <div className="flex flex-col space-y-2 flex-grow">
            <button 
              onClick={() => handleNav('Home')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-indigo-900 transition-colors text-indigo-100"
            >
              <HomeIcon size={20} className="text-amber-400" />
              <span>Fato do Dia</span>
            </button>

            <button 
              onClick={() => handleNav('Explorar')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-indigo-900 transition-colors text-indigo-100"
            >
              <CompassIcon size={20} className="text-cyan-400" />
              <span>Explorar Categorias</span>
            </button>

             <button 
              onClick={() => handleNav('Favoritos')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-indigo-900 transition-colors text-indigo-100"
            >
              <HeartIcon size={20} className="text-rose-400" />
              <span>Meus Favoritos</span>
            </button>

            <button 
              onClick={() => handleNav('Configuracoes')}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-indigo-900 transition-colors text-indigo-100"
            >
              <SettingsIcon size={20} className="text-slate-400" />
              <span>Configurações</span>
            </button>
          </div>

          <div className="pt-6 border-t border-indigo-900">
             <div className="text-xs text-indigo-400 text-center">
               v3.0.0 • Expo SDK 50+
             </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Drawer;