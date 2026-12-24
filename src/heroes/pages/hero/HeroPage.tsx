import { getHeroAction } from "@/heroes/actions/get-hero.action";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";


export const HeroPage = () => {
  const {idSlug = '' } = useParams();

  const { data: hero, isLoading, isError } = useQuery({
    queryKey: ['hero', idSlug],
    queryFn: () => getHeroAction(idSlug),
    staleTime: 1000*60*5,
  });

  if (isLoading) {
    return <div>Cargando héroe...</div>;
  }

  if (isError || !hero) {
    return <div>No se encontró el héroe.</div>;
  }
  
  return (
    <div>

        <h1>{ hero.alias }</h1>
        <p>{hero.name}</p>
        <img src="{hero.image} alt={hero.name}"/>
        <p>{hero.description}</p>
    </div>
  )
}
