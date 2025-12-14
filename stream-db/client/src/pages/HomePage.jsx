import React, { useEffect, useMemo, useState } from 'react';
import { api } from '../api';
import { Play, Info } from 'lucide-react';
import Row from '../components/Row';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const [content, setContent] = useState([]);
  const [genres, setGenres] = useState([]);
  const [featured, setFeatured] = useState(null);
  const { user } = useAuth();
  const USER_ID = user?.user_id || user?.id || 1; // fallback demo id

  useEffect(() => {
    loadData();
  }, []);

  const trailerMap = useMemo(() => ({
    'Inception': 'https://www.youtube.com/watch?v=YoHD9XEInc0',
    'The Dark Knight': 'https://www.youtube.com/watch?v=EXeTwQWrcwY',
    'Stranger Things': 'https://www.youtube.com/watch?v=b9EkMc79ZSU',
    'Breaking Bad': 'https://www.youtube.com/watch?v=HhesaQXLuRY',
    'Interstellar': 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
    'The Matrix': 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
    'Friends': 'https://www.youtube.com/watch?v=IEEbUzffzrk',
    'Spider-Man: No Way Home': 'https://www.youtube.com/watch?v=JfVOs4VSpmA',
    'Avengers: Endgame': 'https://www.youtube.com/watch?v=TcMBFSGVi1c',
    'Squid Game': 'https://www.youtube.com/watch?v=oqxAJKy0ii4'
  }), []);

  const loadData = async () => {
    try {
      let allContent = await api.getAllContent();
      let genreList = await api.getGenres();

      // FALLBACK MOCK DATA if DB is empty or fails
      if (!allContent || allContent.length === 0) {
        console.warn("Using Mock Data because API returned empty.");
        allContent = [
            { content_id: 101, title: 'Stranger Things', description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces.', cover_image_url: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', genres: ['Drama', 'Sci-Fi'], rating: 8.7, release_year: 2016, type: 'Series' },
            { content_id: 102, title: 'The Dark Knight', description: 'Batman raises the stakes in his war on crime.', cover_image_url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', genres: ['Action', 'Drama'], rating: 9.0, release_year: 2008, type: 'Movie' },
            { content_id: 103, title: 'Avengers: Endgame', description: 'After the devastating events of Infinity War, the universe is in ruins.', cover_image_url: 'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg', genres: ['Action', 'Sci-Fi'], rating: 8.4, release_year: 2019, type: 'Movie' },
            { content_id: 104, title: 'Spider-Man: No Way Home', description: 'Peter Parker is unmasked and no longer able to separate his normal life from the high-stakes of being a Super Hero.', cover_image_url: 'https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1GPXvft6k4GY0d.jpg', genres: ['Action', 'Sci-Fi'], rating: 8.2, release_year: 2021, type: 'Movie' },
            { content_id: 105, title: 'Squid Game', description: 'Hundreds of cash-strapped players accept a strange invitation to compete in children\'s games.', cover_image_url: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', genres: ['Thriller', 'Drama'], rating: 8.0, release_year: 2021, type: 'Series' },
            { content_id: 106, title: 'Inception', description: 'A thief who steals corporate secrets through the use of dream-sharing technology.', cover_image_url: 'https://image.tmdb.org/t/p/w500/9gk7admal4zl249ldk0y5m79jo7.jpg', genres: ['Action', 'Sci-Fi'], rating: 8.8, release_year: 2010, type: 'Movie' }
        ];
        genreList = [
            { genre_id: 1, name: 'Action' }, { genre_id: 2, name: 'Sci-Fi' }, { genre_id: 3, name: 'Drama' }, { genre_id: 4, name: 'Thriller' }
        ];
      }

      setContent(allContent);
      setGenres(genreList);

      if (allContent.length > 0) {
        setFeatured(allContent[Math.floor(Math.random() * allContent.length)]);
      }

    } catch (err) {
      console.error("Failed to load content, using Fallback:", err);
      // Fallback in catch block too
       const fallbackContent = [
            { content_id: 101, title: 'Stranger Things', description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces.', cover_image_url: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg', genres: ['Drama', 'Show'], rating: 8.7, release_year: 2016, type: 'Series' },
            { content_id: 102, title: 'The Dark Knight', description: 'Batman raises the stakes in his war on crime.', cover_image_url: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', genres: ['Action', 'Movies'], rating: 9.0, release_year: 2008, type: 'Movie' },
       ];
       setContent(fallbackContent);
       setFeatured(fallbackContent[0]);
       setGenres([{ genre_id: 1, name: 'Action' }, { genre_id: 2, name: 'Drama' }]);
    }
  };

  const handleWatch = async (id) => {
    try {
      await api.addToHistory(USER_ID, id);
      const movie = content.find(c => c.content_id === id) || featured;
      const title = movie ? movie.title : 'Movie';
      
      // Try to get dynamic watch link first
      const providerData = await api.getWatchProviders(title);
      if (providerData && providerData.link) {
         window.open(providerData.link, '_blank');
         return;
      }

      // Fallback to Trailer / Search
      const trailerUrl = getTrailerUrl(movie);
      if (trailerUrl) {
        window.open(trailerUrl, '_blank');
      } else {
        alert(`Playing: ${title}\n(Added to your Watch History)`);
      }
    } catch (err) {
      console.error(err);
      // Fallback in case of error
      const movie = content.find(c => c.content_id === id) || featured;
      const trailerUrl = getTrailerUrl(movie);
       if (trailerUrl) window.open(trailerUrl, '_blank');
    }
  };

  const getTrailerUrl = (movie) => {
    if (!movie) return null;
    if (movie.trailer_url) return movie.trailer_url;
    if (trailerMap[movie.title]) return trailerMap[movie.title];
    return `https://www.netflix.com/search?q=${encodeURIComponent(movie.title)}`;
  };

  const getMoviesByGenre = (genreName) => {
    if (!content) return [];
    return content.filter(item => item.genres && item.genres.includes(genreName));
  };

  return (
    <div style={{ backgroundColor: '#141414', minHeight: '100vh', paddingBottom: '50px' }}>
      
      {/* Hero / Billboard Section */}
      {featured && (
        <div style={{
          height: '80vh',
          position: 'relative',
          color: 'white',
          backgroundSize: 'cover',
          backgroundPosition: 'center center',
          backgroundImage: `url(${featured.cover_image_url || 'https://via.placeholder.com/1280x720?text=StreamDB'})`,
        }}>
          {/* Gradient Overlay */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to top, #141414 10%, transparent 90%)'
          }} />
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to right, #141414 20%, transparent 80%)'
          }} />

          <div style={{ 
            position: 'absolute', 
            bottom: '150px', 
            left: '40px', 
            maxWidth: '600px',
            zIndex: 10 
          }}>
            <h1 style={{ 
              fontSize: '4rem', 
              fontWeight: '800', 
              marginBottom: '1rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)' 
            }}>
              {featured.title}
            </h1>
            <p style={{ 
              fontSize: '1.3rem', 
              fontWeight: '500',
              marginBottom: '20px', 
              textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
              lineHeight: '1.4'
            }}>
              {featured.description}
            </p>
            
            <div style={{ display: 'flex', gap: '15px' }}>
              <button 
                onClick={() => handleWatch(featured.content_id)}
                style={{
                  padding: '12px 35px',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'white',
                  color: 'black',
                  cursor: 'pointer',
                  border: 'none'
                }}>
                <Play fill="black" size={24} /> Play
              </button>
              <button style={{
                  padding: '12px 35px',
                  fontSize: '1.2rem',
                  fontWeight: 'bold',
                  borderRadius: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: 'rgba(109, 109, 110, 0.7)',
                  color: 'white',
                  cursor: 'pointer',
                   border: 'none'
                }}>
                <Info size={24} /> More Info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rows */}
      <div style={{ marginTop: '-100px', position: 'relative', zIndex: 20 }}>
        {/* Trending / All */}
        <Row title="Trending Now" data={content} onWatch={handleWatch} />

        {/* Dynamic Genre Rows */}
        {genres.map(genre => {
          const movies = getMoviesByGenre(genre.name);
          if (movies.length === 0) return null;
          return (
             <Row key={genre.genre_id} title={genre.name} data={movies} onWatch={handleWatch} />
          );
        })}
      </div>
      
    </div>
  );
};

export default HomePage;
