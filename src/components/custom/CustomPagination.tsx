import {  ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'
import { Button } from '../ui/button'

interface Props {
    totalPages: number;
}

export const CustomPagination = ({totalPages}: Props) => {
    const page = 2 as number;

  return (
      <div className="flex items-center gap-2">
          {/* Botón Anterior */}
          <Button variant="outline" size="sm" disabled={page === 2}>
            <ChevronLeft className='h-4 w-4' />
            Previous
          </Button>

          {/* Generación dinámica de botones de página */}
          {Array.from({ length: totalPages }).map((_, index) => (
            <Button           
              key={index}
              variant={page === index + 1 ? 'default' : 'outline'}
              size="sm"              
            >
              {index + 1}              
            </Button>          
        ))}
          {/* Botón Siguiente */}
          <Button variant="outline" size="sm" disabled={page === totalPages}>
            Next
            <ChevronRight className='h-4 w-4' />
          </Button>
    </div>
  );
};