import Card from '@/app/components/Card';

export default function MoviesGrid({ movies }) {
  return (
    <div className='w-[90%] flex flex-wrap gap-6 justify-center'>
      {
        //2. Borrar este comentario y completar el código para mostrar las películas

        movies.map((movie)=>(
          <Card key={movie.id} movie={movie} />
        ))
        
      }
    </div>
  );
}
