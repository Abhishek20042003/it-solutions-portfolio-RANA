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
    desc: "We create high-performance e-commerce websites that empower businesses to grow their online presence and increase sales. Our solutions are designed with a strong focus on user experience, security, and scalability. From seamless product browsing and secure checkout flows to real-time inventory tracking and advanced analytics, we ensure your online store delivers a fast, reliable, and engaging shopping experience across all devices.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625205/ecommerce_x1lxv3.png",
    points: [
      "Secure and scalable payment gateway integration",
      "Smart inventory management with real-time stock updates",
      "Sales insights, customer behavior tracking, and analytics",
      "Mobile-first, SEO-optimized, and conversion-focused design",
    ],
  },
  {
    title: "Food Delivery Platforms",
    desc: "Our food delivery platform solutions are built to help restaurants, cloud kitchens, and delivery startups operate efficiently and scale faster. We deliver end-to-end systems that manage orders, deliveries, payments, and customer engagement in real time. With a focus on performance and reliability, our platforms ensure smooth operations even during peak hours and high traffic.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625095/food_r0hxbt.jpg",
    points: [
      "Real-time order and delivery tracking with live status updates",
      "Multi-restaurant and vendor management dashboards",
      "Smart driver assignment and delivery management tools",
      "Customer loyalty programs, discounts, and push notifications",
    ],
  },
  {
    title: "Business Management Systems",
    desc: "We develop robust business management systems that help organizations streamline operations, improve collaboration, and make informed decisions. Our custom-built CRM and ERP solutions provide centralized control over data, workflows, and reporting. By automating routine processes and delivering actionable insights, we enable businesses to operate more efficiently and scale with confidence.",
    img: "https://res.cloudinary.com/dqawto0z4/image/upload/v1765625132/bussiness_wprupt.jpg",
    points: [
      "Custom CRM solutions aligned with your business workflows",
      "ERP integration and automation for operational efficiency",
      "Advanced dashboards, reports, and data-driven insights",
      "Secure role-based access and permissions management",
    ],
  },
];
