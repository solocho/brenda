
import React from 'react';
import { Archive, Calendar, MessageSquare, BarChart2, Zap, Search, PenTool, Users, Settings } from 'lucide-react';
import type { Service, Testimonial, BlogPost, TimelineEvent } from './types';

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Blog', path: '/blog' },
  { name: 'Work With Me', path: '/work-with-me' },
];

export const SERVICES_OVERVIEW: Service[] = [
  {
    icon: <Archive size={32} className="text-brand-gold" />,
    title: 'Admin & Inbox Management',
    description: 'Keep your digital workspace tidy and your communications streamlined. Never miss an important email again.',
  },
  {
    icon: <Calendar size={32} className="text-brand-gold" />,
    title: 'Calendar Scheduling',
    description: 'Effortless appointment setting and schedule management to free up your time for what matters most.',
  },
  {
    icon: <MessageSquare size={32} className="text-brand-gold" />,
    title: 'Social Media Support',
    description: 'Consistent and engaging social media presence without the day-to-day hassle of posting and replying.',
  },
  {
    icon: <Users size={32} className="text-brand-gold" />,
    title: 'Customer Support',
    description: 'Provide timely and empathetic responses to your clients, building loyalty and satisfaction.',
  },
  {
    icon: <Search size={32} className="text-brand-gold" />,
    title: 'Research & Data Entry',
    description: 'Accurate and efficient data handling, from market research to organizing spreadsheets.',
  },
];

export const ALL_SERVICES: Service[] = [
    ...SERVICES_OVERVIEW,
    {
      icon: <Zap size={32} className="text-brand-gold" />,
      title: 'Automation Setup',
      description: 'Implement smart workflows using tools like n8n and Zapier to automate repetitive tasks and boost your productivity.',
    },
    {
      icon: <PenTool size={32} className="text-brand-gold" />,
      title: 'Content Repurposing',
      description: 'Turn your existing content into fresh formats for different platforms, maximizing your reach and impact.',
    },
    {
      icon: <BarChart2 size={32} className="text-brand-gold" />,
      title: 'Basic Reporting',
      description: 'Get clear, concise reports on key metrics for your business, helping you make data-driven decisions.',
    }
];


export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Brenda transformed my chaotic workflow into a well-oiled machine. Her attention to detail is unmatched. I finally have time to focus on growth!",
    name: "Aisha Mohammed",
    title: "Founder, Bloom Creatives",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1",
  },
  {
    quote: "Working with Brenda has been a game-changer. She's proactive, reliable, and incredibly organized. My business wouldn't be the same without her.",
    name: "David Chen",
    title: "CEO, TechSavvy Solutions",
    avatar: "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1",
  },
  {
    quote: "I was drowning in admin tasks before Brenda. Now, my calendar is clear, my inbox is at zero, and my stress levels are way down. Highly recommend!",
    name: "Fatima Jalloh",
    title: "E-commerce Store Owner",
    avatar: "https://images.pexels.com/photos/3775131/pexels-photo-3775131.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1",
  },
];

export const BLOG_POSTS: BlogPost[] = [
    {
        image: "https://images.pexels.com/photos/669619/pexels-photo-669619.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Productivity",
        title: "5 Tasks Every Entrepreneur Should Delegate Immediately",
        excerpt: "Stop trying to do it all. Here are five key tasks you can offload to a virtual assistant to reclaim your time and sanity."
    },
    {
        image: "https://images.pexels.com/photos/2260824/pexels-photo-2260824.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Efficiency",
        title: "How I Manage My Clients’ Calendars for Peak Efficiency",
        excerpt: "A behind-the-scenes look at the tools and strategies I use to keep my clients' schedules organized and conflict-free."
    },
    {
        image: "https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Tools",
        title: "Automation Tools I Love for Busy Founders",
        excerpt: "Discover the software that can automate your repetitive tasks, from social media scheduling to email follow-ups."
    },
    {
        image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Client Management",
        title: "The Art of Onboarding: How to Welcome New Clients Like a Pro",
        excerpt: "First impressions matter. Learn how to create a seamless client onboarding experience that builds trust from day one."
    },
    {
        image: "https://images.pexels.com/photos/313690/pexels-photo-313690.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Business Growth",
        title: "Are You Ready for a VA? 7 Signs It's Time to Hire Help",
        excerpt: "Feeling overwhelmed? Here are the key indicators that your business is ready to benefit from a virtual assistant."
    },
    {
        image: "https://images.pexels.com/photos/4057738/pexels-photo-4057738.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Productivity",
        title: "Inbox Zero is Not a Myth: My Favorite Email Management Strategies",
        excerpt: "Tame your chaotic inbox with these actionable tips and tools that I use every day to keep my clients organized."
    },
    {
        image: "https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Tools",
        title: "Notion vs. Asana: Which Project Management Tool is Right for You?",
        excerpt: "A deep dive into two of the most popular productivity tools to help you decide which one best fits your business needs."
    },
    {
        image: "https://images.pexels.com/photos/3631430/pexels-photo-3631430.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Mindset",
        title: "Combating Burnout: A Virtual Assistant's Guide to Work-Life Balance",
        excerpt: "Working remotely has its challenges. Here's how I stay productive and avoid burnout while managing multiple clients."
    },
    {
        image: "https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Social Media",
        title: "Content Repurposing 101: Work Smarter, Not Harder",
        excerpt: "Learn how to turn one piece of content into ten. Maximize your reach without creating everything from scratch."
    },
    {
        image: "https://images.pexels.com/photos/7947936/pexels-photo-7947936.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=1",
        category: "Finance",
        title: "Setting Your Rates as a Freelancer in Kenya",
        excerpt: "A practical guide to pricing your services, understanding your value, and confidently communicating it to clients."
    }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
    {
        year: '2019',
        title: 'Began My Freelance Journey',
        description: 'Took the leap into the world of virtual assistance, helping my first clients with administrative tasks and discovering my passion for organization.'
    },
    {
        year: '2021',
        title: 'Expanded to Global Clients',
        description: 'Started working with entrepreneurs from around the world, adapting to different time zones and business cultures, and broadening my skill set.'
    },
    {
        year: '2024',
        title: 'Founded the Brenda Callen Brand',
        description: 'Established my official brand to better serve my clients, focusing on a holistic approach to productivity and business support for modern founders.'
    }
];
