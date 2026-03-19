import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [posts, setPosts] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/categories/')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        if (data.length > 0) setActiveCategory(data[0].slug);
      });
  }, []);

  useEffect(() => {
    if (!activeCategory) return;
    setLoading(true);
    fetch(`http://127.0.0.1:8000/api/posts/?category=${activeCategory}`)
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      });
  }, [activeCategory]);

  return (
    <div className="space-y-12 animate-fade-in-up">
      <h1 className="text-4xl font-extrabold text-white text-center pt-8">Browse by Category</h1>
      <div className="flex flex-wrap justify-center gap-4">
        {categories.map(c => (
          <button 
            key={c.id} 
            onClick={() => setActiveCategory(c.slug)}
            className={`px-6 py-2 rounded-full font-medium transition-all flex items-center gap-2 ${
              activeCategory === c.slug 
                ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' 
                : 'glass text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      
      {loading ? (
         <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
         </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
          {posts.length === 0 && <p className="text-slate-400 col-span-full text-center py-12">No posts found in this category.</p>}
        </section>
      )}
    </div>
  );
}
