// Script to generate and store 9 sample blog posts in localStorage
const sampleBlogs = [
  {
    id: 1,
    title: 'How to Start Blogging in 2026',
    slug: 'start-blogging-2026',
    author: 'Alice',
    date: '2026-03-01',
    content: 'Blogging in 2026 is easier than ever. Here are some tips to get started...'
  },
  {
    id: 2,
    title: 'Next.js 16: What’s New?',
    slug: 'nextjs-16-whats-new',
    author: 'Bob',
    date: '2026-03-02',
    content: 'Next.js 16 brings a lot of new features and improvements...'
  },
  {
    id: 3,
    title: 'React State Management Simplified',
    slug: 'react-state-management',
    author: 'Carol',
    date: '2026-03-03',
    content: 'Managing state in React can be simple with the right patterns...'
  },
  {
    id: 4,
    title: 'Top 5 VS Code Extensions for Productivity',
    slug: 'top-vscode-extensions',
    author: 'Dave',
    date: '2026-03-04',
    content: 'Boost your productivity with these VS Code extensions...'
  },
  {
    id: 5,
    title: 'Understanding TypeScript Generics',
    slug: 'typescript-generics',
    author: 'Eve',
    date: '2026-03-05',
    content: 'Generics in TypeScript allow you to write flexible and reusable code...'
  },
  {
    id: 6,
    title: 'Deploying Apps with Vercel',
    slug: 'deploy-vercel',
    author: 'Frank',
    date: '2026-03-06',
    content: 'Vercel makes it easy to deploy your Next.js apps...'
  },
  {
    id: 7,
    title: 'SEO Tips for Modern Web Apps',
    slug: 'seo-tips-modern-web',
    author: 'Grace',
    date: '2026-03-07',
    content: 'Improve your web app SEO with these practical tips...'
  },
  {
    id: 8,
    title: 'Building Accessible Web Interfaces',
    slug: 'accessible-web-interfaces',
    author: 'Heidi',
    date: '2026-03-08',
    content: 'Accessibility is crucial for modern web development...'
  },
  {
    id: 9,
    title: 'JavaScript Performance Optimization',
    slug: 'js-performance-optimization',
    author: 'Ivan',
    date: '2026-03-09',
    content: 'Optimize your JavaScript for better performance...'
  }
];

if (typeof window !== 'undefined') {
  localStorage.setItem('tcbBlogs', JSON.stringify(sampleBlogs));
  alert('Sample blogs generated in localStorage!');
}
