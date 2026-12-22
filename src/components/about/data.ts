import type { TextSegment } from "../WordsPullUpMultiStyle";

export const ABOUT_HEADING_SEGMENTS: TextSegment[] = [
  { text: "Two friends.", className: "font-normal" },
  { text: "One shared goal:", className: "font-serif italic" },
  { text: "websites that feel right.", className: "font-normal" },
];

export const ABOUT_BODY_TEXT =
  "Aakif and Hamza are the people behind StackCraft Studios. With 5+ years of experience as professional web developers and designers, they bring thoughtful design and reliable code together to turn good ideas into websites that work beautifully.";

export const ABOUT_SECONDARY_TEXT =
  "Not just pretty pages. Every layout, interaction, and detail is designed to help your business look credible, communicate clearly, and grow.";

export const STORY_PRINCIPLES = [
  {
    number: "01",
    title: "Design with intention",
    description: "Every section has a reason to be there.",
  },
  {
    number: "02",
    title: "Build with care",
    description: "Every screen and interaction works smoothly.",
  },
  {
    number: "03",
    title: "Grow with clarity",
    description: "Every detail supports your business goals.",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Hamza",
    image: "/images/hamza.jpeg",
    alt: "Portrait of Hamza from StackCraft Studios",
    width: 812,
    height: 1015,
  },
  {
    name: "Aakif",
    image: "/images/aakif.jpg",
    alt: "Portrait of Aakif from StackCraft Studios",
    width: 1600,
    height: 1600,
  },
];
