type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: Props) {
  return (
    <li
      className={`
        card
        flex flex-row items-start gap-[20px]
        bg-surface rounded-[15px]
        p-5
        ${className}
      `}
    >
      {children}
    </li>
  );
}