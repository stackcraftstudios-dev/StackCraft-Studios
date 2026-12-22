export interface TextCardData {
  number: string;
  title: string;
  slug: string;
  description: string;
  bestFor: string;
  icon: string;
  items: string[];
}

export const FEATURE_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4";

export const TEXT_CARDS: TextCardData[] = [
  {
    number: "01",
    title: "Business Websites.",
    slug: "business-websites",
    description:
      "A clear, conversion-minded website that makes your business easy to understand and easy to contact.",
    bestFor:
      "Businesses that need a polished online presence without unnecessary complexity.",
    icon:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85",
    items: [
      "Conversion-focused layouts",
      "Responsive on every device",
      "Easy-to-manage content",
      "Fast, reliable performance",
    ],
  },
  {
    number: "02",
    title: "Brand & UI/UX Design.",
    slug: "brand-ui-ux",
    description:
      "A consistent visual direction and intuitive interface system across every screen.",
    bestFor:
      "Businesses ready to look more coherent and guide visitors with confidence.",
    icon:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85",
    items: [
      "Brand-aligned visual direction",
      "Intuitive user journeys",
      "Polished interface systems",
    ],
  },
  {
    number: "03",
    title: "Development & Growth.",
    slug: "development-growth",
    description:
      "Reliable implementation and a foundation for content updates, optimization, and future ideas.",
    bestFor:
      "Businesses that need a solid website foundation and ongoing technical support.",
    icon:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85",
    items: [
      "Clean, scalable code",
      "Performance optimization",
      "Ongoing technical support",
    ],
  },
];
