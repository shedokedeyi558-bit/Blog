import { useParams, Link } from 'react-router-dom';
import { getPosts } from '../lib/data';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';

export default function Category() {
  const { category } = useParams();
  
  const allPosts = getPosts();
  const categoryPosts = allPosts.filter(
    post => post.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="flex flex-col gap-12 lg:flex-row">
      <div className="flex-1 space-y-12">
        <div className="mb-8 border-b pb-6">
          <h1 className="text-4xl font-heading font-bold text-foreground">
            Category: <span className="text-primary">{category}</span>
          </h1>
          <p className="mt-2 text-lg text-muted-foreground border-l-4 border-primary pl-4 hidden md:block mt-4">
            Browsing all articles related to {category}.
          </p>
        </div>

        {categoryPosts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2">
            {categoryPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-2xl border">
            <p className="text-lg text-muted-foreground">No posts found in this category.</p>
            <Link to="/" className="text-primary hover:underline mt-4 inline-block">
              Return Home
            </Link>
          </div>
        )}
      </div>

      <Sidebar />
    </div>
  );
}
