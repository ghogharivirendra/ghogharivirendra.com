export const SITE_URL = 'https://ghogharivirendra.github.io';

export const WHATSAPP_NUMBER_DISPLAY = '+91 97240 78772';
export const WHATSAPP_NUMBER_RAW = '919724078772';
export const WHATSAPP_PREFILL_TEXT =
  'Hello Virendra, I visited your portfolio website and would like to connect with you regarding a professional opportunity.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(
  WHATSAPP_PREFILL_TEXT
)}`;

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const PERSONAL_INFO = {
  name: 'Virendra Ghoghari',
  uppercaseName: 'VIRENDRA GHOGHARI',
  title: 'Laravel Developer',
  animatedSubtitles: [
    'PHP & MySQL Backend Engineering',
    'Structured MVC & Database Systems',
    'Maintainable Laravel Applications',
  ],
  location: 'Surat, Gujarat, India',
  phoneDisplay: '+91 97240 78772',
  phoneHref: 'tel:+919724078772',
  email: {
    value: 'ghoghariviru444@gmail.com',
    href: 'mailto:ghoghariviru444@gmail.com?subject=Opportunity%20via%20Portfolio',
    isPlaceholder: false,
    note: 'Direct email',
  },
  github: {
    username: 'ghogharivirendra',
    label: 'github.com/ghogharivirendra',
    href: 'https://github.com/ghogharivirendra',
    isPlaceholder: false,
  },
  linkedin: {
    label: 'linkedin.com/in/virendra-ghoghari-82870a2b6',
    href: 'https://www.linkedin.com/in/virendra-ghoghari-82870a2b6',
    isPlaceholder: false,
    note: 'LinkedIn profile',
  },
  resume: {
    href: '/Virendra-Ghoghari-Resume.pdf',
    fileName: 'Virendra-Ghoghari-Resume.pdf',
    isPlaceholder: false,
    note: 'Official resume PDF',
  },
  heroSummary:
    'Backend-focused Laravel Developer building structured PHP applications, relational MySQL architectures, and clean, maintainable web systems from Surat, Gujarat.',
};

export const ABOUT_CONTENT = {
  eyebrow: 'About Me',
  heading: 'Engineering reliable backend foundations with clarity and discipline.',
  paragraphs: [
    'My path into web development began during my Bachelor of Computer Applications (BCA, 2021–2025), where core programming and database concepts turned into a focused commitment to server-side web engineering.',
    'Working hands-on with PHP and Laravel, I enjoy translating business workflows into clean MVC structures, predictable routing, secure authentication layers, and well-indexed MySQL schemas.',
    'From my Laravel Trainee period to my current role as a Junior Laravel Developer at Aviratinfo – Software & Services, my day-to-day focus has centered on writing maintainable code, resolving complex bugs, refining database queries, and collaborating closely with team members.',
    'My goal is to continue deepening my Laravel architecture and database performance expertise while delivering dependable software that teams and businesses can rely on long-term.',
  ],
  profileFacts: [
    { label: 'Role', value: 'Junior Laravel Developer' },
    { label: 'Organization', value: 'Aviratinfo – Software & Services' },
    { label: 'Core Stack', value: 'PHP, Laravel & MySQL' },
    { label: 'Location', value: 'Surat, Gujarat, India' },
    { label: 'Education', value: 'BCA (2021–2025)' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'backend',
    category: 'Backend',
    description: 'Server-side application logic, MVC architecture, and authentication workflows.',
    items: [
      { name: 'PHP', tag: 'Server Language' },
      { name: 'Laravel', tag: 'MVC Framework' },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    description: 'Relational data modeling, structured queries, and data integrity.',
    items: [{ name: 'MySQL', tag: 'Relational DBMS' }],
  },
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'Responsive interfaces, semantic markup, and client-side interactivity.',
    items: [
      { name: 'HTML5', tag: 'Semantic Markup' },
      { name: 'CSS3', tag: 'Layout & Styling' },
      { name: 'JavaScript', tag: 'Client Logic' },
      { name: 'Bootstrap', tag: 'UI Framework' },
    ],
  },
  {
    id: 'tools',
    category: 'Tools',
    description: 'Version control, collaborative branching, and repository management.',
    items: [
      { name: 'Git', tag: 'Version Control' },
      { name: 'GitHub', tag: 'Code Hosting' },
    ],
  },
  {
    id: 'additional',
    category: 'Additional',
    description: 'Supporting web technologies, ecommerce familiarity, QA, and media skills.',
    items: [
      { name: 'AJAX', tag: 'Async Requests' },
      { name: 'jQuery', tag: 'DOM Utilities' },
      { name: 'SEO', tag: 'Search Optimization' },
      { name: 'Shopify', tag: 'Ecommerce Platform' },
      { name: 'Software Testing', tag: 'Quality Assurance' },
      { name: 'Video Editing', tag: 'Media Production' },
    ],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'aviratinfo',
    role: 'Junior Laravel Developer',
    company: 'Aviratinfo – Software & Services',
    duration: '2026 – Present',
    status: 'Current Role',
    responsibilities: [
      'Developing and maintaining Laravel applications',
      'Working with MySQL databases',
      'Fixing bugs and improving application performance',
      'Collaborating with team members',
    ],
  },
  {
    id: 'trainee',
    role: 'Laravel Trainee Developer',
    company: 'Trainee Program',
    duration: 'April 2025 – July 2025',
    status: '4 Months',
    responsibilities: [
      'Learning PHP, Laravel and DBMS',
      'Assisting in backend functionality',
      'Database design and queries',
      'Building practice modules and projects',
    ],
  },
];

export const FEATURED_PROJECT = {
  eyebrow: 'Featured Project',
  title: 'Jewelry, Diamond & Gemstone Management System',
  subtitle: 'Dynamic Laravel Web Application for Inventory, Catalog & Role-Based Operations',
  overview:
    'A full-featured dynamic web application built with Laravel and MySQL to manage jewelry, diamond, and gemstone inventory workflows. Engineered around clean CRUD modules, structured relational tables, secure user authentication, role-based access control, and a responsive administrative interface.',
  technologies: [
    'Laravel',
    'PHP',
    'MySQL',
    'HTML5',
    'CSS3',
    'JavaScript',
    'AJAX',
    'Bootstrap',
  ],
  responsibilities: [
    'Dynamic web application development using Laravel',
    'Jewellery, diamond and gemstone inventory management',
    'Product, category and stock CRUD operations',
    'Secure authentication and session management',
    'Role-based access control (RBAC) for operational permissions',
    'MySQL database schema design and query management',
    'Responsive user interface development for desktop and tablet workflows',
  ],
  functionalities: [
    {
      title: 'Inventory Management',
      detail:
        'Structured tracking for jewelry items, loose diamonds, and gemstones with category-level organization and stock availability records.',
    },
    {
      title: 'Product, Category & Stock CRUD',
      detail:
        'Validated create, read, update, and delete flows keeping catalog records and stock entries synchronized in MySQL.',
    },
    {
      title: 'Authentication & Role-Based Access',
      detail:
        'Protected routes and role-scoped permissions ensuring users only access authorized modules and administrative actions.',
    },
    {
      title: 'MySQL Database Operations',
      detail:
        'Normalized tables linking categories, products, and stock updates with clean Eloquent relationships and query discipline.',
    },
  ],
  placeholders: [
    {
      label: 'Screenshots Placeholder',
      description: 'Replace interactive architecture preview with verified application screenshots when ready.',
    },
    {
      label: 'Repository Link Placeholder',
      description: 'Add public or private case-study repository URL when permitted.',
    },
    {
      label: 'Live Demo Placeholder',
      description: 'No public demo URL is claimed — add staging link only if deployed.',
    },
  ],
};

export const EDUCATION_LIST = [
  {
    id: 'bca',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Shree Uttar Gujarat BCA College',
    duration: '2021 – 2025',
    level: 'Undergraduate Degree',
    focus: 'Core software development, database management systems, web technologies, and programming fundamentals.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (12th)',
    institution: 'I. P. Savani High School',
    duration: '2019 – 2020',
    level: 'Higher Secondary',
    focus: 'Foundational academic preparation leading into undergraduate computer applications.',
  },
];

export const HERO_CODE_TABS = [
  {
    id: 'controller',
    filename: 'InventoryController.php',
    language: 'PHP / Laravel',
    code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Product;
use App\\Models\\Category;
use Illuminate\\Http\\Request;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $items = Product::with('category')
            ->when($request->category_id, fn ($q, $id) =>
                $q->where('category_id', $id)
            )
            ->latest('updated_at')
            ->paginate(12);

        return view('inventory.index', [
            'items'      => $items,
            'categories' => Category::orderBy('name')->get(),
        ]);
    }
}`,
  },
  {
    id: 'middleware',
    filename: 'EnsureRoleAccess.php',
    language: 'RBAC Middleware',
    code: `<?php

namespace App\\Http\\Middleware;

use Closure;
use Illuminate\\Http\\Request;

class EnsureRoleAccess
{
    public function handle(Request $request, Closure $next, string ...$roles)
    {
        $user = $request->user();

        if (! $user || ! in_array($user->role, $roles, true)) {
            abort(403, 'Unauthorized module access.');
        }

        return $next($request);
    }
}`,
  },
  {
    id: 'schema',
    filename: '2025_inventory_schema.sql',
    language: 'MySQL',
    code: `CREATE TABLE categories (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  slug VARCHAR(140) NOT NULL UNIQUE
);

CREATE TABLE products (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_id BIGINT UNSIGNED NOT NULL,
  sku VARCHAR(64) NOT NULL UNIQUE,
  material_type ENUM('jewelry', 'diamond', 'gemstone') NOT NULL,
  stock_qty INT UNSIGNED NOT NULL DEFAULT 0,
  updated_at TIMESTAMP NULL,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);`,
  },
];
