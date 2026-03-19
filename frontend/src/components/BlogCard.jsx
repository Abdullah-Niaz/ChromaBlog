import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, User } from 'lucide-react';

export default function BlogCard({ post, index }) {
  return (
    <div 
      className="group relative flex flex-col glass rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/20 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="aspect-[16/10] overflow-hidden relative">
        <img 
          src={post.cover_image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c'} 
          alt={post.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-80" />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500 text-white shadow-lg backdrop-blur-md">
            {post.category?.name || 'Uncategorized'}
          </span>
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
          <div className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            {post.author?.username || 'Unknown'}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {post.read_time} min read
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-indigo-300 transition-colors">
          {post.title}
        </h3>
        
        <p className="text-slate-400 text-sm line-clamp-3 mb-6 flex-1">
          {post.excerpt}
        </p>
        
        <Link 
          to={`/post/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors mt-auto w-fit"
        >
          Read Article <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
