type LogoProps = {
  size?: number;
};

export default function Logo({ size = 50 }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="none"
      viewBox="27 16.074 116.85 128.052"
    >
      <path
        stroke="#6366F1"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="30"
        d="M42 38.5c0-5.7 6.2-9.3 11.1-6.4l72 41.5c5 2.9 5 10.1 0 13l-72 41.5c-4.9 2.9-11.1-.7-11.1-6.4z"
      ></path>
    </svg>
  );
}
