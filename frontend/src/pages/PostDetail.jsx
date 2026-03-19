import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/posts/${slug}/`)
      .then(res => res.json())
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!post || post.detail === "Not found.") {
    return <div className="text-center py-32 text-2xl font-bold text-white">Post not found.</div>;
  }

  return (
    <article className="max-w-4xl mx-auto pb-16 animate-fade-in-up">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" /> Back to Home
      </Link>
      
      <header className="mb-12 text-center">
        <div className="mb-6 flex justify-center">
          <span className="px-4 py-1.5 rounded-full text-sm font-semibold glass text-indigo-300">
            {post.category?.name || 'Uncategorized'}
          </span>
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          {post.title}
        </h1>
        <div className="flex items-center justify-center gap-6 text-sm text-slate-400">
          <div className="flex items-center gap-2"><User className="w-4 h-4" /> {post.author?.username || 'Unknown'}</div>
          <div className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.read_time} min read</div>
          <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(post.created_at).toLocaleDateString()}</div>
        </div>
      </header>

      {post.cover_image_url && (
        <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden glass mb-16 shadow-2xl">
          <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
        </div>
      )}

      <div className="prose prose-invert prose-lg prose-indigo mx-auto text-slate-300">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </div>
    </article>
  );
}
