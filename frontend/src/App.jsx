import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import { useSpring, animated } from "@react-spring/web";
import "react-image-lightbox/style.css"; // Import Lightbox CSS
import Lightbox from "react-image-lightbox";
import { ParallaxProvider, Parallax } from "react-scroll-parallax";
import Tilt from "react-parallax-tilt";
import Lottie from "lottie-react";
import Masonry from "react-masonry-css"; // ✅ Add this

import {
  FaLock,
  FaCommentDots,
  FaBars,
  FaUser,
  FaUniversity,
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
  FaYoutube,
  FaStar,
  FaCalendarAlt,
  FaUserGraduate,
  FaSchool,
  FaCompass,
  FaPlane,
  FaMapMarkedAlt,
  FaClock,
  FaBuilding,
  FaUserTie,
  FaGlobe,
  FaGraduationCap,
  FaHome,
  FaInfoCircle,
  FaMapMarkerAlt,
  FaCog,
  FaChartBar,
  FaUsers,
  FaEnvelope,
  FaCheckCircle,
  FaAward,
  FaShieldAlt,
  FaBeer,
  FaPlayCircle,
  FaEye,
  FaBullseye,
  FaSearchPlus,
} from "react-icons/fa";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import Logo from "./assets/Logo.png";
import About1 from "./assets/About1.jpg";
import About3 from "./assets/About3.jpg";
import About4 from "./assets/About4.jpg";
import About5 from "./assets/About5.jpg";

import NMC from "./assets/NMC.png";
import WHO from "./assets/WHO.png";
import ISO from "./assets/ISO.webp";
import NAAC from "./assets/NAAC.png";

// Russia
import VolgogradSMU from "./Universities Images/Volgograd SMU.jpg";
import AstrakhanSMU from "./Universities Images/Astrakhan SMU.jpg";
import StavropolSMU from "./Universities Images/Stavropol SMU.webp";
import PenzaSMU from "./Universities Images/Penza SMU.webp";
import NizhnyNovgorodSMU from "./Universities Images/Nizhny Novgorod SMU.jfif";
import KazanSMU from "./Universities Images/Kazan SMU.jpg";
import NorthOssetianSMU from "./Universities Images/North Ossetian SMU.webp";
import NorthWesternSMU from "./Universities Images/North-Western SMU.jfif";
import StPetersburgSMU from "./Universities Images/St. Petersburg SMU.jpg";

// Uzbekistan
import TSMUMain from "./Universities Images/TSMUMain.jpg";
import TSMUTermez from "./Universities Images/TSMUTermez.jpg";
import TSMUUrgench from "./Universities Images/TSMUUrgench.jfif";
import SSMU from "./Universities Images/SSMU.webp";
import BukharaSMU from "./Universities Images/BukharaSMU.webp";
import AndijanSMU from "./Universities Images/AndijanSMU.jpg";
import FerganaSMU from "./Universities Images/FerganaSMU.jpeg";

// Import all gallery images
import photo_1 from "./Gallery Section/photo_1_2025-10-22_23-22-44.jpg";
import photo_2 from "./Gallery Section/photo_2_2025-10-22_23-22-44.jpg";
import photo_3 from "./Gallery Section/photo_3_2025-10-22_23-22-44.jpg";
import photo_4 from "./Gallery Section/photo_4_2025-10-22_23-22-44.jpg";
import photo_5 from "./Gallery Section/photo_5_2025-10-22_23-22-44.jpg";
import photo_6 from "./Gallery Section/photo_6_2025-10-22_23-22-44.jpg";
import photo_7 from "./Gallery Section/photo_7_2025-10-22_23-22-44.jpg";
import photo_8 from "./Gallery Section/photo_8_2025-10-22_23-22-44.jpg";
import photo_9 from "./Gallery Section/photo_9_2025-10-22_23-22-44.jpg";
import photo_10 from "./Gallery Section/photo_10_2025-10-22_23-22-44.jpg";
import photo_13 from "./Gallery Section/photo_13_2025-10-22_23-22-44.jpg";
import photo_12 from "./Gallery Section/photo_12_2025-10-22_23-22-44.jpg";
import photo_14 from "./Gallery Section/photo_14_2025-10-22_23-22-44.jpg";
import photo_15 from "./Gallery Section/photo_15_2025-10-22_23-22-44.jpg";
import photo_17 from "./Gallery Section/photo_17_2025-10-22_23-22-44.jpg";
import photo_19 from "./Gallery Section/photo_19_2025-10-22_23-22-44.jpg";
import photo_22 from "./Gallery Section/photo_22_2025-10-22_23-22-44.jpg";
import photo_24 from "./Gallery Section/photo_24_2025-10-22_23-22-44.jpg";
import photo_25 from "./Gallery Section/photo_1_2025-10-24_22-54-37.jpg";

import Video from "./Gallery Section/Video.mp4"

// Placeholder for Lottie animation data
const animationData = {
  v: "5.9.6",
  fr: 60,
  ip: 0,
  op: 90,
  w: 512,
  h: 512,
  nm: "Medical Student Animation",
  ddd: 0,
  assets: [],
  layers: [
    {
      ty: 4,
      nm: "Shape Layer",
      ks: {
        o: {
          a: 1,
          k: [
            {
              i: { x: 0.833, y: 0.833 },
              o: { x: 0.167, y: 0.167 },
              t: 0,
              s: [100],
            },
            { t: 90, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [0, 0, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            {
              i: { x: 0.833, y: 0.833 },
              o: { x: 0.167, y: 0.167 },
              t: 0,
              s: [100, 100, 100],
            },
            { t: 90, s: [0, 0, 0] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "rc",
          d: 1,
          s: { a: 0, k: [100, 100] },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 },
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
      bm: 0,
    },
  ],
  markers: [],
};
// Animation variants (AOS-style, no layout shifts)
const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const slideRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};
function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Russia");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    country: "Russia",
    message: "",
  });
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({ budget: "", location: "" });
  const [recommendedUnis, setRecommendedUnis] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupFormData, setPopupFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    country: "Russia",
    message: "",
    disable: false,
  });
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isPopupSubmitted, setIsPopupSubmitted] = useState(false);
  const [faqOpen, setFaqOpen] = useState(null);
  const popupTimerRef = useRef(null);
  const statsRef = useRef(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // Add submitting state to prevent double submits
  const [isPopupSubmitting, setIsPopupSubmitting] = useState(false); // For popup

  // Frontend API URL
  const API_URL =
    window.location.hostname === "localhost"
      ? "http://localhost:5000/api" // Local dev backend
      : "https://your-render-backend-domain.onrender.com/api"; // Production backend

  const images = [About1, About3, About4, About5];
  useEffect(() => {
    if (!paused) {
      const interval = setInterval(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
      }, 3500);
      return () => clearInterval(interval);
    }
  }, [paused, images.length]);

  const hasAnimatedRef = useRef(false);
  // Springs for animated stats
  const yearsSpring = useSpring({
    from: { number: 0 },
    to: { number: 12 },
    config: { mass: 1, tension: 280, friction: 60 },
    reset: false,
  });
  const studentsSpring = useSpring({
    from: { number: 0 },
    to: { number: 1500 },
    config: { mass: 1, tension: 280, friction: 60 },
    reset: false,
  });
  const branchesSpring = useSpring({
    from: { number: 0 },
    to: { number: 5 },
    config: { mass: 1, tension: 280, friction: 60 },
    reset: false,
  });
  const teamSpring = useSpring({
    from: { number: 0 },
    to: { number: 30 },
    config: { mass: 1, tension: 280, friction: 60 },
    reset: false,
  });
  const universitiesSpring = useSpring({
    from: { number: 0 },
    to: { number: 15 },
    config: { mass: 1, tension: 280, friction: 60 },
    reset: false,
  });
  // Loading effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000); // 3 seconds delay for demo
    return () => clearTimeout(timer);
  }, []);
  // Intersection observer for stats animation
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasAnimatedRef.current) {
        hasAnimatedRef.current = true;
        yearsSpring.start();
        studentsSpring.start();
        branchesSpring.start();
        teamSpring.start();
        universitiesSpring.start();
      }
    });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [
    yearsSpring,
    studentsSpring,
    branchesSpring,
    teamSpring,
    universitiesSpring,
  ]);
  // Popup scheduling (45s delay as per suggestion)
  useEffect(() => {
    const disabled = localStorage.getItem("popupDisabled");
    if (disabled === "true") return;
    popupTimerRef.current = setTimeout(() => setShowPopup(true), 45000);
    return () => {
      if (popupTimerRef.current) clearTimeout(popupTimerRef.current);
    };
  }, []);
  // Handlers
  const scrollToSection = (id) => {
    const element = document.getElementById(id.replace("#", ""));
    if (element) element.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };
  const handleQuizSubmit = (e) => {
    e.preventDefault();
    const allUnis = [...universities.Russia, ...universities.Uzbekistan];
    let recs = allUnis.filter(
      (uni) =>
        quizAnswers.location === "" || uni.country === quizAnswers.location
    );
    if (quizAnswers.budget === "low")
      recs = recs.filter(
        (uni) =>
          uni.name.includes("Bukhara") ||
          uni.name.includes("Andijan") ||
          uni.name.includes("Penza")
      );
    setRecommendedUnis(recs.slice(0, 3));
  };
  const handleQuizChange = (e) =>
    setQuizAnswers({ ...quizAnswers, [e.target.name]: e.target.value });

  // Function to submit data to Backend API (handles both storage and emails)
  // Usage: submit contact form
  // For main contact form: endpoint = '/submit-contact'
  // For popup enquiry form: endpoint = '/submit-enquiry'

  const submitToBackend = async (data, endpoint) => {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      // If response is not 2xx
      if (!response.ok) {
        const errorText = await response.text(); // read error response
        throw new Error(
          `HTTP error! status: ${response.status}, message: ${errorText}`
        );
      }

      const result = await response.json();
      console.log("Form submitted successfully:", result);
      alert(
        "Your message has been sent successfully! We'll respond within 24 hours. ✅"
      );
      return true;
    } catch (error) {
      console.error("Error submitting to backend:", error);
      alert(
        "Error submitting your message. Please try again or contact us directly. ❌"
      );
      return false;
    }
  };

  const handlePopupSubmit = async (e) => {
    e.preventDefault();
    if (isPopupSubmitting) return;
    setIsPopupSubmitting(true);

    const submissionData = {
      name: popupFormData.name,
      mobile: popupFormData.mobile,
      email: popupFormData.email,
      country: popupFormData.country,
      message: popupFormData.message,
      form_type: "Popup Enquiry", // To distinguish in DB/emails
      timestamp: new Date().toISOString(),
    };

    const success = await submitToBackend(submissionData, "/submit-enquiry");

    if (success) {
      setIsPopupSubmitted(true);
      setTimeout(() => setIsPopupSubmitted(false), 3000);

      if (popupFormData.disable) {
        localStorage.setItem("popupDisabled", "true");
      }

      setShowPopup(false);

      if (!popupFormData.disable) {
        popupTimerRef.current = setTimeout(() => setShowPopup(true), 45000);
      }

      setPopupFormData({
        name: "",
        mobile: "",
        email: "",
        country: "Russia",
        message: "",
        disable: false,
      });
    }

    setIsPopupSubmitting(false);
  };
  const handlePopupInputChange = (e) =>
    setPopupFormData({ ...popupFormData, [e.target.name]: e.target.value });
  const handlePopupDisableChange = (e) =>
    setPopupFormData({ ...popupFormData, disable: e.target.checked });
  const closePopup = () => {
    setShowPopup(false);
    setIsPopupSubmitted(false);
    const disabled = localStorage.getItem("popupDisabled");
    if (disabled !== "true")
      popupTimerRef.current = setTimeout(() => setShowPopup(true), 45000);
    setPopupFormData({
      name: "",
      mobile: "",
      email: "",
      country: "Russia",
      message: "",
      disable: false,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const submissionData = {
      name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      country: formData.country,
      message: formData.message,
      form_type: "Main Contact Form", // To distinguish in DB/emails
      timestamp: new Date().toISOString(),
    };

    const success = await submitToBackend(submissionData, "/submit-contact");

    if (success) {
      setIsFormSubmitted(true);
      setTimeout(() => setIsFormSubmitted(false), 3000);

      setFormData({
        name: "",
        mobile: "",
        email: "",
        country: "Russia",
        message: "",
      });
    }

    setIsSubmitting(false);
  };
  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });
  // Data
  const universities = {
    Russia: [
      {
        name: "Volgograd SMU",
        city: "Volgograd",
        country: "Russia",
        description: "Advanced medical programs with research focus.",
        image: VolgogradSMU,
      },
      {
        name: "Astrakhan SMU",
        city: "Astrakhan",
        country: "Russia",
        description: "Quality MBBS education with modern infrastructure.",
        image: AstrakhanSMU,
      },
      {
        name: "Stavropol SMU",
        city: "Stavropol",
        country: "Russia",
        description: "Focuses on practical training and international support.",
        image: StavropolSMU,
      },
      {
        name: "Penza SMU",
        city: "Penza",
        country: "Russia",
        description: "Affordable and high-standard medical education.",
        image: PenzaSMU,
      },
      {
        name: "Nizhny Novgorod SMU",
        city: "Nizhny Novgorod",
        country: "Russia",
        description: "One of Russia's top medical schools.",
        image: NizhnyNovgorodSMU,
      },
      {
        name: "Kazan SMU",
        city: "Kazan",
        country: "Russia",
        description: "Historic university with a multicultural environment.",
        image: KazanSMU,
      },
      {
        name: "North Ossetian SMU",
        city: "Vladikavkaz",
        country: "Russia",
        description: "Comprehensive medical training with clinical focus.",
        image: NorthOssetianSMU,
      },
      {
        name: "North-Western SMU",
        city: "St. Petersburg",
        country: "Russia",
        description: "Prestigious school in Russia’s cultural heart.",
        image: NorthWesternSMU,
      },
      {
        name: "St. Petersburg SMU",
        city: "St. Petersburg",
        country: "Russia",
        description: "Elite university with cutting-edge facilities.",
        image: StPetersburgSMU,
      },
    ],
    Uzbekistan: [
      {
        name: "TSMU (Main Branch)",
        city: "Tashkent",
        country: "Uzbekistan",
        description: "WHO-recognized MBBS programs.",
        image: TSMUMain,
      },
      {
        name: "TSMU (Termez)",
        city: "Termez",
        country: "Uzbekistan",
        description: "Focus on regional healthcare education.",
        image: TSMUTermez,
      },
      {
        name: "TSMU (Urgench)",
        city: "Urgench",
        country: "Uzbekistan",
        description: "Excellent facilities for international students.",
        image: TSMUUrgench,
      },
      {
        name: "SSMU",
        city: "Samarkand",
        country: "Uzbekistan",
        description: "Blends tradition with modern medical education.",
        image: SSMU,
      },
      {
        name: "Bukhara SMU",
        city: "Bukhara",
        country: "Uzbekistan",
        description: "Affordable MBBS with practical experience.",
        image: BukharaSMU,
      },
      {
        name: "Andijan SMU",
        city: "Andijan",
        country: "Uzbekistan",
        description: "Prepares doctors for global challenges.",
        image: AndijanSMU,
      },
      {
        name: "Fergana SMU",
        city: "Fergana",
        country: "Uzbekistan",
        description: "Innovative programs in a supportive community.",
        image: FerganaSMU,
      },
    ],
  };
  const testimonials = [
    {
      name: "Ananya Sharma",
      university: "Volgograd SMU, Russia",
      text: "Doctor4Sure transformed my dream into reality...",
      flag: "🇷🇺",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
      videoUrl:
        "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&mute=1&loop=1",
    },
    {
      name: "Rahul Patel",
      university: "TSMU, Uzbekistan",
      text: "The personalized counseling and visa support were outstanding...",
      flag: "🇺🇿",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      videoUrl: "",
    },
    {
      name: "Priya Singh",
      university: "Kazan SMU, Russia",
      text: "Pursuing my passion in a top university. Highly recommend!",
      flag: "🇷🇺",
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100",
      videoUrl:
        "https://www.youtube.com/embed/VIDEO_ID?autoplay=0&mute=1&loop=1",
    },
    {
      name: "Vikram Rao",
      university: "Astrakhan SMU, Russia",
      text: "Exceptional guidance from start to finish!",
      flag: "🇷🇺",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      videoUrl: "",
    },
    {
      name: "Neha Gupta",
      university: "SSMU, Uzbekistan",
      text: "Supportive team, seamless process!",
      flag: "🇺🇿",
      avatar:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100",
      videoUrl: "",
    },
  ];
  const teamMembers = [
    {
      name: "Dr. Anjali Sharma",
      role: "MBBS Consultant, 10+ Yrs",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100",
      bio: "Passionate about helping students achieve their medical dreams with personalized guidance.",
      socials: [], // Add social links if needed, e.g., [{ icon: <FaLinkedin />, link: 'https://linkedin.com/in/anjali' }]
    },
    {
      name: "Rahul Mehta",
      role: "Visa Specialist",
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
      bio: "Expert in visa processing with a 100% success rate for our students.",
      socials: [],
    },
    {
      name: "Priya Desai",
      role: "Counselor Lead",
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100",
      bio: "Leading our counseling team to ensure every student's journey is seamless.",
      socials: [],
    },
  ];
  const faqs = [
    {
      q: "What is the cost of MBBS in Russia?",
      a: "Tuition fees range from $3,000 to $6,000 per year, including hostel and food.",
    },
    {
      q: "Do I need NEET for admission?",
      a: "Yes, NEET qualification is mandatory for Indian students.",
    },
    {
      q: "How long is the MBBS course?",
      a: "The program duration is 6 years, including internship.",
    },
    {
      q: "Is the degree recognized in India?",
      a: "Yes, after clearing FMGE/NEXT, it is recognized by NMC.",
    },
  ];
  const certifications = [
    { image: NMC, label: "NMC Certified", desc: "National Medical Commission" },
    { image: WHO, label: "WHO Recognized", desc: "World Health Organization" },
    {
      image: ISO,
      label: "ISO 9001:2015",
      desc: "Quality Management Certified",
    },
    {
      image: NAAC,
      label: "NAAC Accredited",
      desc: "National Accreditation Council",
    },
  ];
  const galleryImages = [
    photo_1,
    photo_2,
    photo_3,
    photo_4,
    photo_5,
    photo_6,
    photo_7,
    photo_8,
    photo_9,
    photo_10,
    photo_12,
    photo_13,
    photo_14,
    photo_15,
    photo_17,
    photo_19,
    photo_22,
    photo_24,
    photo_25,


  ];

  if (typeof global === "undefined") {
    window.global = window;
  }
  const breakpointColumnsObj = {
    default: 4, // default columns for large screens
    1100: 3, // screens <= 1100px → 3 columns
    700: 2, // screens <= 700px → 2 columns
    500: 1, // screens <= 500px → 1 column
  };
  const subtleHover = {
    whileHover: { scale: 1.05 },
    transition: { type: "spring", stiffness: 300 },
  };
  const navbarItems = [
    { id: "hero", label: "Home", icon: FaHome },
    { id: "about", label: "About", icon: FaInfoCircle },
    { id: "destinations", label: "Destinations", icon: FaMapMarkerAlt },
    { id: "services", label: "Services", icon: FaCog },
    { id: "gallery", label: "Gallery", icon: FaPlayCircle },
    { id: "stats", label: "Stats", icon: FaChartBar },
    { id: "students", label: "Students", icon: FaUsers },
    { id: "contact", label: "Contact", icon: FaEnvelope },
  ];
  useEffect(() => {
    // simulate loading (replace with actual loading check)
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.9 },
  };

  if (isLoading) {
    return (
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center z-50"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 4,
              transition: { duration: 0.8, ease: "easeInOut" },
            }}
          >
            <motion.img
              src={Logo}
              alt="Doctor4Sure Logo"
              className="w-32 h-32 sm:w-40 sm:h-40"
              initial={{ y: 0 }}
              animate={{ y: [0, -10, 0] }} // smooth bounce
              transition={{
                duration: 0.6, // bounce speed
                repeat: Infinity,
                repeatType: "loop",
                ease: "easeInOut",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    );
  }
  return (
    <ParallaxProvider>
      <div className="min-h-screen bg-white text-gray-800 font-['Inter']">
        {/* Navbar */}
        <nav className="fixed w-full bg-white/80 backdrop-blur-md shadow-md z-40 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4 md:py-5">
              {/* Logo */}
              <img
                src={Logo}
                alt="Doctor4Sure Logo"
                className="h-8 sm:h-12 w-auto"
                loading="lazy"
              />
              {/* Desktop Links */}
              <div className="hidden md:flex flex-1 justify-center items-center space-x-8">
                {navbarItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="flex items-center space-x-2 text-gray-800 hover:text-[#1E40AF] transition-all duration-300 font-medium"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                      aria-label={`Navigate to ${item.label}`}
                    >
                      <Icon className="text-sm" />
                      <span>{item.label}</span>
                    </motion.a>
                  );
                })}
              </div>
              {/* Right Buttons */}
              <div className="flex items-center space-x-4">
                {/* Quiz Button */}
                <motion.button
                  {...subtleHover}
                  onClick={() => setShowQuizModal(true)}
                  className="hidden sm:inline-block px-4 py-2 rounded-lg bg-[#1E40AF] hover:bg-[#1E3A8A] text-white transition-colors duration-300 font-semibold"
                >
                  Quiz: Find Your Uni
                </motion.button>
                {/* Mobile Menu Toggle */}
                <motion.button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden text-[#1E40AF]"
                  {...subtleHover}
                  aria-label="Toggle Menu"
                >
                  <FaBars className="text-2xl" />
                </motion.button>
              </div>
            </div>
            {/* Mobile Menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="md:hidden pb-4 space-y-2 bg-white/95 backdrop-blur-md rounded-b-lg shadow-lg"
                >
                  {navbarItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(item.id);
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center justify-center space-x-2 py-3 px-4 hover:text-[#1E40AF] hover:bg-blue-50 transition-all duration-300 rounded-lg font-medium text-lg"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Icon className="text-lg flex-shrink-0" />
                        <span>{item.label}</span>
                      </motion.a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      {/* Hero with Video */}
<section
  id="hero"
  className="relative h-screen flex items-center justify-center text-white overflow-hidden bg-gradient-to-br from-[#1E40AF] to-[#1E3A8A] pt-20"
>
  {/* Background Video */}
  <video
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  className="absolute inset-0 w-full h-full object-cover opacity-20"
>
  <source
    src={Video}
    type="video/mp4"
  />
</video>

  {/* Parallax Image Overlay */}
  <Parallax speed={-10} className="absolute inset-0">
    <motion.div
      className="absolute inset-0 bg-cover bg-center opacity-20"
      initial={{ y: 0 }}
      whileInView={{ y: -30 }}
      transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        backgroundImage:
          'url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
      }}
    />
  </Parallax>

  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-black/20 z-10"></div>

  {/* Content */}
  <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-4">
    <Lottie
      animationData={animationData}
      loop
      autoplay
      className="absolute top-8 left-1/2 transform -translate-x-1/2 w-28 sm:w-32 md:w-36 opacity-30 -z-10"
    />

    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="max-w-4xl"
    >
      <motion.h1
        variants={fadeUp}
        className="text-3xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight"
      >
        Trusted MBBS Abroad Consultants | 12+ Years
      </motion.h1>

      <motion.p
        variants={slideLeft}
        className="text-lg sm:text-xl md:text-2xl mb-4 px-2"
      >
        Your Journey to MBBS Abroad Starts Here – Since 2013.
      </motion.p>

      <motion.p
        variants={slideRight}
        className="text-base sm:text-lg mb-6 px-2"
      >
        Expert guidance for Russia, Uzbekistan & more. Limited seats for 2026 – Secure Yours Today!
      </motion.p>

      {/* Buttons */}
      <motion.div
        variants={fadeUp}
        className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6 justify-center"
      >
        <motion.button
          {...subtleHover}
          onClick={() => scrollToSection("contact")}
          className="bg-[#10B981] text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center min-w-[140px] shadow-lg hover:bg-green-600 transition-colors duration-300"
        >
          <FaGraduationCap className="mr-2" /> Enquiry Now
        </motion.button>

        <motion.button
          {...subtleHover}
          onClick={() => scrollToSection("destinations")}
          className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold flex items-center justify-center min-w-[140px] hover:bg-white hover:text-[#1E40AF] transition-colors duration-300 shadow-lg"
        >
          <FaSchool className="mr-2" /> Explore Universities
        </motion.button>
      </motion.div>
    </motion.div>
  </div>

  {/* WhatsApp Button */}
  <motion.a
    href="https://wa.me/919868460452"
    className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-[#10B981] text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors duration-300 z-40"
    {...subtleHover}
  >
    <FaWhatsapp className="text-xl" />
  </motion.a>
</section>

        {/* Quiz Modal */}
        <AnimatePresence>
          {showQuizModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-black/60 via-black/50 to-black/70 backdrop-blur-sm p-4"
              onClick={() => setShowQuizModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-md sm:max-w-lg bg-white/90 dark:bg-gray-900/90 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden p-6 sm:p-8 border border-white/20"
              >
                {/* Close Button */}
                <button
                  onClick={() => setShowQuizModal(false)}
                  className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition"
                >
                  ✕
                </button>

                {/* Header */}
                <motion.div
                  initial={{ y: -15, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="flex items-center mb-6"
                >
                  <div className="p-3 bg-blue-100 rounded-full text-blue-700 mr-3">
                    <FaUser className="text-lg" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
                    Quick Quiz:{" "}
                    <span className="text-blue-700 dark:text-blue-400">
                      Find Your Perfect University
                    </span>
                  </h3>
                </motion.div>

                {/* Quiz Form */}
                <form onSubmit={handleQuizSubmit} className="space-y-5">
                  <motion.select
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    name="budget"
                    onChange={handleQuizChange}
                    className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none text-gray-700 text-sm sm:text-base"
                    required
                  >
                    <option value="">Budget Preference?</option>
                    <option value="low">Low Cost (&lt;$4,000/yr)</option>
                    <option value="medium">Medium ($4,000-$6,000/yr)</option>
                  </motion.select>

                  <motion.select
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    name="location"
                    onChange={handleQuizChange}
                    className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-200 focus:border-blue-500 outline-none text-gray-700 text-sm sm:text-base"
                    required
                  >
                    <option value="">Preferred Location?</option>
                    <option value="Russia">Russia</option>
                    <option value="Uzbekistan">Uzbekistan</option>
                  </motion.select>

                  {/* Buttons */}
                  <motion.div
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-3 pt-2"
                  >
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 active:bg-blue-800 transition"
                    >
                      Get Recommendations
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => setShowQuizModal(false)}
                      className="flex-1 bg-gray-200 py-3 rounded-xl text-gray-800 font-medium hover:bg-gray-300 active:bg-gray-400 transition"
                    >
                      Cancel
                    </motion.button>
                  </motion.div>
                </form>

                {/* Recommendations */}
                {recommendedUnis.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8 bg-green-50 border border-green-200 rounded-xl p-5"
                  >
                    <h4 className="font-bold mb-3 text-green-800 text-lg">
                      🎓 Top Recommendations:
                    </h4>
                    <ul className="space-y-2 text-green-900 text-sm sm:text-base">
                      {recommendedUnis.map((uni, idx) => (
                        <li
                          key={idx}
                          className="bg-green-100/70 px-3 py-2 rounded-lg border border-green-200 text-green-800 shadow-sm"
                        >
                          <span className="font-medium">{uni.name}</span> —{" "}
                          {uni.city}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {showPopup && (
            <motion.div
              className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closePopup}
            >
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-lg bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh] border border-white/20"
              >
                {/* Header */}
                <h3 className="text-2xl font-bold text-center mb-6 text-[#1E40AF] flex justify-center items-center gap-2">
                  📝 Quick Enquiry
                </h3>
                <p className="text-gray-600 text-center text-sm mb-5">
                  No fees until admission — we’ll help you every step of the
                  way.
                </p>

                {/* Form */}
                <form onSubmit={handlePopupSubmit} className="space-y-4">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={popupFormData.name}
                    onChange={handlePopupInputChange}
                    required
                    disabled={isPopupSubmitting}
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1E40AF] focus:outline-none transition disabled:opacity-50"
                  />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number *"
                    value={popupFormData.mobile}
                    onChange={handlePopupInputChange}
                    required
                    disabled={isPopupSubmitting}
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1E40AF] focus:outline-none transition disabled:opacity-50"
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email (Optional)"
                    value={popupFormData.email}
                    onChange={handlePopupInputChange}
                    disabled={isPopupSubmitting}
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1E40AF] focus:outline-none transition disabled:opacity-50"
                  />

                  <select
                    name="country"
                    value={popupFormData.country}
                    onChange={handlePopupInputChange}
                    disabled={isPopupSubmitting}
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1E40AF] focus:outline-none transition bg-white disabled:opacity-50"
                  >
                    <option value="Russia">Russia</option>
                    <option value="Uzbekistan">Uzbekistan</option>
                    <option value="Other">Other Countries</option>
                  </select>

                  <textarea
                    name="message"
                    placeholder="Your Query"
                    value={popupFormData.message}
                    onChange={handlePopupInputChange}
                    rows="3"
                    disabled={isPopupSubmitting}
                    className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#1E40AF] focus:outline-none transition resize-none disabled:opacity-50"
                  />

                  {/* Checkbox */}
                  <label className="flex items-center space-x-2 cursor-pointer text-gray-600 text-sm">
                    <input
                      type="checkbox"
                      checked={popupFormData.disable}
                      onChange={handlePopupDisableChange}
                      disabled={isPopupSubmitting}
                      className="h-4 w-4 rounded border-gray-300 text-[#1E40AF] focus:ring-[#1E40AF] disabled:opacity-50"
                    />
                    <span>Don’t show again</span>
                  </label>

                  {/* Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="submit"
                      disabled={isPopupSubmitting}
                      className="flex-1 bg-[#1E40AF] text-white py-3 rounded-lg font-semibold hover:bg-[#1E3A8A] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isPopupSubmitting ? "Submitting..." : "Submit"}
                    </button>
                    <button
                      type="button"
                      onClick={closePopup}
                      disabled={isPopupSubmitting}
                      className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 transition-all duration-300 disabled:opacity-50"
                    >
                      Close
                    </button>
                  </div>
                </form>

                {/* ✅ Success Message */}
                <AnimatePresence>
                  {isPopupSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center justify-center gap-2 mt-4 text-[#10B981] text-sm sm:text-base font-medium"
                    >
                      <FaCheckCircle />
                      Thank you! We'll respond within 24 hours.
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer */}
                <p className="text-xs text-center text-gray-500 mt-4">
                  🔐 SSL Encrypted Submission
                </p>

                {/* Close Icon (optional top right) */}
                <button
                  onClick={closePopup}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg font-bold"
                  aria-label="Close"
                >
                  ×
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        {/* About Section */}
        <section id="about" className="relative py-20 px-4 max-w-7xl mx-auto">
          {/* Background Parallax */}
          <Parallax speed={2} className="absolute inset-0 opacity-10">
            <div
              style={{
                backgroundImage:
                  'url("https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100%",
                filter: "brightness(0.6)",
              }}
            />
          </Parallax>

          {/* Auto Image + Text Block */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-10 mb-16"
          >
            {/* Auto Image Fader */}
            <motion.div
              variants={fadeUp}
              className="relative flex-shrink-0 w-full md:w-1/2 h-72 sm:h-80 md:h-[26rem] rounded-2xl overflow-hidden shadow-xl group"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              {images.map((src, index) => (
                <motion.img
                  key={index}
                  src={src}
                  alt={`Doctor4Sure Campus ${index + 1}`}
                  className="absolute inset-0 w-full h-full object-fit rounded-2xl"
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: currentImage === index ? 1 : 0,
                    transition: { duration: 1.2, ease: "easeInOut" },
                  }}
                />
              ))}
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl" />

              {/* Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                {images.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentImage === index
                        ? "bg-white scale-110"
                        : "bg-white/50 hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
            </motion.div>

            {/* Text Block */}
            <motion.div
              variants={fadeUp}
              className="text-center md:text-left max-w-xl md:w-1/2"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1E40AF] mb-4">
                About Doctor4Sure
              </h2>
              <p className="text-lg sm:text-xl md:text-lg text-gray-800 leading-relaxed">
                Since 2013,{" "}
                <span className="font-semibold text-[#1E3A8A]">
                  Doctor4Sure
                </span>
                has helped over{" "}
                <span className="font-bold text-[#10B981]">1500+</span> aspiring
                doctors achieve their dreams of studying MBBS abroad. With{" "}
                <span className="font-semibold">NMC-approved universities</span>{" "}
                and expert guidance, we ensure your journey from
                <span className="text-[#1E3A8A]"> dream to degree</span> is
                smooth and successful.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-8 bg-[#1E40AF] text-white px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:bg-[#1E3A8A] transition-all duration-300"
                onClick={() => scrollToSection("contact")}
              >
                Start Your MBBS Journey
              </motion.button>
            </motion.div>
          </motion.div>
        </section>
        {/* Trusted Partners & Certifications */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100 relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#1E40AF]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl animate-pulse"></div>

          <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
            {/* Heading */}
            <motion.h3
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-[#1E40AF] mb-4 relative inline-block"
            >
              Trusted Partners & Certifications
              <span className="absolute left-0 -bottom-2 w-full h-1 bg-[#10B981] rounded-full opacity-70"></span>
            </motion.h3>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-gray-600 text-sm sm:text-base mb-12"
            >
              Licensed by Ministry of Education | Success Rate: 98%
            </motion.p>

            {/* Certification Logos */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-6 sm:gap-10"
            >
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{
                    scale: 1.1,
                    rotate: 2,
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 w-36 sm:w-48 cursor-pointer transition-all"
                >
                  <img
                    src={cert.image}
                    alt={cert.label}
                    className="w-20 sm:w-24 object-contain mb-3"
                  />
                  <p className="font-semibold text-gray-800 text-center">
                    {cert.label}
                  </p>
                  <span className="mt-1 text-xs text-gray-500 text-center">
                    {cert.desc}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
        {/* Destinations Section - Modern Carousel + Grid */}
        <section
          id="destinations"
          className="py-20 px-4 bg-gradient-to-br from-gray-50 to-gray-10 relative overflow-hidden"
        >
          {/* Decorative Backgrounds */}
          <div className="absolute -top-16 left-10 w-72 h-72 bg-[#10B981]/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1E40AF]/10 rounded-full blur-3xl animate-pulse" />

          {/* Header */}
          <div className="max-w-7xl mx-auto text-center mb-12 relative z-10">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-[#1E40AF] mb-3"
            >
              Explore Our Partner Universities
            </motion.h2>
            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-gray-700 text-lg sm:text-xl max-w-2xl mx-auto"
            >
              Affordable, high-quality MBBS programs in Russia & Uzbekistan, all
              WHO & NMC-approved.
            </motion.p>
          </div>

          {/* Country Selector - Desktop & Mobile */}
          <div className="max-w-7xl mx-auto mb-10 flex justify-center items-center gap-4 relative z-10">
            <motion.button
              onClick={() => setActiveTab("Russia")}
              className={`px-6 py-3 rounded-full font-semibold text-sm sm:text-base shadow-md transition-all ${
                activeTab === "Russia"
                  ? "bg-[#1E40AF] text-white"
                  : "bg-white text-[#1E40AF] border border-[#1E40AF] hover:bg-[#E0E7FF]"
              }`}
              {...subtleHover}
            >
              🇷🇺 Russia
            </motion.button>
            <motion.button
              onClick={() => setActiveTab("Uzbekistan")}
              className={`px-6 py-3 rounded-full font-semibold text-sm sm:text-base shadow-md transition-all ${
                activeTab === "Uzbekistan"
                  ? "bg-[#10B981] text-white"
                  : "bg-white text-[#10B981] border border-[#10B981] hover:bg-[#D1FAE5]"
              }`}
              {...subtleHover}
            >
              🇺🇿 Uzbekistan
            </motion.button>
          </div>

          {/* Grid for Desktop */}
          <div className="max-w-7xl mx-auto relative z-10 hidden md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {universities[activeTab].map((uni, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 15px 30px rgba(0,0,0,0.15)",
                }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md flex flex-col cursor-pointer transition-all"
              >
                <Tilt
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  scale={1.02}
                  transitionSpeed={400}
                >
                  <div className="relative">
                    <img
                      src={uni.image}
                      alt={`${uni.name} Campus`}
                      className="w-full h-56 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 bg-[#10B981]/90 text-white px-3 py-1 rounded-full text-xs font-bold">
                      {uni.country === "Russia" ? "🇷🇺 Russia" : "🇺🇿 Uzbekistan"}
                    </div>
                    <div className="absolute top-3 right-3 bg-[#1E40AF]/90 text-white px-3 py-1 rounded-full text-xs font-bold">
                      NMC Approved
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-xl mb-2 text-[#1E40AF]">
                      {uni.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2 flex items-center">
                      <FaMapMarkedAlt className="mr-2 text-[#10B981]" />{" "}
                      {uni.city}
                    </p>
                    <motion.button
                      onClick={() => scrollToSection("contact")}
                      className="mt-auto w-full bg-[#1E40AF] text-white py-3 rounded-lg text-sm font-semibold hover:bg-[#1E3A8A] transition-all"
                      {...subtleHover}
                    >
                      Apply Now
                    </motion.button>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden flex overflow-x-auto gap-5 px-2 scrollbar-hide relative z-10">
            {universities[activeTab].map((uni, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                className="min-w-[250px] bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md flex flex-col cursor-pointer"
              >
                <Tilt
                  tiltMaxAngleX={10}
                  tiltMaxAngleY={10}
                  scale={1.02}
                  transitionSpeed={400}
                >
                  <div className="relative">
                    <img
                      src={uni.image}
                      alt={`${uni.name} Campus`}
                      className="w-full h-48 object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute top-3 left-3 bg-[#10B981]/90 text-white px-2 py-1 rounded-full text-xs font-bold">
                      {uni.country === "Russia" ? "🇷🇺 Russia" : "🇺🇿 Uzbekistan"}
                    </div>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="font-bold text-lg mb-1 text-[#1E40AF]">
                      {uni.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-1">{uni.city}</p>
                    <motion.button
                      onClick={() => scrollToSection("contact")}
                      className="mt-auto w-full bg-[#1E40AF] text-white py-2 rounded-lg text-sm font-semibold hover:bg-[#1E3A8A] transition-all"
                      {...subtleHover}
                    >
                      Apply Now
                    </motion.button>
                  </div>
                </Tilt>
              </motion.div>
            ))}
          </div>
        </section>
        {/* Services Section - Premium Structure */}
        <section
          id="services"
          className="relative py-24 px-6 bg-gradient-to-b from-blue-50 via-white to-blue-50 overflow-hidden"
        >
          {/* Decorative Blurs */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#1E40AF]/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl animate-pulse"></div>

          {/* Header */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center mb-16 relative z-10"
          >
            <motion.h2
              variants={fadeUp}
              className="text-4xl sm:text-5xl font-extrabold text-[#1E40AF] mb-4"
            >
              Our Comprehensive Services
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="text-gray-700 text-lg sm:text-xl max-w-2xl mx-auto"
            >
              Doctor4Sure provides end-to-end support from your dream university
              selection to your global medical career.
            </motion.p>
          </motion.div>

          {/* Service Categories */}
          <div className="max-w-7xl mx-auto space-y-16 relative z-10">
            {/* Before Admission */}
            <div>
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-8 border-l-4 border-[#10B981] pl-4">
                Before Admission
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  {
                    icon: (
                      <FaGraduationCap className="text-3xl text-[#1E40AF]" />
                    ),
                    title: "Expert Counseling",
                    desc: "Personalized guidance to choose the best university for your goals.",
                  },
                  {
                    icon: <FaAward className="text-3xl text-[#10B981]" />,
                    title: "Scholarship Assistance",
                    desc: "Maximize your chances for financial aid and scholarships.",
                  },
                  {
                    icon: <FaPlane className="text-3xl text-[#F59E0B]" />,
                    title: "Visa & Documentation",
                    desc: "Smooth processing with 100% visa success guidance.",
                  },
                ].map((service, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="p-8 rounded-2xl bg-white/70 backdrop-blur-md shadow-lg hover:shadow-xl flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 mb-5 rounded-full flex items-center justify-center bg-gradient-to-br from-[#1E40AF] to-[#3B82F6] shadow-lg">
                      {service.icon}
                    </div>
                    <h4 className="text-xl font-semibold text-[#1E40AF] mb-2">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* During Study */}
            <div>
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-8 border-l-4 border-[#F59E0B] pl-4">
                During Study
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  {
                    icon: <FaUser className="text-3xl text-[#F59E0B]" />,
                    title: "Health & Insurance",
                    desc: "Comprehensive coverage and wellness assistance.",
                  },
                  {
                    icon: <FaBuilding className="text-3xl text-[#8B5CF6]" />,
                    title: "Arrival & Accommodation",
                    desc: "Hassle-free pickup, orientation, and comfortable housing.",
                  },
                ].map((service, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="p-8 rounded-2xl bg-white/70 backdrop-blur-md shadow-lg hover:shadow-xl flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 mb-5 rounded-full flex items-center justify-center bg-gradient-to-br from-[#10B981] to-[#34D399] shadow-lg">
                      {service.icon}
                    </div>
                    <h4 className="text-xl font-semibold text-[#1E40AF] mb-2">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* After Graduation */}
            <div>
              <h3 className="text-2xl font-bold text-[#1E3A8A] mb-8 border-l-4 border-[#EC4899] pl-4">
                After Graduation
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  {
                    icon: <FaGlobe className="text-3xl text-[#EC4899]" />,
                    title: "Global Career & FMGE Support",
                    desc: "We assist you with FMGE coaching, licensing, and global placements.",
                  },
                ].map((service, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="p-8 rounded-2xl bg-white/70 backdrop-blur-md shadow-lg hover:shadow-xl flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 mb-5 rounded-full flex items-center justify-center bg-gradient-to-br from-[#EC4899] to-[#F472B6] shadow-lg">
                      {service.icon}
                    </div>
                    <h4 className="text-xl font-semibold text-[#1E40AF] mb-2">
                      {service.title}
                    </h4>
                    <p className="text-gray-600 text-sm">{service.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
        {/* Gallery Section - Premium Version */}
        <section
          id="gallery"
          className="py-24 px-4 bg-gradient-to-b from-white to-gray-50 relative"
        >
          <div className="max-w-7xl mx-auto text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl font-bold text-[#1E40AF] mb-4"
            >
              Gallery: Life at Our Partner Universities
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-gray-700 text-lg sm:text-xl max-w-2xl mx-auto"
            >
              Explore vibrant campus life, modern facilities, and student
              experiences abroad.
            </motion.p>
          </div>

          {/* Masonry Grid */}
          <Masonry
            breakpointCols={breakpointColumnsObj}
            className="flex gap-4"
            columnClassName="flex flex-col gap-4"
          >
            {galleryImages.map((img, idx) => (
              <motion.div
                key={idx}
                className="relative cursor-pointer rounded-xl overflow-hidden shadow-lg group"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3 }}
                onClick={() => {
                  setPhotoIndex(idx);
                  setIsOpen(true);
                }}
              >
                <img
                  src={img}
                  alt={`Gallery ${idx + 1}`}
                  className="w-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                  <FaSearchPlus className="text-4xl text-white" />
                </div>
              </motion.div>
            ))}
          </Masonry>

          {/* Lightbox */}
          {isOpen && (
            <Lightbox
              mainSrc={galleryImages[photoIndex]}
              nextSrc={galleryImages[(photoIndex + 1) % galleryImages.length]}
              prevSrc={
                galleryImages[
                  (photoIndex + galleryImages.length - 1) % galleryImages.length
                ]
              }
              onCloseRequest={() => setIsOpen(false)}
              onMovePrevRequest={() =>
                setPhotoIndex(
                  (photoIndex + galleryImages.length - 1) % galleryImages.length
                )
              }
              onMoveNextRequest={() =>
                setPhotoIndex((photoIndex + 1) % galleryImages.length)
              }
              enableZoom={true}
            />
          )}
        </section>

        {/* Team Section - Fixed Animations (No Width/Height Shift) */}
        <section
          id="team"
          className="py-20 sm:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E40AF] mb-4"
            >
              Our Dedicated Team
            </motion.h2>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
            >
              Meet the experts committed to guiding you towards success in your
              medical education journey abroad.
            </motion.p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 sm:gap-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          >
            {teamMembers.map((member, idx) => (
              <motion.div
                key={idx}
                variants={idx % 2 === 0 ? slideLeft : slideRight}
                whileHover={{ y: -8, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                className="relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl 
                   transition-all duration-300 cursor-pointer group 
                   min-h-[420px] sm:min-h-[460px] will-change-transform"
              >
                {/* Team Image */}
                <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/3] overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 
                          group-hover:opacity-100 transition-opacity duration-300 flex items-end 
                          justify-center p-4"
                  >
                    <p className="text-white text-sm sm:text-base">
                      {member.bio ||
                        "Experienced professional dedicated to student success."}
                    </p>
                  </div>
                </div>

                {/* Name & Role */}
                <div className="p-5 sm:p-6 text-center">
                  <h3 className="text-lg sm:text-xl font-bold text-[#1E40AF] mb-1">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base">
                    {member.role}
                  </p>
                </div>

                {/* Social Icons */}
                {member.socials && member.socials.length > 0 && (
                  <div
                    className="absolute top-4 right-4 flex space-x-2 sm:space-x-3 
                          opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    {member.socials.map((social, i) => (
                      <a
                        key={i}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white bg-[#1E40AF]/80 p-2 sm:p-2.5 rounded-full 
                           hover:bg-[#1E40AF] transition"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </section>
        {/* Stats Section - Responsive, Dynamic & Interactive */}
        <section
          id="stats"
          ref={statsRef}
          className="relative py-20 sm:py-24 bg-gradient-to-b from-[#1E3A8A] to-[#1E40AF] text-white overflow-hidden"
        >
          {/* Decorative Background */}
          <div className="absolute inset-0">
            <svg
              className="absolute -top-40 left-1/2 transform -translate-x-1/2 w-[1000px] sm:w-[1200px] opacity-20"
              viewBox="0 0 1200 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 100C150 200 450 0 600 100C750 200 1050 0 1200 100V200H0V100Z"
                fill="white"
              />
            </svg>
          </div>

          {/* Stats Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-10 max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8"
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-10 sm:mb-16"
            >
              Our Proven Impact
            </motion.h2>

            {/* Stats Grid */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-10"
            >
              {[
                {
                  icon: (
                    <FaClock className="text-4xl sm:text-5xl mb-3 text-[#10B981]" />
                  ),
                  label: "Years",
                  value: yearsSpring,
                  progress: 12,
                  desc: "Global experience",
                },
                {
                  icon: (
                    <FaUserGraduate className="text-4xl sm:text-5xl mb-3 text-[#10B981]" />
                  ),
                  label: "Students",
                  value: studentsSpring,
                  progress: 98,
                  desc: "Successfully guided worldwide",
                },
                {
                  icon: (
                    <FaBuilding className="text-4xl sm:text-5xl mb-3 text-[#10B981]" />
                  ),
                  label: "Branches",
                  value: branchesSpring,
                  progress: 15,
                  desc: "Global outreach centers",
                },
                {
                  icon: (
                    <FaUserTie className="text-4xl sm:text-5xl mb-3 text-[#10B981]" />
                  ),
                  label: "Team",
                  value: teamSpring,
                  progress: 100,
                  desc: "Dedicated professionals",
                },
                {
                  icon: (
                    <FaGlobe className="text-4xl sm:text-5xl mb-3 text-[#10B981]" />
                  ),
                  label: "Universities",
                  value: universitiesSpring,
                  progress: 20,
                  desc: "Partner institutions",
                },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  variants={fadeUp}
                  whileHover={{ y: -8, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="flex flex-col items-center bg-white/10 rounded-3xl backdrop-blur-md p-5 sm:p-6 md:p-7 shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Icon */}
                  <div>{stat.icon}</div>

                  {/* Animated Counter */}
                  <animated.div className="text-3xl sm:text-4xl md:text-5xl font-bold my-2">
                    {stat.value.number.to(
                      (v) =>
                        `${Math.floor(v)}${
                          stat.label === "Years" || stat.label === "Students"
                            ? "+"
                            : ""
                        }`
                    )}
                  </animated.div>

                  {/* Label */}
                  <p className="text-blue-200 font-medium text-sm sm:text-base">
                    {stat.label}
                  </p>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1">
                    {stat.desc}
                  </p>

                  {/* Progress Bar */}
                  <div className="w-full mt-4 h-2 bg-white/20 rounded-full overflow-hidden">
                    <animated.div
                      style={{
                        width: stat.value.number.to(
                          (v) => `${Math.min(v, 100)}%`
                        ),
                      }}
                      className="h-full bg-[#10B981] rounded-full transition-all duration-500"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </section>
        {/* Students Section - Voices of Success */}
<section id="students" className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
  {/* Heading */}
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    className="text-center mb-16 max-w-3xl mx-auto"
  >
    <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-800 mb-4">
      Voices of Success
    </h2>
    <p className="text-gray-600 text-lg sm:text-xl">
      Hear from students who achieved their dreams with Doctor4Sure.
    </p>
  </motion.div>

  {/* Desktop Grid */}
  <div className="hidden lg:grid lg:grid-cols-3 lg:gap-8 max-w-6xl mx-auto">
    {testimonials.map((t, idx) => (
      <motion.div
        key={idx}
        variants={fadeUp}
        className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center border border-gray-100 hover:shadow-2xl transition-all duration-500 group"
      >
        {/* Avatar Placeholder */}
        <div className="h-20 w-20 mb-4 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl">
          {t.name[0]}
        </div>

        {/* Testimonial */}
        <p className="italic mb-4 text-gray-700 text-center leading-relaxed">"{t.text}"</p>

        {/* Name & University */}
        <div className="font-semibold text-blue-800 text-lg">{t.name}</div>
        <div className="text-sm text-gray-500 mb-4 flex gap-2 items-center">
          <span>{t.university}</span>
          <span>{t.flag}</span>
        </div>

      </motion.div>
    ))}
  </div>

  {/* Mobile Swiper */}
  <div className="lg:hidden">
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={20}
      slidesPerView={1}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      pagination={{ clickable: true }}
    >
      {testimonials.map((t, idx) => (
        <SwiperSlide key={idx}>
          <motion.div
            variants={fadeUp}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center border border-gray-100 hover:shadow-2xl transition-all duration-500 group"
          >
            <div className="h-20 w-20 mb-4 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl">
              {t.name[0]}
            </div>
            <p className="italic mb-4 text-gray-700 text-center leading-relaxed">"{t.text}"</p>
            <div className="font-semibold text-blue-800 text-lg">{t.name}</div>
            <div className="text-sm text-gray-500 mb-4 flex gap-2 items-center">
              <span>{t.university}</span>
              <span>{t.flag}</span>
            </div>
            <div className="flex justify-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar
                  key={i}
                  className={`mx-0.5 ${i < t.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
          </motion.div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</section>

        {/* FAQ Section - Tabbed Modern Layout */}
        <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-gray-100">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto mb-12"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E40AF] mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg">
              Find answers to common queries about our programs and services.
            </p>
          </motion.div>
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Panel - Questions */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              className="space-y-4"
            >
              {faqs.map((faq, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setFaqOpen(idx)}
                  variants={fadeUp}
                  className={`w-full p-4 text-left rounded-xl border transition-all duration-300 flex justify-between items-center ${
                    faqOpen === idx
                      ? "bg-[#1E40AF] text-white border-[#1E40AF]"
                      : "bg-white text-[#1E40AF] border-gray-200 hover:shadow-md"
                  }`}
                >
                  <span>{faq.q}</span>
                  <span className="text-xl font-bold">
                    {faqOpen === idx ? "−" : "+"}
                  </span>
                </motion.button>
              ))}
            </motion.div>
            {/* Right Panel - Answer */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 min-h-[250px] flex items-center justify-center"
            >
              {faqOpen !== null ? (
                <motion.p
                  key={faqOpen}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="text-gray-700 text-lg"
                >
                  {faqs[faqOpen].a}
                </motion.p>
              ) : (
                <p className="text-gray-400 text-center">
                  Select a question to see the answer.
                </p>
              )}
            </motion.div>
          </div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            className="mt-12 text-center text-sm text-gray-500"
          >
            Still have questions?{" "}
            <a
              href="#contact"
              className="text-[#1E40AF] font-semibold hover:underline"
            >
              Contact us
            </a>
          </motion.div>
        </section>
        {/* Contact Section - Modern Split Card Layout */}
        <section
          id="contact"
          className="py-20 px-4 bg-gradient-to-b from-[#f0f4f8] to-white"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            {/* Left Panel - Form */}
            <motion.div
              variants={fadeUp}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 relative overflow-hidden"
            >
              {/* Decorative Circles */}
              <div className="absolute -top-16 -right-16 w-40 h-40 bg-[#1E40AF]/20 rounded-full" />
              <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-[#10B981]/20 rounded-full" />

              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-bold text-[#1E40AF] mb-6"
              >
                Ready to Start Your Journey?
              </motion.h2>
              <motion.p variants={fadeUp} className="text-gray-600 mb-6">
                Fill out the form below and our team will guide you. No fees
                until admission is confirmed.
              </motion.p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.input
                  variants={fadeUp}
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name *"
                  required
                  disabled={isSubmitting}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] focus:border-transparent disabled:opacity-50"
                />
                <motion.input
                  variants={fadeUp}
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  placeholder="Mobile Number *"
                  required
                  disabled={isSubmitting}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] focus:border-transparent disabled:opacity-50"
                />
                <motion.input
                  variants={fadeUp}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email (Optional)"
                  disabled={isSubmitting}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] focus:border-transparent disabled:opacity-50"
                />
                <motion.select
                  variants={fadeUp}
                  name="country"
                  value={formData.country}
                  onChange={handleInputChange}
                  disabled={isSubmitting}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] focus:border-transparent disabled:opacity-50"
                >
                  <option value="">Select Country</option>
                  <option value="Russia">Russia</option>
                  <option value="Uzbekistan">Uzbekistan</option>
                  <option value="Other">Other</option>
                </motion.select>
                <motion.textarea
                  variants={fadeUp}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message"
                  rows="4"
                  disabled={isSubmitting}
                  className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] focus:border-transparent disabled:opacity-50"
                />
                <motion.button
                  variants={fadeUp}
                  {...subtleHover}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#1E40AF] text-white py-4 rounded-lg font-semibold hover:bg-[#1E3A8A] focus:ring-2 focus:ring-[#1E40AF]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Submitting..." : "Send Enquiry"}
                </motion.button>
                <AnimatePresence>
                  {isFormSubmitted && (
                    <motion.p
                      variants={fadeUp}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-[#10B981] text-center font-medium mt-4"
                    >
                      <FaCheckCircle className="inline mr-1" /> Success! We'll
                      reply within 24 hours.
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>

            {/* Right Panel - Contact Info */}
            <motion.div
              variants={fadeUp}
              className="bg-[#1E40AF] text-white rounded-3xl shadow-xl p-8 md:p-12 flex flex-col justify-between"
            >
              <motion.h3 variants={fadeUp} className="text-2xl font-bold mb-6">
                Get in Touch
              </motion.h3>

              <motion.div variants={fadeUp} className="space-y-4 text-lg">
                <p className="flex items-center gap-2">
                  📍 Nx One, Tower T3, 13th Floor, Office No. A12A04, Greater
                  Noida West, 201301
                </p>
                <p className="flex items-center gap-2">☎️ +91 98684 60452</p>
                <p className="flex items-center gap-2">☎️ +91 92115 33963</p>
                <p className="flex items-center gap-2">
                  📧 contact@doctor4sure.com
                </p>
                <p className="flex items-center gap-2">
                  🌐 www.doctor4sure.com
                </p>
              </motion.div>

              {/* Social Icons */}
              <motion.div
                variants={fadeUp}
                className="flex space-x-6 mt-8 text-2xl"
              >
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaInstagram />
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaFacebook />
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaLinkedin />
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaYoutube />
                </motion.a>
              </motion.div>

              {/* Google Map Embed */}
              <motion.div
                variants={fadeUp}
                className="mt-6 rounded-lg overflow-hidden"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.965839052637!2d77.3912124!3d28.573645!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce74a5d55f5bb%3A0x123456789abcdef!2sNx%20One%2C%20Greater%20Noida%20West!5e0!3m2!1sen!2sin!4v1698100000000!5m2!1sen!2sin"
                  width="100%"
                  height="200"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg border-0"
                ></iframe>
              </motion.div>

              <motion.div className="mt-6 text-sm text-gray-200">
                SSL encrypted & secure. No fees until admission confirmed.
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* Footer - Modern Responsive */}
        <footer className="bg-gradient-to-t from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            {/* Brand & About */}
            <div className="md:col-span-1 text-center md:text-left">
              <img
                src={Logo}
                alt="Logo"
                className="h-32 w-auto mb-4 mx-auto md:mx-0"
                loading="lazy"
              />
              <p className="text-gray-400 mb-2">
                Empowering Dreams in Global Medicine Since 2013.
              </p>
              <p className="text-gray-500 text-sm">
                Licensed by Ministry of Education
              </p>
            </div>
            {/* Quick Links */}
            <div className="text-center md:text-left">
              <h4 className="font-bold mb-6 text-lg text-[#1E40AF]">
                Quick Links
              </h4>
              {[
                "Home",
                "About",
                "Destinations",
                "Services",
                "Gallery",
                "Contact",
              ].map((link, idx) => (
                <motion.a
                  key={idx}
                  href={`#${link.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.toLowerCase());
                  }}
                  className="block text-gray-400 hover:text-[#10B981] mb-2 transition-colors"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  {link}
                </motion.a>
              ))}
            </div>
            {/* Branches */}
            <div className="text-center md:text-left">
              <h4 className="font-bold mb-6 text-lg text-[#1E40AF]">
                Our Branches
              </h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Noida (HQ)</li>
                <li>Mumbai</li>
                <li>Kolkata</li>
                <li>Hyderabad</li>
                <li>Pune</li>
              </ul>
            </div>
            {/* Socials */}
            <div className="text-center md:text-left">
              <h4 className="font-bold mb-6 text-lg text-[#1E40AF]">
                Follow Us
              </h4>
              <div className="flex justify-center md:justify-start space-x-6 text-2xl">
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaInstagram />
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaFacebook />
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaLinkedin />
                </motion.a>
                <motion.a
                  href="#"
                  className="hover:text-[#10B981]"
                  {...subtleHover}
                >
                  <FaYoutube />
                </motion.a>
              </div>
              <p className="text-gray-500 text-sm mt-6">
                SSL Secured & Trusted by Thousands of Students Worldwide
              </p>
            </div>
          </div>
          {/* Bottom Legal Section */}
          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-400">
            <p className="mb-2">
              Legal:{" "}
              <a href="#" className="hover:text-[#10B981]">
                Privacy Policy
              </a>{" "}
              |{" "}
              <a href="#" className="hover:text-[#10B981]">
                Terms
              </a>
            </p>
            <p>&copy; Doctor4Sure 2025. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </ParallaxProvider>
  );
}
export default App;
