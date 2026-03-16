import { Link } from 'react-router-dom';
import { getCategories, getTags, getPosts } from '../lib/data';

export default function Sidebar() {
  const categories = getCategories();
  const tags = getTags();
  const recentPosts = getPosts().slice(0, 3); // Get 3 most recent

  return (
    <aside className="space-y-8 w-full md:w-80 shrink-0">
      
      {/* Categories Widget */}
      <div className="rounded-xl border bg-card p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Categories</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <Link 
                to={`/category/${cat}`}
                className="flex items-center justify-between text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <span>{cat}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Tags Widget */}
      <div className="rounded-xl border bg-card p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Popular Tags</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span 
              key={tag}
              className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Recent Posts Widget */}
      <div className="rounded-xl border bg-card p-6">
        <h3 className="font-heading text-lg font-semibold text-foreground mb-4">Recent Posts</h3>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <div key={post.id} className="flex gap-4">
              <img 
                src={post.coverImage} 
                alt={post.title} 
                className="h-16 w-16 rounded-lg object-cover"
              />
              <div className="flex flex-col justify-center">
                <Link to={`/post/${post.slug}`} className="text-sm font-medium hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </Link>
                <span className="text-xs text-muted-foreground mt-1">
                  {new Date(post.publishedAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </aside>
  );
}
