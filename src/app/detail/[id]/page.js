import React from 'react'
import MovieDetail from '@/app/components/MovieDetail'

const page = async ({params}) => {

    const { id } = params

  return (
    <div>
        
        Movie detail

        <MovieDetail id={id} />

    </div>

  )
}

export default page