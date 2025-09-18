"use client";
export default function Parallelogram({ text, style }) {
  return (
    <div
      className={`${style} max-w-3xl mx-auto min-h-[144px] overflow-hidden lg:overflow-visible`}
    >
      <div
        className="relative bg-sky-50 p-8 md:p-12 h-full"
        style={{
          transform: "skew(10deg)", // Default skew for mobile screens
        }}
      >
        {/* Inner div to counter-skew the content so it remains straight */}
        <div
          className="h-full"
          style={{
            transform: "skew(-10deg)", // Counter-skew for mobile screens
          }}
        >
          {text}
        </div>

        {/* Using media queries to adjust the skew dynamically */}
        <style jsx>{`
          @media (min-width: 768px) {
            div[style] {
              transform: skew(30deg) !important;
            }
            div > div {
              transform: skew(-30deg) !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
}
