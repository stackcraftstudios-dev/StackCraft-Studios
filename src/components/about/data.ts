import type { TextSegment } from "../WordsPullUpMultiStyle";
import { STUDIO_CO_FOUNDERS, STUDIO_TEAM_SIZE } from "../../constants";

export const ABOUT_HEADING_SEGMENTS: TextSegment[] = [
  { text: "Two co-founders.", className: "font-normal" },
  { text: "Twenty-seven minds.", className: "font-serif italic" },
  { text: "One bold direction.", className: "font-normal" },
];

export const ABOUT_BODY_TEXT = `${STUDIO_CO_FOUNDERS} are the co-founders of StackCraft Studios, leading a ${STUDIO_TEAM_SIZE}-member team of designers and developers. With 5+ years of professional experience, we turn ambitious ideas into clear, responsive websites for businesses.`;

export const ABOUT_SECONDARY_TEXT = `Our story is bigger than two portraits: it is a team of ${STUDIO_TEAM_SIZE} people bringing different strengths, big ideas, and one shared standard to every project.`;

export const FOUNDER_STORY = [
  {
    number: "01",
    title: "The spark",
    body: `${STUDIO_CO_FOUNDERS} brought a shared conviction to StackCraft Studios: design and development should move as one.`,
  },
  {
    number: "02",
    title: "The team",
    body: `Today, ${STUDIO_TEAM_SIZE} team members stand behind that vision. Every project has the benefit of a wider team, different perspectives, and one shared standard.`,
  },
  {
    number: "03",
    title: "The next chapter",
    body: "We are building for businesses that want more than a beautiful page. They want momentum, purpose, and a digital experience ready for what comes next.",
  },
];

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
    role: "Co-founder",
    image: "/images/hamza.jpeg",
    alt: "Co-founder Hamza of StackCraft Studios",
    width: 812,
    height: 1015,
  },
  {
    name: "Aakif",
    role: "Co-founder",
    image: "/images/aakif.jpg",
    alt: "Co-founder Aakif of StackCraft Studios",
    width: 1600,
    height: 1600,
  },
];
