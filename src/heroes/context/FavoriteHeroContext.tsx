import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/heroes.interface";


export interface FavoriteHeroContext {

    //state
    favorites: Hero[];
    favoriteCount: Number;

    //methods
    isFavorite: (hero: Hero) => Boolean;
    toggleFavorite: (hero:Hero) => void
}
//clase 210
const getFavoritesFromLocalStorage = (): Hero[] => {
    const favorites = localStorage.getItem('favorites');
    return favorites ? (JSON.parse(favorites) as Hero[]) : [];
};

export const FavoriteHeroContext = createContext({} as FavoriteHeroContext);

export const FavoriteHeroProvider = ({ children}: PropsWithChildren ) => {
    const [favorites, setFavorites] = useState<Hero[]>([]);

//clase 210 
    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    },[favorites]);

    const toggleFavorite = (hero: Hero) => {
        const heroExist = favorites.find((item) => item.id === hero.id);

        if (heroExist) {
            const newFavorites = favorites.filter((item) =>item.id !== hero.id);
            setFavorites(newFavorites);
            return;            
        }
        setFavorites([...favorites, hero]);        
    };
    const isFavorite = (hero: Hero): boolean => {
        return favorites.some((h) => h.id === hero.id);
    };
    return (
            <FavoriteHeroContext
      value={{
        favorites: [],
        favoriteCount: favorites.length,
        isFavorite: () => false,
        toggleFavorite,
      }}
    >
      {children}
    </FavoriteHeroContext>
    );    
}