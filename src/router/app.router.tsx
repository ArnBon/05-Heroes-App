import { createBrowserRouter, Navigate } from 'react-router';
import { AdminPage } from "@/admin/pages/AdminPage";
import { HeroPage } from "@/heroes/pages/hero/HeroPage";
import { HomePage } from "@/heroes/pages/home/HomePage";
// import { SearchPage } from "@/heroes/pages/search/SearchPage";
import { HeroesLayout } from '@/heroes/layouts/HeroesLayout';
import { AdminLayout } from '@/admin/layouts/AdminLayout';
import { lazy, Suspense } from 'react';


const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage'));

export const appRouter = createBrowserRouter([

    {
        path: '/',
        element: <HeroesLayout />,
        children: [

            {
        index: true,
        element: <HomePage />
    },
    {
        path: 'heroes/:idSlug',
        element: <HeroPage />
    },
    {
        path: 'search',
        element: (
        <Suspense fallback={<div>Cargando...</div>}>
		    <SearchPage />
	    </Suspense>
        )            
    },
    {
        path: '*',
        // element: <h1>404</h1>,
        element: <Navigate to="/" />,
        //aqui deberia darle la ruta de la navegacion de esa imagen es decir llevarlo a la informacion mas completa o detalle como sea 
      },

        ],
    },
        {
        path: 'admin',
        element: <AdminLayout />,
        children: [
                {
                    index: true,
                    element: <AdminPage/>
                },
        ],
    },
]);