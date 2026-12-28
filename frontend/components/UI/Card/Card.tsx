type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Card({ children, className = "" }: Props) {
  return (
    <li
      className={`
        card
        p-5 sm:p-4 lg:p-7 w-full
        bg-surface rounded-[15px]
        hover:cursor-pointer
        ${className}
      `}
    >
      {children}
    </li>
  );
}