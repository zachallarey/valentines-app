import ProgressDots from "./ProgressDots";

export default function PageShell({
  step = 1,
  title,
  subtitle,
  children,
  footer,
}) {
  return (
    <div className="w-full max-w-[460px] md:max-w-[540px] page-animate">
      <div className="mb-3 text-center">
        <ProgressDots step={step} total={6} />
        {title && (
          <h1 className="heading text-4xl md:text-5xl text-purple-700 drop-shadow-sm">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="mt-1 text-sm md:text-base text-purple-600/90">
            {subtitle}
          </p>
        )}
      </div>

      {children}

      {footer && <div className="mt-4 text-center">{footer}</div>}
    </div>
  );
}
