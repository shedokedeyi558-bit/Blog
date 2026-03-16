import { useSearchParams, Link } from 'react-router-dom';
import { getPosts } from '../lib/data';
import PostCard from '../components/PostCard';
import Sidebar from '../components/Sidebar';
import { format } from 'date-fns';

export default function Home() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.toLowerCase() || '';
  
  const allPosts = getPosts();
  
  const filteredPosts = allPosts.filter(post => 
    post.title.toLowerCase().includes(query) || 
    post.content.toLowerCase().includes(query) ||
    post.tags.some(tag => tag.toLowerCase().includes(query))
  );

  const heroPost = !query && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const gridPosts = heroPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="flex flex-col gap-12 lg:flex-row">
      <div className="flex-1 space-y-12">
        {query && (
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-foreground">
              Search results for "{query}"
            </h1>
            <p className="mt-2 text-muted-foreground">Found {filteredPosts.length} posts</p>
          </div>
        )}

        {/* Hero Post */}
        {heroPost && (
          <article className="group relative flex flex-col md:flex-row items-center gap-8 rounded-2xl border bg-card p-4 transition-all hover:shadow-lg sm:p-6 lg:p-8">
            <div className="relative w-full md:w-1/2 shrink-0">
              <img
                src={heroPost.coverImage}
                alt={heroPost.title}
                className="aspect-[4/3] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-md">
                  {heroPost.category}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-x-4 text-xs">
                <time dateTime={heroPost.publishedAt} className="text-muted-foreground">
                  {format(new Date(heroPost.publishedAt), 'MMMM d, yyyy')}
                </time>
              </div>
              <div className="group relative mt-4">
                <h2 className="text-3xl font-heading font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  <Link to={`/post/${heroPost.slug}`}>
                    <span className="absolute inset-0" />
                    {heroPost.title}
                  </Link>
                </h2>
                <p className="mt-4 text-base leading-7 text-muted-foreground line-clamp-3">
                  {heroPost.excerpt}
                </p>
              </div>
              <div className="relative mt-8 flex items-center gap-x-4">
                <img src={heroPost.author.avatar} alt={heroPost.author.name} className="h-12 w-12 rounded-full bg-muted" />
                <div className="text-sm leading-6">
                  <p className="font-semibold text-foreground">
                    {heroPost.author.name}
                  </p>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Grid Posts */}
        {gridPosts.length > 0 ? (
          <div>
            {!query && <h2 className="text-2xl font-heading font-bold text-foreground mb-6 border-b pb-2">Latest Posts</h2>}
            <div className="grid gap-8 sm:grid-cols-2">
              {gridPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-20 bg-muted/20 rounded-2xl border">
            <p className="text-lg text-muted-foreground">No posts found.</p>
          </div>
        )}
      </div>

      <Sidebar />
    </div>
  );
}
