function SectionHeading({
  heading,
  subheading,
  headingSpan,
}: {
  heading: string;
  subheading: string;
  headingSpan: string;
}) {
  return (
    <>
      <div className="flex justify-center">
        <h5 className="text-center text-[20px] text-[#840500] bg-[#FEF8F8] rounded-xl inline-block font-semibold mx-auto px-4 py-1 mb-5">
          {subheading}
        </h5>
      </div>
      <h1 className="text-center font-bold text-3xl md:text-5xl text-[var(--about-heading-text)] ">
        {heading} | <span className="text-[#D15D54]">{headingSpan}</span>
      </h1>
    </>
  );
}

export default SectionHeading;
