// components/Hero/FeatureCard.jsx

export default function FeatureCard({ children, title, desc }) {
  return (
    <div>
      {/* SVG SLOT */}
      <div className="mb-4">
        {children}
      </div>

      <h3 className="text-white text-[24px] font-inter mb-1">
        {title}
      </h3>

      <p className="text-white text-[16px] leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
