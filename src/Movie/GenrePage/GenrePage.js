
import { DUMMY_MOVIES } from '../../Dummy'
import MovieList from '../moviePages/moviecomponents/MovieList';
import '../../Movie/moviePages/allmovies.css'

import { useParams } from 'react-router-dom'
export default function GenrePage(){

 const {genre} = useParams()

 const normalizedgenre = genre.trim().toLowerCase();

 const filteredMovies = DUMMY_MOVIES.filter(movie => movie.genre.toLowerCase().includes(normalizedgenre))

    return(
        <div>
            <MovieList DUMMY={filteredMovies} Cover='Cover' Link="Link" moviesPage='moviesPage' title="title" movie="movie"/>
           
        </div>
    )
}