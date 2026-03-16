import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';
import { getPostBySlug, getComments, addComment } from '../lib/data';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export default function Post() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentName, setCommentName] = useState('');
  const [commentContent, setCommentContent] = useState('');

  useEffect(() => {
    const p = getPostBySlug(slug);
    if (p) {
      setPost(p);
      setComments(getComments(p.id));
    }
  }, [slug]);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Post not found.</h1>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">Return Home</Link>
      </div>
    );
  }

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentContent.trim()) return;
    
    const newComment = addComment(post.id, commentName, commentContent);
    setComments([newComment, ...comments]);
    setCommentName('');
    setCommentContent('');
  };

  return (
    <article className="mx-auto max-w-3xl py-8">
      <header className="mb-10 text-center space-y-4">
        <Link to={`/category/${post.category}`} className="text-primary font-semibold text-sm hover:underline">
          {post.category}
        </Link>
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground pt-4">
          <div className="flex items-center gap-2">
            <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full" />
            <span>{post.author.name}</span>
          </div>
          <span>&bull;</span>
          <time dateTime={post.publishedAt}>
            {format(new Date(post.publishedAt), 'MMMM d, yyyy')}
          </time>
        </div>
      </header>

      <img
        src={post.coverImage}
        alt={post.title}
        className="w-full aspect-[21/9] object-cover rounded-2xl mb-12 shadow-md"
      />

      <div className="prose prose-lg dark:prose-invert prose-headings:font-heading max-w-none">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      <div className="mt-12 pt-8 border-t flex flex-wrap gap-2">
        {post.tags.map(tag => (
          <span key={tag} className="bg-muted text-muted-foreground px-3 py-1 rounded-full text-sm">
            #{tag}
          </span>
        ))}
      </div>

      <hr className="my-12 border-border" />

      {/* Comments Section */}
      <section id="comments">
        <h3 className="text-2xl font-heading font-bold mb-8">Comments ({comments.length})</h3>
        
        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} className="mb-10 space-y-4 bg-card p-6 rounded-xl border shadow-sm">
          <h4 className="font-semibold text-foreground">Leave a reply</h4>
          <div>
            <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
            <Input 
              id="name"
              value={commentName}
              onChange={(e) => setCommentName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label htmlFor="content" className="block text-sm font-medium mb-1">Comment</label>
            <textarea
              id="content"
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="Join the discussion..."
              rows={4}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              required
            />
          </div>
          <Button type="submit">Post Comment</Button>
        </form>

        {/* Comment List */}
        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="flex gap-4">
              <div className="w-10 h-10 bg-primary/10 text-primary font-bold flex items-center justify-center rounded-full shrink-0">
                {comment.author.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 bg-muted/30 p-4 rounded-xl rounded-tl-none border">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-foreground">{comment.author}</span>
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(comment.createdAt), 'MMM d, yyyy')}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                  {comment.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
