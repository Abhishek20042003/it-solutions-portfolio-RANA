export const navigateToSection = (id) => {
  // Change endpoint (hash) without reload
  window.history.pushState({}, "", `#${id}`);

  // Scroll to section
  document.getElementById(id)?.scrollIntoView({
    behavior: "smooth",
  });
};

export const solutions = [
  {
    title: "E-commerce Websites",
    desc: "Full-featured online stores with payment integration, inventory management, and analytics.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625205/ecommerce_x1lxv3.png",
    points: [
      "Secure payment gateways",
      "Inventory management system",
      "Customer analytics dashboard",
      "Mobile-responsive design",
    ],
  },
  {
    title: "Food Delivery Platforms",
    desc: "End-to-end solutions for restaurants and delivery services with real-time tracking.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625095/food_r0hxbt.jpg",
    points: [
      "Real-time order tracking",
      "Multi-restaurant support",
      "Driver management system",
      "Customer loyalty programs",
    ],
  },
  {
    title: "Business Management Systems",
    desc: "Admin dashboards, CRM, and ERP systems to streamline your operations.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625132/bussiness_wprupt.jpg",
    points: [
      "Custom CRM solutions",
      "ERP integration",
      "Advanced reporting & analytics",
      "Role-based access control",
    ],
  },
];
