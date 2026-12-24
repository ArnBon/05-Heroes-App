import { useMemo } from "react"
import { useSearchParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import { Filter, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotrom } from "@/components/custom/CustomJumbotrom"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { getHeroesByPageAction } from "@/heroes/actions/get-heroes-by-page.action"
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary"
import { HeroesResponse } from '../../types/get-heroes.response';
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero"


export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Obtener el query parameter 'tab' (si no viene, por defecto es 'all')
  const activeTab = searchParams.get('tab') ?? 'all';

  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6'

  const pageNumber = isNaN(+page) ? 1 : +page;
  const limitNumber = isNaN(+limit) ? 6 : +limit;

  //clase 201
  const { data: summary} = useHeroSummary();
  const { data: HeroesResponse } = usePaginatedHero(+page, +limit)

  // 2. Validar que el valor en la URL sea uno de los permitidos
  const selectedTab = useMemo(() => {
    const validTabs = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab]);

  
  
  
  const { data: heroesResponse } = useQuery({
    queryKey: ['heroes', {page: pageNumber, limit: limitNumber}],
    queryFn: () => getHeroesByPageAction(pageNumber, limitNumber),
    staleTime: 1000*60*5, // 5 minutos
  });
  
 
  return (
    <>
      
        {/* Header */}
        <CustomJumbotrom title= "Universo de SuperHéroes" description="Descubre, explora y administra super héroes y villanos"></CustomJumbotrom>

        {/* Stats Dashboard */}
       <HeroStats></HeroStats>

        {/* Controls */}  
          {/* Action buttons */}
        {/* Advanced Filters */}
          {/* <SearchControls></SearchControls> */}

        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
             <TabsTrigger value="all" onClick={() =>
                    setSearchParams((prev) => {
                      prev.set('tab', 'all');
                      return prev;
                    })
                  }
                >
                  All Characters ({summary?.totalHeroes})
              </TabsTrigger>


            <TabsTrigger value="favorites" onClick={() => 
                setSearchParams((prev) => {
                  prev.set('tab','favorites');
                  return prev;
                })
              }
              >
                Favorites
            </TabsTrigger>


            <TabsTrigger value="heroes" onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab','heroes');
                  return prev
                })
                }
                >
                  Heroes ({summary?.heroCount})
              </TabsTrigger>


            <TabsTrigger value="villains" onClick={() =>
                setSearchParams((prev) => {
                  prev.set('tab','villains');
                  return prev
                })
                }
                >
                  Villains ({summary?.villainCount})
            </TabsTrigger>


          </TabsList>

          <TabsContent value = "all">
          {/* Mostrar todos los personajes */}
          <HeroGrid heroes={ heroesResponse ?.heroes ?? [] } />
          </TabsContent>


          <TabsContent value = "favorites">
          {/* Mostrar todos los personajes favoritos */}
          <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>


          <TabsContent value = "heroes">
          {/* Mostrar todos los héroes */}
          <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>


          <TabsContent value = "villains">
          {/* Mostrar todos los Villanos */}
          <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>





        </Tabs>

        {/* Results info */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <p className="text-gray-600">Showing 6 of 16 characters</p>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Filter className="h-3 w-3" />
              Filtered
            </Badge>
          </div>
        </div>

        {/* Character Grid */}
        <HeroGrid heroes={[]}></HeroGrid> 

        {/* Pagination */}
         <div className="flex items-center justify-center space-x-2">
        <CustomPagination totalPages={heroesResponse?.pages ?? 1}/>
         </div>
      
    </>
  )
}
