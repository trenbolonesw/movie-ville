
import './App.css';

import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import MoviePage from './Movie/moviePages/MoviePages';
import NotFound from './Main/Errors/404';
import Layout from './Main/pages/Layout';
import SingleMovie from './Movie/moviePages/SingleMovie';
import GenrePage from './Movie/GenrePage/GenrePage';
import MovieStream from './Movie/moviePages/moviecomponents/MovieStream';
function App() {
  return (
    <div className="App">
     <Router>
      <Routes>
    <Route path='/*' element={<NotFound/>}/>
    <Route path='/' element={<Layout/>}>
     <Route path='/' element={<MoviePage/>}/>
     <Route path='/Movies/:id' element={<SingleMovie/>}/>
     <Route path='/Movies/:id/Stream' element={<MovieStream/>}/>

     <Route path='/Genres/:genre' element={<GenrePage/>}/>
    </Route>
    </Routes>
     </Router>
    </div>
  );
}

export default App;
