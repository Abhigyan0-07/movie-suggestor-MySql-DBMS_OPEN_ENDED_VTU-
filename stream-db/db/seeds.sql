USE stream_db;

-- Insert Users
INSERT INTO users (username, email, password) VALUES 
('john_doe', 'john@example.com', 'password123'),
('jane_smith', 'jane@test.com', 'password123'),
('movie_buff', 'buff@cinema.com', 'password123');

-- Insert Genres
INSERT INTO genres (name) VALUES 
('Action'), ('Sci-Fi'), ('Drama'), ('Comedy'), ('Horror'), ('Romance'), ('Thriller');

-- Insert Content
INSERT INTO content (title, description, release_year, rating, type, cover_image_url) VALUES 
('Inception', 'A thief who steals corporate secrets through the use of dream-sharing technology.', 2010, 8.8, 'Movie', 'https://image.tmdb.org/t/p/w500/9gk7admal4zl249ldk0y5m79jo7.jpg'),
('The Dark Knight', 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.', 2008, 9.0, 'Movie', 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg'),
('Stranger Things', 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces.', 2016, 8.7, 'Series', 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg'),
('Breaking Bad', 'A high school chemistry teacher turned manufacturing drug dealer.', 2008, 9.5, 'Series', 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg'),
('Interstellar', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity''s survival.', 2014, 8.6, 'Movie', 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg'),
('The Matrix', 'A computer hacker learns from mysterious rebels about the true nature of his reality.', 1999, 8.7, 'Movie', 'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg'),
('Friends', 'Follows the personal and professional lives of six twenty to thirty-something-year-old friends living in Manhattan.', 1994, 8.9, 'Series', 'https://image.tmdb.org/t/p/w500/f496cm9enuEsZkSPzCwnTESEK5s.jpg');

-- Link Content to Genres
-- Inception -> Action, Sci-Fi
INSERT INTO content_genres (content_id, genre_id) VALUES 
(1, 1), (1, 2);

-- The Dark Knight -> Action, Drama
INSERT INTO content_genres (content_id, genre_id) VALUES 
(2, 1), (2, 3);

-- Stranger Things -> Drama, Horror, Sci-Fi
INSERT INTO content_genres (content_id, genre_id) VALUES 
(3, 3), (3, 5), (3, 2);

-- Breaking Bad -> Drama, Thriller
INSERT INTO content_genres (content_id, genre_id) VALUES 
(4, 3), (4, 7);

-- Interstellar -> Sci-Fi, Drama
INSERT INTO content_genres (content_id, genre_id) VALUES 
(5, 2), (5, 3);

-- Watch History (Mock Data)
INSERT INTO watch_history (user_id, content_id) VALUES 
(1, 1), (1, 3), (2, 2), (3, 4), (3, 5);
