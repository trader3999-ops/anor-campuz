export default function WaveDivider({
  fromColor = "#ffffff",
  toColor = "#f0fdf4",
  flip = false,
}: {
  fromColor?: string;
  toColor?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="w-full overflow-hidden leading-[0] block"
      style={{ background: fromColor, transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 70"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-[50px] md:h-[70px] block"
      >
        <path
          d="M0,30 C240,70 480,0 720,35 C960,70 1200,10 1440,40 L1440,70 L0,70 Z"
          fill={toColor}
        />
      </svg>
    </div>
  );
}
