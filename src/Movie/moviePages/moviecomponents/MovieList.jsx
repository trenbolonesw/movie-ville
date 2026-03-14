import { Link } from "react-router-dom";

export default function MovieList(props){
    return(
        <>
        <div className={props.moviesPage}>
            {props.DUMMY.map(movie => (
                        <div key={movie.id} className={props.movie}>
                         <Link to={`/Movies/${movie.id}`} className={props.Link}>
                        <img src={movie.movieCover} alt="movie cover for dummy object" className={props.Cover}/>
                        <h1 className={props.title}>{movie.title}</h1>
                        </Link>
                       </div>
                       
                      ))}
                     
        </div>
        </>
    )
}