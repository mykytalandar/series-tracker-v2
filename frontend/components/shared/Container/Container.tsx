type ContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({
  children,
  className = "",
}: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 sm:px-7 lg:px-[50px] ${className}`}>
      {children}
    </div>
  );
}
