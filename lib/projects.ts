import { techIcons } from "./techIcons";
import { ShoppingCart, Utensils, Calendar, FilePenLine } from "lucide-react";

export const heroProjects = [
  {
    title: "Next-Commerce",
    description:
      "A full-featured eCommerce platform with admin dashboard,wishlist cart, orders.",
    image: "/projects/next-commerce.png",
    tech: [
      techIcons.nextjs,
      techIcons.react,
      techIcons.mongoDb,
      techIcons.tailwind,
    ],
    liveUrl: "https://next-commerce-hazel-theta.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/Next-Commerce",
    icon: ShoppingCart,
    textColor: "#C6463A",
    bgColor: "#FEF4F3",
  },
  // {
  //   title: "Restaurant Management",
  //   description:
  //     "Manage staff salaries, daily income, and expenses in one simple restaurant management system.",
  //   image: "/projects/restaurant.png",
  //   tech: [
  //     techIcons.nextjs,
  //     techIcons.react,
  //     techIcons.mongoDb,
  //     techIcons.tailwind,
  //   ],
  //   liveUrl: "https://restaurant-management-software-ruddy.vercel.app/",
  //   githubUrl: "https://github.com/aarohimodi/restaurant-management-software",
  //   badge: "Client Project",
  //   icon: Utensils,
  //   textColor: "#FCB057",
  //   bgColor: "#FDF6EB",
  // },
  {
    title: "Movie Booking",
    description:
      "Movie ticket booking application with seat selection, show timing and secure booking system.",
    image: "/projects/movieBooking.png",
    tech: [
      techIcons.nextjs,
      techIcons.react,
      techIcons.mongoDb,
      techIcons.tailwind,
    ],
    liveUrl: "https://next-movie-sigma.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/Next-Movie",
    icon: Calendar,
    textColor: "#2A71B6",
    bgColor: "#EFF4FD",
  },
  {
    title: "Blog App",
    description:
      "A modern blog platform with rich text editor, categories, comments and user authentication.",
    image: "/projects/meghaBlog.png",
    tech: [techIcons.react, techIcons.tailwind, techIcons.appwrite],
    liveUrl: "https://react-blog-app-gamma-rosy.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Blog-App",
    icon: FilePenLine,
    textColor: "#295E25",
    bgColor: "#F6FBF3",
  },
];
export const miniProjects = [
  {
    title: "Weather App",
    description: "Weather application with real-time weather information.",
    image: "/projects/weather.png",
    tech: [techIcons.react, techIcons.api],
    liveUrl: "https://react-weather-app-jet-kappa.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Weather-App",

    bgColor: "#F3F1FA",
    border: "#E3D7EA",
  },
  {
    title: "OTT",
    description: "News application displaying the latest headlines.",
    image: "/projects/ott.png",
    tech: [techIcons.react, techIcons.api],
    liveUrl: "https://react-ott-platform.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-OTT-Platform",
    bgColor: "#F5E5F4",
    border: "#F8DCEA",
  },
  {
    title: "Currency Converter",
    description: "Currency conversion application using live exchange rates.",
    image: "/projects/currency.png",
    tech: [techIcons.react, techIcons.api],
    liveUrl: "https://react-currency-converter-lac.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Currency-Converter",
    bgColor: "#ECF2F9",
    border: "#DAE6FB",
  },
  {
    title: "Todo App",
    description:
      "Task management application with interactive todo functionality.",
    image: "/projects/todo.png",
    tech: [techIcons.react],
    liveUrl: "https://react-todo-context-five.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Todo-Context",
    bgColor: "#F3F1FA",
    border: "#E3D7EA",
    // bgColor: "#F4F2FB",
    // border: "#D8CEE9",
  },
  {
    title: "React Ecommerce",
    description: "Animated typewriter text effect built with React.",
    image: "/projects/Ecom.png",
    tech: [techIcons.react, techIcons.css],
    liveUrl: "https://grocify-nine-delta.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/Grocify",
    bgColor: "#F5E5F4",
    border: "#F8DCEA",
    // bgColor: "#F5F1FA",
    // border: "#E8E1F3",
  },
  {
    title: "Appwrite Ecommerce",
    description: "Animated typewriter text effect built with React.",
    image: "/projects/myEcom.png",
    tech: [techIcons.react, techIcons.css],
    liveUrl: "https://react-appwrite-ecommerce.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Appwrite-Ecommerce",
    bgColor: "#F5E5F4",
    border: "#F8DCEA",
    // bgColor: "#F5F1FA",
    // border: "#E8E1F3",
  },
  {
    title: "Theme Switcher",
    description: "Light and dark theme switcher with smooth UI transitions.",
    image: "/projects/theme.png",
    tech: [techIcons.react, techIcons.css],
    liveUrl: "https://react-theme-switcher-self.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Theme-Switcher",
    bgColor: "#ECF2F9",
    border: "#DAE6FB",
    // bgColor: "#F2F0F8",
    // border: "#D8CEEB",
  },
  {
    title: "Multi Step Form",
    description: "Light and dark theme switcher with smooth UI transitions.",
    image: "/projects/form.png",
    tech: [techIcons.react, techIcons.css],
    liveUrl: "https://react-multi-step-form-two.vercel.app/",
    githubUrl: "https://github.com/aarohimodi/React-Multi-Step-Form",
    bgColor: "#ECF2F9",
    border: "#DAE6FB",
    // bgColor: "#F2F0F8",
    // border: "#D8CEEB",
  },
];

export const wordpressProjects = [
  {
    title: "Wealth Management",
    description:
      "A financial platform for mutual fund investments, SIPs, and wealth management services.",
    image: "/projects/live/fundspru.png",
    tech: ["Wordpress", "Elementor", "Responsive"],
    liveUrl: "https://fundspru.com/",
  },
  {
    title: "Education & Childcare",
    description:
      "A childcare and early education website showcasing learning programs, kindergarten services, and child development activities.",
    image: "/projects/live/little.png",
    tech: ["Wordpress", "Divi", "Responsive"],
    liveUrl: "https://littlelearners.com.au/",
  },
  {
    title: "Media & Video Production",
    description:
      "A creative agency website showcasing video production, branded content, motion graphics, and animation services.",
    image: "/projects/live/jhon.png",
    tech: ["Wordpress", "Elementor", "Responsive"],
    liveUrl: "https://johnsonmediaco.com/",
  },
  {
    title: "Food & Beverage",
    description:
      "A dairy and food brand website showcasing artisanal cheese, farm-fresh products, online shopping, and café services.",
    image: "/projects/live/abc.png",
    tech: ["Wordpress", "Elementor", "Responsive"],
    liveUrl: "https://abcfarms.com/",
  },
  {
    title: "Travel & Hospitality",
    description:
      "A luxury waterfront accommodation website showcasing holiday stays, property amenities, and local experiences.",
    image: "/projects/live/wobby.png",
    tech: ["Wordpress", "Elementor", "Responsive"],
    liveUrl: "https://wobbywaters.com.au/",
  },
  {
    title: "Architecture & Interior Design",
    description:
      "A professional architecture website showcasing home extensions, interior design, planning, and construction services.",
    image: "/projects/live/interior.png",
    tech: ["Wordpress", "Elementor", "Responsive"],
    liveUrl: "https://extensionarchitecture.co.uk/",
  },
];
