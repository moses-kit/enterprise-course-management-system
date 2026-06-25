import {
  BlogPost,
  Category,
  Certificate,
  Course,
  Instructor,
  Invoice,
  Notification,
  PricingPlan,
} from "../models";

export const CATEGORIES: Category[] = [
  { id: "1", name: "Web Development", icon: "code", courseCount: 1240, color: "#3b82f6" },
  { id: "2", name: "Data Science", icon: "bar-chart-3", courseCount: 860, color: "#0ea5e9" },
  { id: "3", name: "Business", icon: "briefcase", courseCount: 970, color: "#22c55e" },
  { id: "4", name: "Design", icon: "palette", courseCount: 640, color: "#f59e0b" },
  { id: "5", name: "Marketing", icon: "megaphone", courseCount: 520, color: "#ef4444" },
  { id: "6", name: "Cloud & DevOps", icon: "cloud", courseCount: 410, color: "#6366f1" },
  { id: "7", name: "Cybersecurity", icon: "shield", courseCount: 380, color: "#14b8a6" },
  { id: "8", name: "Leadership", icon: "users", courseCount: 290, color: "#8b5cf6" },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: "i1",
    name: "Dr. Sarah Chen",
    title: "Senior Software Architect",
    avatar: "/instructors/instructor-1.jpg",
    rating: 4.9,
    studentCount: 184200,
    courseCount: 12,
    bio: "Sarah has 15+ years building large-scale systems at top tech firms and has trained thousands of engineers worldwide.",
  },
  {
    id: "i2",
    name: "Marcus Johnson",
    title: "Lead Data Scientist",
    avatar: "/instructors/instructor-2.jpg",
    rating: 4.8,
    studentCount: 142800,
    courseCount: 9,
    bio: "Marcus specializes in machine learning and analytics, helping teams turn data into decisions.",
  },
  {
    id: "i3",
    name: "Aisha Patel",
    title: "Product Design Director",
    avatar: "/instructors/instructor-3.jpg",
    rating: 4.9,
    studentCount: 98600,
    courseCount: 7,
    bio: "Aisha leads design at a Fortune 500 company and is passionate about teaching user-centered design.",
  },
  {
    id: "i4",
    name: "David Okoro",
    title: "Cloud Solutions Expert",
    avatar: "/instructors/instructor-4.jpg",
    rating: 4.7,
    studentCount: 76400,
    courseCount: 11,
    bio: "David is an AWS-certified architect who has migrated dozens of enterprises to the cloud.",
  },
];

function buildModules() {
  return [
    {
      id: "m1",
      title: "Getting Started",
      lessons: [
        { id: "l1", title: "Course Introduction", duration: "6:20", type: "video" as const, preview: true, completed: true },
        { id: "l2", title: "Setting Up Your Environment", duration: "12:45", type: "video" as const, completed: true },
        { id: "l3", title: "Core Concepts Overview", duration: "9:10", type: "reading" as const, completed: true },
      ],
    },
    {
      id: "m2",
      title: "Building the Foundation",
      lessons: [
        { id: "l4", title: "Architecture Patterns", duration: "18:30", type: "video" as const, completed: true },
        { id: "l5", title: "Hands-on Project Setup", duration: "22:15", type: "video" as const, completed: false },
        { id: "l6", title: "Module 2 Quiz", duration: "10:00", type: "quiz" as const, completed: false },
      ],
    },
    {
      id: "m3",
      title: "Advanced Techniques",
      lessons: [
        { id: "l7", title: "Performance Optimization", duration: "24:50", type: "video" as const, completed: false },
        { id: "l8", title: "Security Best Practices", duration: "19:40", type: "video" as const, completed: false },
        { id: "l9", title: "Capstone Assignment", duration: "—", type: "assignment" as const, completed: false },
      ],
    },
  ];
}

const REVIEWS = [
  { id: "r1", studentName: "Emily Roberts", avatar: "/students/student-1.jpg", rating: 5, date: "2 weeks ago", comment: "Absolutely fantastic course. The instructor explains complex topics in a way that's easy to follow." },
  { id: "r2", studentName: "James Wilson", avatar: "/students/student-2.jpg", rating: 5, date: "1 month ago", comment: "Best investment in my career. The projects are practical and relevant to real-world work." },
  { id: "r3", studentName: "Lin Mei", avatar: "/students/student-3.jpg", rating: 4, date: "1 month ago", comment: "Great content overall. Would love even more deep-dive examples in the advanced section." },
];

const courseSeeds: Array<Partial<Course> & { title: string; category: string; price: number; instructor: Instructor }> = [
  { title: "Complete Full-Stack Web Development Bootcamp", category: "Web Development", level: "Beginner", price: 89.99, originalPrice: 199.99, instructor: INSTRUCTORS[0], bestseller: true },
  { title: "Machine Learning A-Z: Hands-On Python & R", category: "Data Science", level: "Intermediate", price: 94.99, originalPrice: 209.99, instructor: INSTRUCTORS[1], bestseller: true },
  { title: "UX/UI Design Masterclass: Figma to Production", category: "Design", level: "Beginner", price: 74.99, originalPrice: 159.99, instructor: INSTRUCTORS[2] },
  { title: "AWS Certified Solutions Architect", category: "Cloud & DevOps", level: "Advanced", price: 109.99, originalPrice: 249.99, instructor: INSTRUCTORS[3], bestseller: true },
  { title: "Digital Marketing Strategy & Analytics", category: "Marketing", level: "Intermediate", price: 69.99, originalPrice: 149.99, instructor: INSTRUCTORS[1] },
  { title: "Advanced TypeScript & Angular Architecture", category: "Web Development", level: "Advanced", price: 99.99, originalPrice: 219.99, instructor: INSTRUCTORS[0] },
  { title: "Data Visualization with D3 & Tableau", category: "Data Science", level: "Intermediate", price: 79.99, originalPrice: 169.99, instructor: INSTRUCTORS[1] },
  { title: "Cybersecurity Fundamentals & Ethical Hacking", category: "Cybersecurity", level: "Beginner", price: 84.99, originalPrice: 189.99, instructor: INSTRUCTORS[3] },
  { title: "Leadership & Team Management Essentials", category: "Leadership", level: "Beginner", price: 59.99, originalPrice: 129.99, instructor: INSTRUCTORS[2] },
  { title: "Product Management: From Idea to Launch", category: "Business", level: "Intermediate", price: 89.99, originalPrice: 199.99, instructor: INSTRUCTORS[0] },
  { title: "Brand Identity & Graphic Design Pro", category: "Design", level: "Intermediate", price: 72.99, originalPrice: 154.99, instructor: INSTRUCTORS[2] },
  { title: "Kubernetes & Container Orchestration", category: "Cloud & DevOps", level: "Advanced", price: 104.99, originalPrice: 229.99, instructor: INSTRUCTORS[3] },
];

export const COURSES: Course[] = courseSeeds.map((seed, idx) => {
  const slug = seed.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const rating = 4.5 + (idx % 5) * 0.1;
  return {
    id: `c${idx + 1}`,
    title: seed.title,
    slug,
    subtitle: "Master in-demand skills with hands-on projects and real-world examples.",
    description:
      "This comprehensive course takes you from the fundamentals all the way to advanced, production-ready techniques. You'll work through guided projects, quizzes, and assignments designed by industry experts to build genuine, job-ready expertise.",
    category: seed.category,
    level: seed.level as Course["level"],
    language: "English",
    price: seed.price,
    originalPrice: seed.originalPrice,
    rating: Math.round(rating * 10) / 10,
    reviewCount: 1200 + idx * 437,
    studentCount: 8400 + idx * 2310,
    duration: `${12 + idx} hours`,
    lessonCount: 42 + idx * 3,
    thumbnail: `/courses/course-${(idx % 8) + 1}.jpg`,
    instructor: seed.instructor,
    modules: buildModules(),
    requirements: [
      "A computer with internet access",
      "No prior experience required — we start from the basics",
      "Willingness to learn and practice",
    ],
    outcomes: [
      "Build real-world projects from scratch",
      "Understand industry best practices and patterns",
      "Earn a verifiable certificate of completion",
      "Be ready for relevant professional roles",
    ],
    reviews: REVIEWS,
    bestseller: seed.bestseller,
    updatedAt: "December 2025",
    status: "published",
  };
});

export const BLOG_POSTS: BlogPost[] = [
  { id: "b1", title: "10 Skills Every Developer Needs in 2026", excerpt: "The tech landscape evolves fast. Here are the skills that will keep you competitive and in demand.", author: "Sarah Chen", authorAvatar: "/instructors/instructor-1.jpg", date: "Dec 18, 2025", category: "Career", image: "/blog/blog-1.jpg", readTime: "6 min read" },
  { id: "b2", title: "How AI Is Transforming Online Education", excerpt: "From personalized learning paths to instant feedback, AI is reshaping how we learn.", author: "Marcus Johnson", authorAvatar: "/instructors/instructor-2.jpg", date: "Dec 12, 2025", category: "Technology", image: "/blog/blog-2.jpg", readTime: "8 min read" },
  { id: "b3", title: "Building a Learning Culture in Your Organization", excerpt: "Continuous learning is a competitive advantage. Here's how to make it stick.", author: "Aisha Patel", authorAvatar: "/instructors/instructor-3.jpg", date: "Dec 5, 2025", category: "Business", image: "/blog/blog-3.jpg", readTime: "5 min read" },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Free",
    price: 0,
    period: "forever",
    description: "Perfect for getting started and exploring the platform.",
    features: ["Access to 50+ free courses", "Community support", "Course completion tracking", "Mobile access"],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: 29,
    period: "month",
    description: "For serious learners who want unlimited access.",
    features: ["Unlimited course access", "Verified certificates", "Offline downloads", "Priority support", "Learning paths & assessments", "Quiz & assignment grading"],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: 0,
    period: "custom",
    description: "For teams and organizations at scale.",
    features: ["Everything in Professional", "Team management dashboard", "Advanced analytics & reporting", "SSO & SCIM provisioning", "Dedicated success manager", "Custom branding & domains"],
    cta: "Contact Sales",
  },
];

export const NOTIFICATIONS: Notification[] = [
  { id: "n1", title: "New lesson available", message: "Module 3 of Full-Stack Bootcamp is now live.", time: "5 min ago", read: false, type: "course" },
  { id: "n2", title: "Assignment graded", message: "You scored 92% on your Architecture assignment.", time: "1 hour ago", read: false, type: "success" },
  { id: "n3", title: "Upcoming deadline", message: "Capstone project is due in 3 days.", time: "3 hours ago", read: false, type: "warning" },
  { id: "n4", title: "Welcome to EduLearn", message: "Complete your profile to get personalized recommendations.", time: "2 days ago", read: true, type: "info" },
];

export const CERTIFICATES: Certificate[] = [
  { id: "cert1", courseTitle: "UX/UI Design Masterclass", studentName: "Alex Morgan", issuedDate: "Nov 28, 2025", credentialId: "EDU-2025-UX-8842" },
  { id: "cert2", courseTitle: "Digital Marketing Strategy", studentName: "Alex Morgan", issuedDate: "Oct 15, 2025", credentialId: "EDU-2025-DM-5519" },
];

export const INVOICES: Invoice[] = [
  { id: "INV-1042", courseTitle: "Complete Full-Stack Web Development", date: "Dec 10, 2025", amount: 89.99, status: "paid", method: "Visa •••• 4242" },
  { id: "INV-1038", courseTitle: "Machine Learning A-Z", date: "Nov 22, 2025", amount: 94.99, status: "paid", method: "PayPal" },
  { id: "INV-1031", courseTitle: "UX/UI Design Masterclass", date: "Oct 12, 2025", amount: 74.99, status: "paid", method: "MTN Mobile Money" },
  { id: "INV-1024", courseTitle: "Cloud Architect Bundle", date: "Sep 30, 2025", amount: 109.99, status: "refunded", method: "Visa •••• 4242" },
];
