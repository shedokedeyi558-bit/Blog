import { Link } from 'react-router-dom';
import { format } from 'date-fns';

export default function PostCard({ post }) {
  return (
    <article className="group relative flex flex-col items-start justify-between rounded-2xl border bg-card p-4 transition-all hover:shadow-md sm:p-6">
      <div className="relative w-full">
        <img
          src={post.coverImage}
          alt={post.title}
          className="aspect-[16/9] w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur-md">
            {post.category}
          </span>
        </div>
      </div>
      
      <div className="mt-6 flex items-center gap-x-4 text-xs">
        <time dateTime={post.publishedAt} className="text-muted-foreground">
          {format(new Date(post.publishedAt), 'MMM d, yyyy')}
        </time>
      </div>

      <div className="group relative max-w-xl">
        <h3 className="mt-3 text-xl font-heading font-semibold leading-6 text-foreground group-hover:text-primary transition-colors">
          <Link to={`/post/${post.slug}`}>
            <span className="absolute inset-0" />
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">
          {post.excerpt}
        </p>
      </div>

      <div className="relative mt-6 flex items-center gap-x-4">
        <img src={post.author.avatar} alt={post.author.name} className="h-10 w-10 rounded-full bg-muted" />
        <div className="text-sm leading-6">
          <p className="font-semibold text-foreground">
            {post.author.name}
          </p>
        </div>
      </div>
    </article>
  );
}
