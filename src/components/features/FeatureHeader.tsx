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
      id="features-title"
      className="mb-12 text-center sm:mb-16"
      role="heading"
      aria-level={2}
      aria-label="Websites designed and built for businesses. Thoughtful design. Reliable code. Real results."
    >
      <WordsPullUpMultiStyle
        className="w-full text-xl font-normal text-primary sm:text-2xl md:text-3xl lg:text-4xl"
        segments={PRIMARY_SEGMENTS}
      />
      <WordsPullUpMultiStyle
        className="mt-1 w-full text-xl font-normal text-gray-300 sm:text-2xl md:text-3xl lg:text-4xl"
        segments={SECONDARY_SEGMENTS}
      />
    </div>
  );
}

export default FeatureHeader;
