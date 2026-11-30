import industrixData from "./industrix.json";

export type RawIndustrixData = typeof industrixData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

const sec = industrixData.IndustrixSolutions.sections;

export type IndustrixBrandData = typeof sec.Brand.variants.IndustrixBrand1;
export type IndustrixHeaderData = typeof sec.Header.variants.IndustrixHeader1;
export type IndustrixBannerData = typeof sec.Banner.variants.IndustrixBanner1;
export type IndustrixStatsData = typeof sec.Stats.variants.IndustrixStats1;
export type IndustrixAboutData = typeof sec.AboutSection.variants.IndustrixAbout1;
export type IndustrixServicesData = typeof sec.Services.variants.IndustrixServices1;
export type IndustrixGalleryData = typeof sec.Gallery.variants.IndustrixGallery1;
export type IndustrixProjectsData = typeof sec.Projects.variants.IndustrixProjects1;
export type IndustrixTestimonialData = typeof sec.Testimonial.variants.IndustrixTestimonial1;
export type IndustrixFaqData = typeof sec.Faq.variants.IndustrixFaq1;
export type IndustrixContactData = typeof sec.ContactSection.variants.IndustrixContact1;
export type IndustrixFooterData = typeof sec.Footer.variants.IndustrixFooter1;

export const site = {
  brand: sec.Brand.variants.IndustrixBrand1,
  navbar: sec.Header.variants.IndustrixHeader1,
  banner: sec.Banner.variants.IndustrixBanner1,
  stats: sec.Stats.variants.IndustrixStats1,
  about: sec.AboutSection.variants.IndustrixAbout1,
  services: sec.Services.variants.IndustrixServices1,
  gallery: sec.Gallery.variants.IndustrixGallery1,
  projects: sec.Projects.variants.IndustrixProjects1,
  testimonial: sec.Testimonial.variants.IndustrixTestimonial1,
  faq: sec.Faq.variants.IndustrixFaq1,
  contact: sec.ContactSection.variants.IndustrixContact1,
  footer: sec.Footer.variants.IndustrixFooter1,
};

export default industrixData;
