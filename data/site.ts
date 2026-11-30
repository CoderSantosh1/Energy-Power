// All page content lives here. Every image path points to a local file in public/images.

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonial", href: "#testimonial" },
  { label: "FAQ", href: "#faq" },
];

export const images = {
  logo: "/images/logo-mark.svg",
  hero: "/images/hero-power-plant.svg",
  about: "/images/about-engineer.svg",
  wave: "/images/wave-divider.svg",
};

export const heroStats = [
  { value: 25, suffix: "+", label: "Years of Experience" },
  { value: 850, suffix: "+", label: "Projects Delivered" },
  { value: 12, suffix: " GW", label: "Power Capacity Built" },
  { value: 40, suffix: "+", label: "Countries Served" },
];

export const services = [
  { icon: "bolt", title: "Power Generation", text: "Thermal, combined-cycle and nuclear-ready plant engineering from concept to commissioning." },
  { icon: "sun", title: "Solar Energy", text: "Utility-scale and rooftop PV farms with smart tracking and storage integration." },
  { icon: "wind", title: "Wind Power", text: "Onshore wind farm design, turbine installation and long-term O&M programs." },
  { icon: "factory", title: "Oil & Gas", text: "Refinery upgrades, pipelines and process automation built for safety and uptime." },
  { icon: "tower", title: "Transmission", text: "High-voltage substations and grid lines that move power reliably across regions." },
  { icon: "wrench", title: "Maintenance", text: "Predictive maintenance powered by IoT sensors and 24/7 remote monitoring." },
];

export const marqueeItems = [
  "Power Plants", "Solar Farms", "Wind Energy", "Substations", "Oil & Gas", "Hydro Power", "Automation", "Green Hydrogen",
];

export const galleryCategories = ["All", "Renewable", "Power", "Oil & Gas"] as const;

export const gallery = [
  { src: "/images/hero-power-plant.svg", title: "Combined-Cycle Plant", category: "Power" },
  { src: "/images/gallery-solar-farm.svg", title: "Solar Farm", category: "Renewable" },
  { src: "/images/gallery-wind-farm.svg", title: "Wind Farm", category: "Renewable" },
  { src: "/images/gallery-substation.svg", title: "HV Substation", category: "Power" },
  { src: "/images/gallery-refinery.svg", title: "Refinery Complex", category: "Oil & Gas" },
  { src: "/images/gallery-hydro-dam.svg", title: "Hydro Dam", category: "Renewable" },
  { src: "/images/gallery-pipeline.svg", title: "Gas Pipeline", category: "Oil & Gas" },
] as const;

export const projects = [
  { image: "/images/gallery-solar-farm.svg", title: "Sunvalley 500 MW Solar Park", location: "Rajasthan, India", capacity: "500 MW", progress: 100, status: "Completed" },
  { image: "/images/gallery-wind-farm.svg", title: "Coastal Breeze Wind Farm", location: "Gujarat, India", capacity: "320 MW", progress: 82, status: "In Progress" },
  { image: "/images/gallery-substation.svg", title: "Northgrid 400 kV Substation", location: "Punjab, India", capacity: "400 kV", progress: 64, status: "In Progress" },
  { image: "/images/gallery-hydro-dam.svg", title: "Bluewater Hydro Upgrade", location: "Uttarakhand, India", capacity: "240 MW", progress: 100, status: "Completed" },
];

export const testimonialImages = {
  background: "/images/testimonial-refinery-bg.svg",
  skyline: "/images/testimonial-skyline.svg",
  wave: "/images/testimonial-wave.svg",
};

export const testimonials = [
  { avatar: "/images/client-michael.svg", name: "Michael Brown", role: "Operations Head, ABC Energy", quote: "Excellent service and professional team. Their industrial solutions helped us improve efficiency." },
  { avatar: "/images/client-sarah.svg", name: "Sarah Johnson", role: "Project Manager, Global Power Ltd.", quote: "A reliable partner for our industrial projects. Quality, timely delivery and great support." },
  { avatar: "/images/client-david.svg", name: "David Wilson", role: "CEO, Industrial Corp", quote: "Their expertise in energy and industrial solutions is truly impressive. Highly recommended!" },
  { avatar: "/images/client-ananya.svg", name: "Ananya Rao", role: "Head of Operations, GridCo", quote: "Flawless substation commissioning. Their safety culture set a new benchmark for our vendors." },
  { avatar: "/images/client-rajesh.svg", name: "Rajesh Mehta", role: "COO, Sunvalley Energy", quote: "They delivered our 500 MW solar park two months early. A world-class, responsive team." },
];

export const faqs = [
  { q: "What industries does Industrix serve?", a: "We work across power generation, renewables (solar, wind, hydro), transmission & distribution, and oil & gas, for utilities, IPPs and industrial clients." },
  { q: "Do you handle projects end-to-end?", a: "Yes. We offer full EPC — feasibility, design, procurement, construction, commissioning — plus long-term operations and maintenance." },
  { q: "How do you ensure safety on site?", a: "Every site runs an ISO 45001 certified safety system with daily toolbox talks, permit-to-work controls and real-time incident reporting." },
  { q: "How long does a typical project take?", a: "A rooftop solar project can take weeks, while a utility-scale plant typically runs 12–30 months depending on size and permitting." },
  { q: "How do I get a quote?", a: "Click “Get a Quote”, share your requirements, and our engineering team will reply with a scoped proposal within 48 hours." },
];

// ---------- footer ----------
export const footerImages = {
  refinery: "/images/footer-refinery.svg",
  waves: "/images/footer-waves.svg",
};

export const footerLinks = [...navLinks, { label: "Contact", href: "#contact" }];

export const footerServices = [
  { icon: "bolt", label: "Energy & Power" },
  { icon: "drop", label: "Oil & Gas" },
  { icon: "flask", label: "Chemical" },
  { icon: "industry", label: "Industrial Solutions" },
  { icon: "car", label: "Automobile" },
  { icon: "wrench", label: "Maintenance & Support" },
];

// replace "#" with your real profile URLs
export const socialLinks = [
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com" },
  { name: "YouTube", icon: "youtube", href: "https://www.youtube.com" },
  { name: "X", icon: "x", href: "https://www.x.com" },
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com" },
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com" },
];
