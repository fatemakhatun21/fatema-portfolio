export const projectsData = [
  {
    slug: "pizzahub",
    title: "PizzaHub",
    category: "Food Ordering & Vendor Management",
    tagline: "A full-stack pizza ordering and vendor management platform.",
    description:
      "PizzaHub is a full-stack web application where customers can discover pizzas, browse menus, and place orders. Vendors can manage their menu items and premium subscriptions, while administrators manage users, menus, and transactions.",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    screenshot: "/pizzahub.png",
    hasScreenshot: true,
    liveUrl: "https://pizza-hub-client-nine.vercel.app",
    githubUrl: "https://github.com/fatemakhatun21/pizza-hub-client",
    backendGithubUrl: "https://github.com/fatemakhatun21/pizza-hub-server",
    status: "Completed",
    features: [
      {
        title: "Pizza Browsing & Filtering",
        description:
          "Customers can browse pizzas and filter menu items by category, location, and search preferences.",
        isDraft: false,
      },
      {
        title: "Online Pizza Ordering",
        description:
          "Customers can discover available pizzas and place orders through the platform.",
        isDraft: false,
      },
      {
        title: "Vendor Dashboard",
        description:
          "Vendors can manage their pizza menu items and premium subscriptions.",
        isDraft: false,
      },
      {
        title: "Admin Dashboard",
        description:
          "Administrators can manage platform users, menu items, and transactions.",
        isDraft: false,
      },
    ],
    challenges: [
      {
        title: "Multi-Role Application Architecture",
        description:
          "Organizing customer, vendor, and administrator workflows within a single application.",
        isDraft: false,
      },
      {
        title: "Frontend and Backend Integration",
        description:
          "Connecting dynamic menu data and management operations through REST APIs and MongoDB.",
        isDraft: false,
      },
    ],
    futureImprovements: [
      {
        title: "Real-Time Order Tracking",
        description:
          "Introduce live order status updates for customers.",
        isDraft: false,
      },
      {
        title: "Customer Reviews & Ratings",
        description:
          "Allow customers to review pizzas and rate their ordering experience.",
        isDraft: false,
      },
    ],
  },
  {
    slug: "togetherforgood",
    title: "TogetherForGood",
    category: "Community Event Management",
    tagline: "Discover, organize, and participate in community events.",
    description:
      "TogetherForGood is a full-stack community event management platform that enables users to discover upcoming events, organize community activities, and participate in meaningful social initiatives.",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Better Auth",
    ],
    screenshot: "/togetherforgood.png",
    hasScreenshot: true,
    liveUrl: "https://together-for-good-client.vercel.app",
    githubUrl: "https://github.com/fatemakhatun21/together-for-good-client",
    backendGithubUrl: "https://github.com/fatemakhatun21/together-for-good-server",
    status: "Completed",
    features: [
      {
        title: "Community Event Discovery",
        description:
          "Browse upcoming community events and explore detailed event information.",
        isDraft: false,
      },
      {
        title: "Event Management",
        description:
          "Create, edit, and manage community events through creator-specific access.",
        isDraft: false,
      },
      {
        title: "User Authentication",
        description:
          "Register and sign in using email and password authentication.",
        isDraft: false,
      },
      {
        title: "Dynamic Event Data",
        description:
          "Access and manage event information through REST APIs connected to MongoDB.",
        isDraft: false,
      },
    ],
    challenges: [
      {
        title: "Protected Event Management",
        description:
          "Managing authenticated user access and event ownership.",
        isDraft: false,
      },
      {
        title: "Dynamic Data Integration",
        description:
          "Integrating event creation, updates, and retrieval with backend APIs.",
        isDraft: false,
      },
    ],
    futureImprovements: [
      {
        title: "Event Notifications",
        description:
          "Introduce automated reminders for upcoming community events.",
        isDraft: false,
      },
      {
        title: "Interactive Event Maps",
        description:
          "Display event locations through an interactive map.",
        isDraft: false,
      },
    ],
  },
  {
    slug: "bazardor",
    title: "BazarDor",
    category: "Commodity & Market Tracker",
    tagline: "Daily grocery prices and commodity market tracking platform.",
    description:
      "BazarDor is a web application designed to help consumers in Bangladesh explore grocery prices and essential product categories through a clean and responsive interface.",
    technologies: [
      "Next.js",
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "MongoDB",
      "Better Auth",
    ],
    screenshot: "/bazardor.png",
    hasScreenshot: true,
    liveUrl: "https://bazar-dor-fatema8.vercel.app",
    githubUrl: "https://github.com/fatemakhatun21/bazar-dor",
    backendGithubUrl: null,
    status: "Completed",
    features: [
      {
        title: "Categorized Grocery Directory",
        description:
          "Browse essential groceries across multiple product categories.",
        isDraft: false,
      },
      {
        title: "Market Price Listings",
        description:
          "View listed grocery and commodity prices in an organized interface.",
        isDraft: false,
      },
      {
        title: "User Authentication",
        description:
          "Register and sign in using email and password authentication.",
        isDraft: false,
      },
      {
        title: "Responsive Navigation",
        description:
          "Explore grocery categories seamlessly across desktop and mobile devices.",
        isDraft: false,
      },
    ],
    challenges: [
      {
        title: "Market Data Organization",
        description:
          "Structuring grocery products, categories, and pricing information.",
        isDraft: false,
      },
      {
        title: "Responsive User Experience",
        description:
          "Presenting market information clearly across different screen sizes.",
        isDraft: false,
      },
    ],
    futureImprovements: [
      {
        title: "Historical Price Trends",
        description:
          "Introduce interactive charts to visualize grocery price changes over time.",
        isDraft: false,
      },
      {
        title: "Price Comparison",
        description:
          "Allow users to compare commodity prices across different markets.",
        isDraft: false,
      },
    ],
  },
];

export function getProjectBySlug(slug) {
  return projectsData.find((p) => p.slug === slug);
}