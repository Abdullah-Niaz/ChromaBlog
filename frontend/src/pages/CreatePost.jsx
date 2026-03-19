import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function CreatePost() {
  const { user, tokens } = useContext(AuthContext);
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate('/login');
    else {
      fetch('http://127.0.0.1:8000/api/categories/')
        .then(res => res.json())
        .then(data => {
          setCategories(data);
          if (data.length > 0) setCategoryId(data[0].id);
        });
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://127.0.0.1:8000/api/posts/', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${tokens?.access}`
      },
      body: JSON.stringify({
        title, excerpt, content, cover_image_url: coverUrl, category_id: categoryId, read_time: 5
      })
    });
    if (res.ok) {
        navigate('/');
    } else {
        alert("Failed to create post. Please try again.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 animate-fade-in-up">
      <div className="glass p-10 rounded-3xl">
        <h1 className="text-3xl font-extrabold text-white mb-8">Create New Post</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm text-slate-300 mb-2">Title</label>
            <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" value={title} onChange={e => setTitle(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Category</label>
            <select className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" value={categoryId} onChange={e => setCategoryId(e.target.value)}>
               {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Cover Image URL</label>
            <input type="url" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 outline-none" value={coverUrl} onChange={e => setCoverUrl(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Excerpt</label>
            <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white h-24 focus:ring-2 focus:ring-indigo-500 outline-none" value={excerpt} onChange={e => setExcerpt(e.target.value)} required />
          </div>
          <div>
            <label className="block text-sm text-slate-300 mb-2">Content (HTML allowed)</label>
            <textarea className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white h-48 focus:ring-2 focus:ring-indigo-500 outline-none" value={content} onChange={e => setContent(e.target.value)} required />
          </div>
          <button type="submit" className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-3 rounded-xl transition-colors">
            Publish Post
          </button>
        </form>
      </div>
    </div>
  );
}
