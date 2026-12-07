-- Seed curated categories, authors, books, and physical copies.
-- Run this in Supabase SQL Editor after applying drizzle/migrations/0000..0014.

insert into public.categories (name, slug, description, tone, sort_order)
values
  ('Programming', 'programming', 'Software engineering, algorithms, and systems design', 'blue', 1),
  ('Literature', 'literature', 'Classics, world fiction, and timeless stories', 'lime', 2),
  ('Science & Math', 'science-math', 'Physics, cosmology, and analytical thinking', 'blue', 3),
  ('History & Ideas', 'history-ideas', 'Human history, society, and philosophy', 'gray', 4),
  ('Personal Growth', 'personal-growth', 'Habits, focus, and cognitive craft', 'lime', 5),
  ('Bengali Classics', 'bengali-classics', 'Renowned Bengali poetry and prose', 'gray', 6)
on conflict (slug) do nothing;

insert into public.authors (name)
values
  ('Robert C. Martin'),
  ('Harper Lee'),
  ('David Thomas'),
  ('Andrew Hunt'),
  ('Martin Kleppmann'),
  ('Thomas H. Cormen'),
  ('Charles E. Leiserson'),
  ('George Orwell'),
  ('F. Scott Fitzgerald'),
  ('Stephen Hawking'),
  ('Yuval Noah Harari'),
  ('Daniel Kahneman'),
  ('James Clear'),
  ('Cal Newport'),
  ('Rabindranath Tagore'),
  ('Bibhutibhushan Bandyopadhyay')
on conflict (name) do nothing;

insert into public.books (title, isbn, publisher, department, language, publication_year, description, cover_url, rating, popularity, pages, featured, category_id)
select v.title, v.isbn, v.publisher, v.department, v.language, v.publication_year, v.description, v.cover_url, v.rating, v.popularity, v.pages, v.featured, c.id
from (
  values
    ('Clean Code', '9780132350884', 'Prentice Hall', 'CSE', 'en', 2008, 'A handbook of agile software craftsmanship.', 'https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg', 4.8, 95, 464, true, 'programming'),
    ('To Kill a Mockingbird', '9780061120084', 'Harper Perennial', 'Literature', 'en', 2006, 'A classic story of justice and growing up.', 'https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg', 4.8, 93, 336, true, 'literature'),
    ('The Pragmatic Programmer', '9780135957059', 'Addison-Wesley', 'CSE', 'en', 2019, 'Your journey to mastery in modern software development.', 'https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg', 4.9, 96, 352, true, 'programming'),
    ('Designing Data-Intensive Applications', '9781449373320', 'O''Reilly Media', 'CSE', 'en', 2017, 'The big ideas behind reliable, scalable, and maintainable systems.', 'https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg', 4.9, 94, 616, true, 'programming'),
    ('Introduction to Algorithms', '9780262046305', 'MIT Press', 'CSE', 'en', 2022, 'Comprehensive textbook covering foundational and modern algorithms.', 'https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg', 4.7, 90, 1312, false, 'programming'),
    ('1984', '9780451524935', 'Signet Classic', 'Literature', 'en', 1961, 'George Orwell''s dystopian masterpiece on truth, surveillance, and freedom.', 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg', 4.8, 92, 328, true, 'literature'),
    ('The Great Gatsby', '9780743273565', 'Scribner', 'Literature', 'en', 2004, 'A portrait of the Jazz Age, ambition, and illusion.', 'https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg', 4.5, 85, 180, false, 'literature'),
    ('A Brief History of Time', '9780553380163', 'Bantam', 'Physics', 'en', 1998, 'From the Big Bang to black holes, explained for curious readers.', 'https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg', 4.7, 89, 212, true, 'science-math'),
    ('Sapiens: A Brief History of Humankind', '9780062316097', 'Harper', 'History', 'en', 2015, 'How Homo sapiens came to dominate the Earth through shared myths and science.', 'https://covers.openlibrary.org/b/isbn/9780062316097-L.jpg', 4.7, 91, 464, true, 'history-ideas'),
    ('Thinking, Fast and Slow', '9780374533557', 'Farrar, Straus and Giroux', 'Psychology', 'en', 2013, 'An exploration of the two systems that drive the way we think and decide.', 'https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg', 4.6, 87, 499, false, 'history-ideas'),
    ('Atomic Habits', '9780735211292', 'Avery', 'General', 'en', 2018, 'An easy and proven way to build good habits and break bad ones.', 'https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg', 4.8, 94, 320, true, 'personal-growth'),
    ('Deep Work', '9781455586691', 'Grand Central Publishing', 'General', 'en', 2016, 'Rules for focused success in a distracted world.', 'https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg', 4.6, 86, 304, false, 'personal-growth'),
    ('Gitanjali', '9780486411224', 'Dover Publications', 'Literature', 'bn', 2000, 'Rabindranath Tagore''s Nobel Prize-winning collection of lyrical song offerings.', 'https://covers.openlibrary.org/b/isbn/9780486411224-L.jpg', 4.9, 90, 112, true, 'bengali-classics'),
    ('Pather Panchali', '9780253212559', 'Indiana University Press', 'Literature', 'bn', 1990, 'Song of the Road: a luminous coming-of-age classic of rural Bengal.', 'https://covers.openlibrary.org/b/isbn/9780253212559-L.jpg', 4.9, 88, 326, false, 'bengali-classics')
) as v(title, isbn, publisher, department, language, publication_year, description, cover_url, rating, popularity, pages, featured, cat_slug)
join public.categories c on c.slug = v.cat_slug
on conflict (isbn) do nothing;
