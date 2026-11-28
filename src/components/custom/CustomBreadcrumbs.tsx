import { Link } from 'react-router';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';


// Interfaz para definir cada nivel dinámico
export interface BreadcrumbItemType {
    label: string;
    to: string;
}
interface Props {
    currentPage: string;
    breadcrumbs?: BreadcrumbItemType[];
}


export const CustomBreadcrumbs = ({ currentPage, breadcrumbs = [] }: Props) => {
  return (
    <Breadcrumb className="my-5">
        <BreadcrumbList>
        {/* Enlace estático al Inicio */}
            <BreadcrumbItem>
                <BreadcrumbLink render={<Link to= "/"></Link>}>
                Inicio                    
                </BreadcrumbLink>            
            </BreadcrumbItem>

            <BreadcrumbSeparator />

         {/* Barrido de niveles dinámicos */}  


        
        {breadcrumbs.map((crumb) => (
          <div key={crumb.to} className="flex items-center gap-1.5">
            <BreadcrumbItem>
              <BreadcrumbLink render={<Link to={crumb.to} />}>
                {crumb.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </div>
        ))}

        {/* Página actual activa */}
        <BreadcrumbItem>
          <BreadcrumbPage className="text-black font-bold">
            {currentPage}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}
