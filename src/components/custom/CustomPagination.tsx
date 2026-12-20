import { useSearchParams } from 'react-router';

interface Props {
    totalPages: number;
}

export const CustomPagination = ({totalPages}: Props) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const queryPage = searchParams.get('page') ?? '1';
    const page = isNaN(+queryPage) ? 1 : +queryPage;

    const handlePageChange = (newPage: number) => {
      if (newPage < 1 || newPage > totalPages) return;
      
      setSearchParams((prev) => {
        prev.set('page', newPage.toString());
        return prev;
      });
    };

  return (
      <div className="flex items-center justify-center gap-2 mt-6">
          {/* Botón Anterior */}
          <button 
                  disabled = { page === 1 }
                  onClick={() => handlePageChange(page -1)}
                 className="px-3 py-1 border rounded disabled:opacity-50 cursor-pointer" >            
            Previous
          </button>

          {/* Generación dinámica de botones de página */}
          {Array.from({ length: totalPages }).map((_, index) => {
            const pageNumber = index + 1;
            const isActive = page === pageNumber;
            return (
            <button           
              key={pageNumber}
              onClick={() => handlePageChange(pageNumber)}
              className={`px-3 py-1 border rounded  cursor-pointer ${
              isActive ? 'bg-black text-white' : 'bg-white text-black'
            }`}              
           >
              {pageNumber}              
            </button>
            )          
        })}
          {/* Botón Siguiente */}
          <button disabled={page === totalPages}
                  onClick={() => handlePageChange(page + 1)}
                  className="px-3 py-1 border rounded disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                  Next            
          </button>
    </div>
  );
};