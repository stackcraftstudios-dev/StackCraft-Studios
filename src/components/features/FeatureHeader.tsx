import WordsPullUpMultiStyle from "../WordsPullUpMultiStyle";

const PRIMARY_SEGMENTS = [
  { text: "Websites designed and built for businesses.", className: "" },
];

const SECONDARY_SEGMENTS = [
  { text: "Thoughtful design. Reliable code. Real results.", className: "" },
];

export function FeatureHeader() {
  return (
    <div
      className="text-center mb-12 sm:mb-16"
      role="heading"
      aria-level={2}
      aria-label="Websites designed and built for businesses. Thoughtful design. Reliable code. Real results."
    >
      <WordsPullUpMultiStyle
        className="w-full text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-primary"
        segments={PRIMARY_SEGMENTS}
      />
      <WordsPullUpMultiStyle
        className="w-full mt-1 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal text-gray-500"
        segments={SECONDARY_SEGMENTS}
      />
    </div>
  );
}

export default FeatureHeader;
