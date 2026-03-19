type SectionCurveProps = {
  flip?: boolean;
};

export default function SectionCurve({ flip = false }: SectionCurveProps) {
  return <div className={`section-curve${flip ? " section-curve-flip" : ""}`} aria-hidden="true" />;
}
