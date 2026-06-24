'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function page() {

  const [showImage, setShowImage] = useState(false);

  const content = {

    name: "Victoria Villalba",
    image: "/foto Victoria Villalba.png",
    aboutMe: "Tengo 24 años, estudio Tecnología Multimedial y soy de Bahía Blanca",
    linkedIn: "https://www.linkedin.com/in/vvillalba/",
    peliculas: [
      {
        title: "Batman",
        times: 2
      },
            {
        title: "Inception",
        times: 4
      },
            {
        title: "Indiana Jones",
        times: 2
      },
            {
        title: "Los 4 fantásticos",
        times: 5
      },
    ]

  }

  const handleImage = ()=>{
    setShowImage(!showImage)
  }

  return (
    <section className='max-w-[1200px] my-8 mx-auto pt-11'>

      <div className='flex flex-col items-center gap-6 md:flex-row'>

        <div className='w-[90%] md:w-[45%]'>

          {!showImage && <button onClick={handleImage} className='bg-purple-700 px-4 py-1 rounded-md'>Ver imagen</button>}

          {showImage && <div className='flex justify-between items-center md:justify-evenly'>
              <Image src={content.image} width={200} height={200} alt='image vicky' className='rounded-xl' />
              <button onClick={handleImage} className='bg-purple-700 px-4 py-1 rounded-md'>Dejar de ver imagen</button>
            </div>}
          
        </div>

        <div className='w-[90%] flex flex-col gap-2 md:w-[45%]'>

          <h3 className='text-3xl'>{content.name}</h3>
          <p className='text-gray-300'>{content.aboutMe}</p>
          <Link href={content.linkedIn} />

          <div className='flex flex-col gap-2'>

            <p className='text-[18px]'>Peliculas vistas más de 3 veces:</p>

            <ul>
              {content.peliculas
                .filter(peli => peli.times > 3)
                .map((peli)=>(
                  <li>· {peli.title}</li>
                ))
              }
            </ul>

          </div>
          
 
        </div>

      </div>
    </section>
  );
}
