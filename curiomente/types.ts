export type ScreenName = 'Home' | 'Explorar' | 'Favoritos' | 'Configuracoes';

export type CategoryType = 'Ciência' | 'História' | 'Animais' | 'Tecnologia' | 'Aleatório';

export interface Fact {
  id: string;
  category: CategoryType;
  content: string;
  source?: string;
  isFavorite?: boolean;
}

// Icon Props
export interface IconProps {
  className?: string;
  size?: number;
  onClick?: () => void;
}