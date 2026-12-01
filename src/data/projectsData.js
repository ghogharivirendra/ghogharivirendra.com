/**
 * Centralized Project Configuration
 * ---------------------------------
 * To enable a Live Demo button for any project, set `liveDemoUrl` to its full
 * https:// URL. Leave `liveDemoUrl: null` to display "Demo Coming Soon".
 * To use a real screenshot image instead of the interactive UI preview,
 * place the image in `public/projects/...` and set `screenshotUrl` to its path.
 */

export const PROJECTS_SECTION_META = {
  eyebrow: 'Featured Projects',
  title: 'Selected web applications & e-commerce builds.',
  description:
    'A focused showcase spanning luxury jewellery e-commerce, enterprise Laravel inventory management, and Shopify fashion retail storefronts.',
};

export const PROJECTS_LIST = [
  {
    id: 'jewelry-ecommerce',
    themeVariant: 'luxury',
    category: 'E-commerce Website',
    title: 'Jewellery, Diamond & Gemstone E-Commerce Website',
    subtitle: 'Luxury Online Storefront for Fine Jewellery, Diamonds & Gemstones',
    organization: 'Web Development Project',
    liveDemoUrl: null,
    screenshotUrl: null,
    screenshotAlt:
      'Jewellery, Diamond and Gemstone E-Commerce Website preview showing luxury dark ivory and champagne gold catalog interface',
    overview:
      'A luxury-oriented e-commerce web application crafted for browsing fine jewellery collections, diamonds, and gemstones. Designed around a refined black, ivory, and champagne gold palette with structured product galleries, filtering, wishlist, and shopping cart UI.',
    purpose:
      'Deliver an elevated, intuitive online discovery and shopping experience tailored to high-value jewellery, diamond, and gemstone catalogs across desktop and mobile devices.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'PHP', 'Laravel', 'MySQL', 'AJAX'],
    functionalities: [
      'Jewellery product collections and curated catalog presentation',
      'Dedicated diamond and gemstone category browsing',
      'Detailed product pages with multi-angle image galleries',
      'Interactive product filtering and sorting controls',
      'Shopping cart UI and wishlist UI workflows',
      'Responsive storefront layout across mobile, tablet, and desktop',
    ],
    roleContributions: [
      'Structured product and category layouts with luxury visual hierarchy',
      'Implemented interactive filtering, sorting, wishlist, and cart UI states',
      'Built responsive product detail and gallery interfaces',
      'Integrated backend product and category data handling',
    ],
  },
  {
    id: 'jewelry-management-system',
    themeVariant: 'enterprise',
    category: 'Business Management System',
    title: 'Jewellery, Diamond & Gemstone Management System',
    subtitle: 'Enterprise Inventory, Stock & Role-Based Operations Platform',
    organization: 'Developed at Aviratinfo – Software & Services',
    liveDemoUrl: null,
    screenshotUrl: null,
    screenshotAlt:
      'Jewellery, Diamond and Gemstone Management System dashboard preview with inventory tables and role-based access control',
    overview:
      'A full-featured dynamic Laravel web application developed at Aviratinfo – Software & Services to manage jewellery, diamond, and gemstone inventory operations. Built with normalized MySQL tables, secure authentication, role-based access control, and structured CRUD modules.',
    purpose:
      'Centralize product, category, and stock operations into a secure, reliable business management dashboard with clear permission boundaries for staff and administrators.',
    technologies: ['Laravel', 'PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'AJAX'],
    functionalities: [
      'Jewellery, diamond, and gemstone inventory management',
      'Product and category management with full CRUD operations',
      'Real-time stock tracking and structured update workflows',
      'Secure user authentication and session protection',
      'Role-based access control (RBAC) for operational permissions',
      'MySQL relational database integration and query optimization',
    ],
    roleContributions: [
      'Developed dynamic Laravel controllers, models, middleware, and Blade views',
      'Designed and managed relational MySQL schemas for products, categories, and stock',
      'Implemented secure authentication and role-scoped authorization guards',
      'Built clean, responsive administrative tables and CRUD interfaces',
    ],
  },
  {
    id: 'fashion-shopify-store',
    themeVariant: 'editorial',
    category: 'Shopify E-commerce Website',
    title: 'Fashion & Clothing E-Commerce Store',
    subtitle: 'Modern Editorial Shopify Storefront for Men’s & Women’s Apparel',
    organization: 'Shopify Storefront Development',
    liveDemoUrl: null,
    screenshotUrl: null,
    screenshotAlt:
      'Fashion and Clothing Shopify E-Commerce Store editorial storefront preview with beige, white, and black layout',
    overview:
      'A modern editorial fashion storefront built on Shopify with clean white, beige, and black visual styling. Focused on clear apparel discovery across men’s and women’s categories, variant selection, filtering, wishlist, and cart functionality.',
    purpose:
      'Provide a stylish, fast, and responsive apparel shopping experience that highlights clothing collections with effortless size and color variant selection.',
    technologies: ['Shopify', 'HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'SEO'],
    functionalities: [
      'Curated clothing collections with editorial visual merchandising',
      'Men’s and women’s fashion category navigation',
      'Product detail pages with size and color variation selectors',
      'Interactive product filtering across apparel types',
      'Shopping cart and wishlist user experience',
      'Responsive storefront optimized for mobile and desktop shoppers',
    ],
    roleContributions: [
      'Configured and customized Shopify storefront sections and collection layouts',
      'Structured men’s and women’s navigation, product variants, and filtering',
      'Styled responsive editorial product cards and detail views',
      'Applied clean on-page SEO structure across collections and product pages',
    ],
  },
];
