import { v4 as uuidv4 } from 'uuid';

const INITIAL_CATEGORIES = ['Design', 'Development', 'Lifestyle', 'Technology'];
const INITIAL_TAGS = ['React', 'JavaScript', 'Tailwind', 'CSS', 'Productivity', 'Web Design'];

const INITIAL_POSTS = [
  {
    id: uuidv4(),
    title: 'The Future of Web Development in 2026',
    slug: 'future-of-web-development-2026',
    excerpt: 'Exploring the new paradigms and frameworks defining modern web architecture.',
    content: '## A New Era\n\nThe web is constantly evolving. As we move deeper into 2026, the boundaries between client and server continue to blur. Server Components, advanced edge computing, and AI-driven development tools have dramatically shifted how we architect applications.\n\n### The Rise of AI Assistants\n\nAI is no longer just for generating text; it\'s writing code, optimizing assets, and suggesting entire architectural patterns. \n\n```javascript\n// AI generated component structure\nexport default function AIComponent() {\n  return <div>Welcome to the future</div>;\n}\n```\n\n### Performance as a Default\n\nFrameworks now ship with zero JS by default, progressively enhancing only when necessary. The user experience is smoother, and metrics like LCP and CLS are easier to nail than ever before.',
    coverImage: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
    category: 'Technology',
    tags: ['React', 'Web Design'],
    author: {
      name: 'Elena Rostova',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    },
    publishedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Mastering TailwindCSS Strategies',
    slug: 'mastering-tailwindcss-strategies',
    excerpt: 'How to organize and scale Tailwind in large codebases effectively.',
    content: '## Beyond Utility Classes\n\nTailwind CSS is amazing for rapid prototyping and building beautiful interfaces quickly. However, as your project grows, managing hundreds of utility classes can become unwieldy without a solid strategy.\n\n### Component Abstraction\n\nThe key to scaling Tailwind is extracting reusable patterns into components. Instead of repeating `@apply` or long class strings, encapsulate them in your React components.\n\n> "Tailwind is best used as an API for your design system, not just a bunch of random utilities."',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80',
    category: 'Design',
    tags: ['Tailwind', 'CSS'],
    author: {
      name: 'Marcus Chen',
      avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
    },
    publishedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: uuidv4(),
    title: 'Building a Productive Workspace',
    slug: 'building-productive-workspace',
    excerpt: 'Optimize your environment for maximum deep work and creativity.',
    content: '## Environment Matters\n\nYour physical workspace deeply influences your cognitive output. A cluttered desk leads to a cluttered mind. \n\n* Keep it minimal.\n* Invest in a good chair.\n* Ensure proper lighting.\n\nBy optimizing your environment, you lower the friction to entering a flow state.',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    category: 'Lifestyle',
    tags: ['Productivity'],
    author: {
      name: 'Sarah Jenkins',
      avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
    },
    publishedAt: new Date(Date.now() - 86400000 * 10).toISOString(),
  },
];

export function initDB() {
  if (!localStorage.getItem('posts')) {
    localStorage.setItem('posts', JSON.stringify(INITIAL_POSTS));
  }
  if (!localStorage.getItem('categories')) {
    localStorage.setItem('categories', JSON.stringify(INITIAL_CATEGORIES));
  }
  if (!localStorage.getItem('tags')) {
    localStorage.setItem('tags', JSON.stringify(INITIAL_TAGS));
  }
  if (!localStorage.getItem('comments')) {
    localStorage.setItem('comments', JSON.stringify([]));
  }
}

// POSTS
export function getPosts() {
  return JSON.parse(localStorage.getItem('posts') || '[]');
}

export function getPostBySlug(slug) {
  const posts = getPosts();
  return posts.find((p) => p.slug === slug);
}

export function getPostById(id) {
  const posts = getPosts();
  return posts.find((p) => p.id === id);
}

export function addPost(post) {
  const posts = getPosts();
  const newPost = { ...post, id: uuidv4(), publishedAt: new Date().toISOString() };
  posts.unshift(newPost);
  localStorage.setItem('posts', JSON.stringify(posts));
  return newPost;
}

export function updatePost(id, updates) {
  const posts = getPosts();
  const index = posts.findIndex((p) => p.id === id);
  if (index > -1) {
    posts[index] = { ...posts[index], ...updates };
    localStorage.setItem('posts', JSON.stringify(posts));
    return posts[index];
  }
  return null;
}

export function deletePost(id) {
  const posts = getPosts();
  const filtered = posts.filter((p) => p.id !== id);
  localStorage.setItem('posts', JSON.stringify(filtered));
  
  // Also delete associated comments
  const comments = getComments(id);
  comments.forEach(c => deleteComment(c.id));
}

// COMMENTS
export function getComments(postId) {
  const comments = JSON.parse(localStorage.getItem('comments') || '[]');
  return comments.filter((c) => c.postId === postId).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export function addComment(postId, author, content) {
  const comments = JSON.parse(localStorage.getItem('comments') || '[]');
  const newComment = {
    id: uuidv4(),
    postId,
    author,
    content,
    createdAt: new Date().toISOString()
  };
  comments.push(newComment);
  localStorage.setItem('comments', JSON.stringify(comments));
  return newComment;
}

export function deleteComment(id) {
  const comments = JSON.parse(localStorage.getItem('comments') || '[]');
  const filtered = comments.filter((c) => c.id !== id);
  localStorage.setItem('comments', JSON.stringify(filtered));
}

// CATEGORIES & TAGS
export function getCategories() {
  return JSON.parse(localStorage.getItem('categories') || '[]');
}

export function getTags() {
  return JSON.parse(localStorage.getItem('tags') || '[]');
}
