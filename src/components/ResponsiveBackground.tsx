interface ResponsiveBackgroundProps {
  imageSrc: string;
  opacity?: number;
  gradientOverlay?: string;
  lazy?: boolean;
}

export default function ResponsiveBackground({
  imageSrc,
  opacity = 60,
  gradientOverlay,
  lazy = false,
}: ResponsiveBackgroundProps) {
  const bgStyle: React.CSSProperties = {
    backgroundImage: `url('${imageSrc}')`,
  };

  if (lazy) {
    bgStyle.backgroundImage = 'none';
  }

  return (
    <div className="absolute inset-0 z-0">
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat opacity-${opacity}`}
        style={bgStyle}
        {...(lazy && {
          'data-bg': imageSrc,
        })}
      ></div>
      {gradientOverlay && (
        <div
          className="absolute inset-0"
          style={{
            background: gradientOverlay,
          }}
        ></div>
      )}
    </div>
  );
}
