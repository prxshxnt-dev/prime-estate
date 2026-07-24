export const SITE = {
  name: 'Prime Estate',
  description: 'An award-winning portfolio of exceptional residences across the world\'s most coveted addresses.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  developer: { name: 'Prashant Kumar', portfolio: 'https://prxsnt.vercel.app' },
} as const;

export const SUPER_ADMIN_EMAIL = process.env.NEXT_PUBLIC_SUPER_ADMIN_EMAIL ?? 'meinkxun@gmail.com';

export const ADMIN_NAV = [
  { group: 'Overview', items: [
    { label: 'Dashboard', href: '/admin', icon: 'LayoutDashboard' },
    { label: 'Analytics', href: '/admin/analytics', icon: 'BarChart3' },
    { label: 'Recent Activity', href: '/admin/activity', icon: 'Activity' },
  ]},
  { group: 'Content', items: [
    { label: 'Properties', href: '/admin/properties', icon: 'Building2' },
    { label: 'Blogs', href: '/admin/blogs', icon: 'FileText' },
    { label: 'Pages', href: '/admin/pages', icon: 'Files' },
    { label: 'Categories', href: '/admin/categories', icon: 'Tags' },
    { label: 'Testimonials', href: '/admin/testimonials', icon: 'Quote' },
    { label: 'FAQs', href: '/admin/faqs', icon: 'HelpCircle' },
    { label: 'Media Library', href: '/admin/media', icon: 'Image' },
  ]},
  { group: 'Engagement', items: [
    { label: 'Forms / Inquiries', href: '/admin/forms', icon: 'Inbox' },
    { label: 'Notifications', href: '/admin/notifications', icon: 'Bell' },
    { label: 'Users', href: '/admin/users', icon: 'Users' },
  ]},
  { group: 'System', items: [
    { label: 'Appearance', href: '/admin/appearance', icon: 'Palette' },
    { label: 'SEO', href: '/admin/seo', icon: 'Search' },
    { label: 'Audit Logs', href: '/admin/audit', icon: 'ScrollText' },
    { label: 'Settings', href: '/admin/settings', icon: 'Settings' },
  ]},
] as const;
