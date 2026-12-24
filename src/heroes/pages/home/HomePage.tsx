import { useMemo } from "react"
import { useSearchParams } from "react-router"
import { Filter, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotrom } from "@/components/custom/CustomJumbotrom"
import { HeroStats } from "@/heroes/components/HeroStats"
import { HeroGrid } from "@/heroes/components/HeroGrid"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary"
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero"


export const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // 1. Obtener el query parameter 'tab' (si no viene, por defecto es 'all')
  const activeTab = searchParams.get('tab') ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6'
  const category = searchParams.get('category') ?? 'all'

  const pageNumber = isNaN(+page) ? 1 : +page;
  const limitNumber = isNaN(+limit) ? 6 : +limit;
  
  // 2. Validar que el valor en la URL sea uno de los permitidos
  const selectedTab = useMemo(() => {
    const validTabs = ['all', 'favorites', 'heroes', 'villains'];
    return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab]);
  
  // 3. Consultas con TanStack Query
  const { data: summary} = useHeroSummary();
  const { data: heroesResponse } = usePaginatedHero(+page, +limit, category);
  
  
const handleTabChange = (tab: string, nextCategory: string) => {
    setSearchParams((prev) => {
      prev.set('tab', tab);
      prev.set('category', nextCategory);
      prev.set('page', '1');
      return prev;
    });
  };
  
 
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
                    handleTabChange('all', 'all')}
                >
                  All Characters ({summary?.totalHeroes ?? 0})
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
                handleTabChange('heroes', 'hero')}
                >
                  Heroes ({summary?.heroCount ?? 0})
              </TabsTrigger>


            <TabsTrigger value="villains" onClick={() =>
                handleTabChange('villains', 'villain')}
                >
                  Villains ({summary?.villainCount ?? 0})
            </TabsTrigger>


          </TabsList>

          <TabsContent value = "all">
          {/* Mostrar todos los personajes */}
          <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>


          <TabsContent value = "favorites">
          {/* Mostrar todos los personajes favoritos */}
          <HeroGrid heroes={[]}></HeroGrid>
          </TabsContent>


          <TabsContent value = "heroes">
          {/* Mostrar todos los héroes */}
          <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>


          <TabsContent value = "villains">
          {/* Mostrar todos los Villanos */}
          <HeroGrid heroes={heroesResponse?.heroes ?? []}></HeroGrid>
          </TabsContent>





        </Tabs>

        {/* Results info */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <p className="text-gray-600">Showing {heroesResponse?.heroes.length ?? 0} of{' '}
            {summary?.totalHeroes ?? 0} characters</p>
            <Badge variant="secondary" className="flex items-center gap-1">
              <Filter className="h-3 w-3" />
              Filtered
            </Badge>
          </div>
        </div>   

        {/* Pagination */}
         <div className="flex items-center justify-center space-x-2">
        <CustomPagination totalPages={heroesResponse?.pages ?? 1}/>
         </div>
      
    </>
  )
}
