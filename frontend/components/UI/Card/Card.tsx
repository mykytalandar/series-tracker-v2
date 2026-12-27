type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: Props) {
  return (
    <li
      className={`
        card
        p-5 w-full
        bg-surface rounded-[15px]
        ${className}
      `}
    >
      {children}
    </li>
  );
}