import type { TextSegment } from "../WordsPullUpMultiStyle";

export const ABOUT_HEADING_SEGMENTS: TextSegment[] = [
  { text: "Two friends.", className: "font-normal" },
  { text: "One shared standard:", className: "font-serif italic" },
  { text: "design and code that work.", className: "font-normal" },
];

export const ABOUT_BODY_TEXT =
  "StackCraft Studios is a two-friend studio built by Aakif and Hamza. With 5+ years of experience as professional web developers and designers, we bring design and development together to create clear, responsive websites for businesses.";

export const ABOUT_SECONDARY_TEXT =
  "We care about the details that make a website useful: a clear visual direction, thoughtful interactions, reliable code, and an experience that works across screens.";

export const STORY_PRINCIPLES = [
  {
    number: "01",
    title: "Clarity before decoration",
    description: "We make the next step easy for visitors to understand.",
  },
  {
    number: "02",
    title: "Design and code together",
    description: "The visual direction and the implementation stay connected.",
  },
  {
    number: "03",
    title: "Built for real screens",
    description: "Responsive layouts and careful interactions come as standard.",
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
