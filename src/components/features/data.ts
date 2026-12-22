export interface TextCardData {
  number: string;
  title: string;
  icon: string;
  items: string[];
}

export const FEATURE_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4";

export const TEXT_CARDS: TextCardData[] = [
  {
    number: "01",
    title: "Project Storyboard.",
    icon:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85",
    items: [
      "Frame-by-frame shot planning",
      "Drag-and-drop timeline editor",
      "Shared collaborative canvas",
      "One-click format export",
    ],
  },
  {
    number: "02",
    title: "Smart Critiques.",
    icon:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85",
    items: [
      "AI-driven scene analysis",
      "Contextual creative notes",
      "Seamless tool integrations",
    ],
  },
  {
    number: "03",
    title: "Immersion Capsule.",
    icon:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85",
    items: [
      "Silence distracting notifications",
      "Curated ambient soundscapes",
      "Smart schedule syncing",
    ],
  },
];
