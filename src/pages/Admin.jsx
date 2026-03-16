import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { getPosts, deletePost, addPost, updatePost, getPostById } from '../lib/data';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Trash2, Edit, Plus, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';

function PostList() {
  const [posts, setPosts] = useState([]);
  
  useEffect(() => {
    setPosts(getPosts());
  }, []);

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this post?')) {
      deletePost(id);
      setPosts(getPosts());
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-heading font-bold">Posts</h2>
        <Button asChild>
          <Link to="/admin/new">
            <Plus className="mr-2 h-4 w-4" /> New Post
          </Link>
        </Button>
      </div>

      <div className="bg-card border rounded-xl overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 border-b">
            <tr>
              <th className="px-6 py-3 font-medium">Title</th>
              <th className="px-6 py-3 font-medium hidden md:table-cell">Category</th>
              <th className="px-6 py-3 font-medium hidden sm:table-cell">Published</th>
              <th className="px-6 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {posts.map(post => (
              <tr key={post.id} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 font-medium text-foreground">{post.title}</td>
                <td className="px-6 py-4 hidden md:table-cell">{post.category}</td>
                <td className="px-6 py-4 hidden sm:table-cell">
                  {format(new Date(post.publishedAt), 'MMM d, yyyy')}
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <Button variant="ghost" size="icon" asChild>
                    <Link to={`/admin/edit/${post.id}`}>
                      <Edit className="h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDelete(post.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {posts.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">
                  No posts found. Create one!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function PostForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    category: 'Technology',
    tags: '',
    coverImage: 'https://images.unsplash.com/photo-1550439062-609e1531270e?w=800&q=80',
    content: '',
  });

  useEffect(() => {
    if (isEditing) {
      const post = getPostById(id);
      if (post) {
        setFormData({
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          category: post.category,
          tags: post.tags.join(', '),
          coverImage: post.coverImage,
          content: post.content,
        });
      }
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generateSlug = () => {
    if (!formData.title) return;
    setFormData(prev => ({
      ...prev,
      slug: prev.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const postData = {
      ...formData,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      author: {
        name: 'Admin User',
        avatar: 'https://i.pravatar.cc/150?u=admin',
      }
    };

    if (isEditing) {
      updatePost(id, postData);
    } else {
      addPost(postData);
    }
    navigate('/admin');
  };

  return (
    <div className="max-w-4xl">
      <div className="flex items-center mb-8">
        <Button variant="ghost" size="icon" className="mr-4" onClick={() => navigate('/admin')}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="text-3xl font-heading font-bold">{isEditing ? 'Edit Post' : 'New Post'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-card border shadow-sm p-6 sm:p-8 rounded-xl">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium">Title</label>
            <Input name="title" value={formData.title} onChange={handleChange} onBlur={generateSlug} required />
          </div>
          
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium">Slug</label>
            <Input name="slug" value={formData.slug} onChange={handleChange} required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <select 
              name="category" 
              value={formData.category} 
              onChange={handleChange}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Technology">Technology</option>
              <option value="Design">Design</option>
              <option value="Lifestyle">Lifestyle</option>
              <option value="Development">Development</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Tags (comma separated)</label>
            <Input name="tags" value={formData.tags} onChange={handleChange} placeholder="React, Node, CSS" />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium">Cover Image URL</label>
            <Input name="coverImage" value={formData.coverImage} onChange={handleChange} required />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium">Excerpt</label>
            <textarea 
              name="excerpt" 
              value={formData.excerpt} 
              onChange={handleChange}
              className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              rows={2}
              required
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium">Content (Markdown)</label>
            <textarea 
              name="content" 
              value={formData.content} 
              onChange={handleChange}
              className="flex w-full font-mono rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              rows={12}
              required
            />
          </div>
        </div>

        <div className="flex justify-end pt-4">
          <Button type="button" variant="ghost" className="mr-2" onClick={() => navigate('/admin')}>
            Cancel
          </Button>
          <Button type="submit">
            {isEditing ? 'Save Changes' : 'Publish Post'}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default function Admin() {
  return (
    <div className="py-8">
      <div className="mb-8 border-b pb-6">
        <h1 className="text-4xl font-heading font-bold text-foreground">Admin Dashboard</h1>
        <p className="mt-2 text-muted-foreground">Manage your content.</p>
      </div>
      
      <Routes>
        <Route index element={<PostList />} />
        <Route path="new" element={<PostForm />} />
        <Route path="edit/:id" element={<PostForm />} />
      </Routes>
    </div>
  );
}
