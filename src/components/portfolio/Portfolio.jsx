import { useEffect, useRef, useState } from "react";
import "./portfolio.css";

import { motion, useInView, useScroll, useTransform } from "motion/react";

const items = [
  {
    id: 1,
    img: "/shopORa.jpg",
    title: "ShopOra — Enterprise-Scale Microservices E-Commerce Platform",
    desc: "Built a production-ready e-commerce platform using Next.js and React with a microservices architecture. Implemented Product, Order, Payment, Auth, and Email services using Express, Fastify, and Hono, with Kafka-based event-driven communication. Integrated Stripe Checkout & Webhooks, JWT authentication with RBAC, shared Prisma schemas in a Turborepo monorepo, and a responsive admin dashboard with analytics.",
    link: "/",
  },
  {
    id: 2,
    img: "/chaTChat.jpg",
    title: "Real-Time Chat Application",
    desc: "Developed a real-time chat application using React, Node.js, Express, and Socket.io. Implemented custom JWT authentication, online/offline presence, typing indicators, notifications, and image uploads. Built secure REST APIs with rate limiting, managed global state with Zustand, integrated email notifications, and designed a responsive UI using Tailwind CSS and DaisyUI.",
    link: "/",
  },
  {
    id: 3,
    img: "/realEstate.jpg",
    title: "RealEstate Platform — Full-Stack Web Application",
    desc: "Created a full-stack real estate platform using React, Express, Prisma, and MongoDB. Implemented JWT-based authentication, protected routes, CRUD operations, real-time chat, interactive maps, and property listings. Focused on responsive design, accessibility, and performance optimization across devices.",
    link: "/",
  },
  {
    id: 4,
    img: "/dashboard.jpg",
    title: "Admin Dashboard — React / Next.js Application",
    desc: "Built a production-ready admin dashboard using Next.js, React, Tailwind CSS, ShadCN UI, and Radix UI. Implemented role-based access control, advanced data tables, charts, form validation with React Hook Form & Zod, and server-side data fetching. Designed reusable components with a strong focus on UX and accessibility.",
    link: "/",
  },
  {
    id: 5,
    img: "/3D-animated.jpg",
    title: "3D Animated Portfolio Website",
    desc: "Designed and developed an interactive 3D animated portfolio using React, Framer Motion, and Three.js. Implemented scroll-based animations, parallax effects, motion variants, and responsive layouts. Optimized performance with lazy loading and ensured smooth user experience across devices.",
    link: "/",
  },
];

const imgVariants = {
  initial: {
    x: -500,
    y: 500,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: "easeInOut",
    },
  },
};
const textVariants = {
  initial: {
    x: 500,
    y: 500,
    opacity: 0,
  },
  animate: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
      staggerChildren: 0.1,
    },
  },
};

const ListItem = ({ item }) => {
  const ref = useRef();

  const isInView = useInView(ref, { margin: "-100px" });

  return (
    <div className="pItem" ref={ref}>
      <motion.div
        variants={imgVariants}
        animate={isInView ? "animate" : "initial"}
        className="pImg"
      >
        <img src={item.img} alt="" />
      </motion.div>
      <motion.div
        variants={textVariants}
        animate={isInView ? "animate" : "initial"}
        className="pText"
      >
        <motion.h1 variants={textVariants}>{item.title}</motion.h1>
        <motion.p variants={textVariants}>{item.desc}</motion.p>
        <motion.a variants={textVariants} href={item.link}>
          <button>View Project</button>
        </motion.a>
      </motion.div>
    </div>
  );
};

const Portfolio = () => {
  const [containerDistance, setContainerDistance] = useState();
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setContainerDistance(rect.left);
    }
  }, []);

  const { scrollYProgress } = useScroll({ target: ref });

  const xTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -window.innerWidth * items.length]
  );

  return (
    <div className="portfolio" ref={ref}>
      <motion.div className="pList" style={{ x: xTranslate }}>
        <div
          className="empty"
          style={{ width: window.innerWidth - containerDistance }}
        />
        {items.map((item) => (
          <ListItem item={item} key={item.id} />
        ))}
      </motion.div>
      <section />
      <section />
      <section />
      <section />
      <section />
      <div className="pProgress">
        <svg width="100%" height="100%" viewBox="0 0 160 160">
          <circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#ddd"
            strokeWidth={20}
          />
          <motion.circle
            cx="80"
            cy="80"
            r="70"
            fill="none"
            stroke="#dd4c62"
            strokeWidth={20}
            style={{ pathLength: scrollYProgress }}
            transform="rotate(-90 80 80)"
          />
        </svg>
      </div>
    </div>
  );
};

export default Portfolio;
