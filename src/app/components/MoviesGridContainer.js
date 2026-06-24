'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import MoviesGrid from '@/app/components/MoviesGrid';

const API_URL = `https://api.themoviedb.org/3/trending/movie/day?api_key=eb7e3fd7272143562cec959061b5eb32`;

export default function MoviesGridContainer() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

  const fetchMovies = async () => {

      // 1A. Completar esta función
      try {

        const { data } = await axios.get(API_URL)

        const movies = data.results
        
        setMovies(movies)

      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false)
      }

  };

  fetchMovies()
    
  }, []);

  return (
    <div className='w-full flex justify-center'>
      {loading && <p>Loading...</p>}
      {!loading && <MoviesGrid movies={movies} loading={loading} />}
    </div>
  );
}
