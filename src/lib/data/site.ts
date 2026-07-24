/** Central site configuration and contact details (dummy data). */

export const site = {
  name: "LearnMate Academy",
  tagline: "Confident learners. Brighter futures.",
  description:
    "LearnMate Academy is a premium after-school coaching institute for Maths and English, helping students from ages 4–16 build strong foundations, exam confidence and a lifelong love of learning.",
  url: "https://learnmate-academy.example.com",
  email: "hello@learnmate.academy",
  phoneDisplay: "+91 12345 67890",
  phoneHref: "tel:+911234567890",
  whatsappNumber: "911234567890",
  whatsappHref:
    "https://wa.me/911234567890?text=Hi%20LearnMate%20Academy%2C%20I%27d%20like%20to%20know%20more%20about%20your%20courses.",
  address: "3rd Floor, Skyline Business Park, MG Road, Bengaluru 560001",
  hours: "Mon–Sat: 9:00 AM – 7:00 PM",
  social: {
    facebook: "https://facebook.com/learnmateacademy",
    instagram: "https://instagram.com/learnmateacademy",
    youtube: "https://youtube.com/@learnmateacademy",
    linkedin: "https://linkedin.com/company/learnmateacademy",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses" },
  { label: "About", href: "/about" },
  { label: "Find a Centre", href: "/find-centre" },
  { label: "Franchise", href: "/franchise" },
  { label: "Contact", href: "/contact" },
] as const;

export const stats = [
  { label: "Students enrolled", value: "25,000+" },
  { label: "Learning centres", value: "180+" },
  { label: "Years of experience", value: "15" },
  { label: "Average grade jump", value: "2 levels" },
] as const;
