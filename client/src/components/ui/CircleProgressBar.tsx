interface CircleProgressBarProps {
  progress: number;
  children: React.ReactNode;
  reverse?: boolean;
}

export const CircleProgressBar = ({
  progress,
  children,
  reverse = false,
}: CircleProgressBarProps) => {
  const radius = 17;
  const stroke = 1;
  const normalizedRadius = radius - stroke / 2;
  const circumference = 2 * Math.PI * normalizedRadius;
  const offset = reverse
    ? circumference - ((100 - progress) / 100) * circumference
    : circumference - (progress / 100) * circumference;
  const opacity = progress === 0 || progress === 100 ? 0 : 1;

  const baseTransform = `rotate(-90 ${radius} ${radius})`;
  const reverseTransform = `scale(-1,1) translate(-${
    radius * 2
  },0) rotate(-90 ${radius} ${radius})`;

  return (
    <div
      style={{ position: "relative", width: radius * 2, height: radius * 2 }}
    >
      <svg
        width={radius * 2}
        height={radius * 2}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <circle
          stroke="transparent"
          fill="none"
          strokeWidth={stroke}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          style={{ opacity }}
        />

        <circle
          stroke="#fff"
          fill="none"
          strokeWidth={stroke}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          strokeDasharray={circumference}
          strokeDashoffset={reverse ? -offset : offset}
          strokeLinecap="round"
          transform={reverse ? reverseTransform : baseTransform}
          style={{
            transition: "stroke-dashoffset 0.3s ease-out",
            stroke: "#fff",
            opacity,
          }}
        />
      </svg>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: radius * 2,
          height: radius * 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </div>
  );
};
