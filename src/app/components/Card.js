import Image from 'next/image';
import Link from 'next/link';

export default function Card({movie}) {

  return (

    <Link href={`/detail/${movie.id}`} className='border rounded-lg p-2 bg-white text-black w-[15%] flex flex-col gap-1'>
      
      <Image src={`https://image.tmdb.org/t/p/original/${movie.poster_path}`} width={100} height={100} alt={movie.title} className='rounded-lg w-full'/>

      <h2 className='text-[20px]'>{movie.title}</h2>
      <p className='text-gray-600 text-sm'>Rate: {movie.vote_average}</p>

    </Link>

  )
}
