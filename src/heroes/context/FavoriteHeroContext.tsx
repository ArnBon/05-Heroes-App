import { createContext, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/heroes.interface";


export interface FavoriteHeroContext {

    //state
    favorites: Hero[];
    favoriteCount: Number;

    //methods
    isFavorite: (hero: Hero) => Boolean;
    toggleFavorite: (hero:Hero) => void
}

export const FavoriteHeroContext = createContext({} as FavoriteHeroContext);

export const FavoriteHeroProvider = ({ children}: PropsWithChildren ) => {
    const [favorites, setFavorites] = useState<Hero[]>([]);

    const toggleFavorite = (hero: Hero) => {
        const heroExist = favorites.find((item) => item.id === hero.id);

        if (heroExist) {
            const newFavorites = favorites.filter((item) =>item.id !== hero.id);
            return;            
        }
        setFavorites([...favorites, hero]);        
    };
    return (
            <FavoriteHeroContext
      value={{
        favorites: [],
        favoriteCount: 0,
        isFavorite: () => false,
        toggleFavorite,
      }}
    >
      {children}
    </FavoriteHeroContext>
    )    
}