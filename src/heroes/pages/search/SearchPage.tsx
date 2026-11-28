import { CustomJumbotrom } from "@/components/custom/CustomJumbotrom";
import { HeroStats } from "@/heroes/components/HeroStats";
import { SearchControls } from "./ui/SearchControls";
import { CustomBreadcrumbs } from "@/components/custom/CustomBreadcrumbs";

export const SearchPage = () => {
  return (
    <>
    <CustomJumbotrom
    title= "Búsqueda de SuperHéroes"
    description="Descubre, explora y administra super héroes y villanos">
    </CustomJumbotrom>

    <CustomBreadcrumbs
        currentPage="Buscador de héroes"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Héroes', to: '/heroes' },
        ]}
      />

     {/* Stats Dashboard */}
           <HeroStats></HeroStats>

      {/* Controls */}
      {/* Advanced Filters */}
      <SearchControls></SearchControls>


    </>
  );
};

export default SearchPage;
