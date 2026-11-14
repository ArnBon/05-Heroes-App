
import { cn } from '@/lib/utils';

import { useLocation } from 'react-router';
import { NavigationMenu, NavigationMenuItem, NavigationMenuList } from '@/components/ui/navigation-menu';
import { Link } from 'react-router';

export const CustomMenu = () => {
    const { pathname } = useLocation();
    const isActive = (path: string) => pathname === path;

  return (
    <NavigationMenu>
        <NavigationMenuList>

            {/* Enlace a Home */}
            <NavigationMenuItem>
                <Link to="/" className={cn('p-2 rounded-md', isActive('/') && 'bg-slate-200')}>Home</Link>
            </NavigationMenuItem>

            {/* Enlace a Buscar Superhéroes */}
            <NavigationMenuItem>
                <Link to="/search" className={cn('p-2 rounded-md', isActive('/search') && 'bg-slate-200')}>Buscar Superhéroes</Link>
            </NavigationMenuItem>

        </NavigationMenuList>
    </NavigationMenu>
    
  )
}
