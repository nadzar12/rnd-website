type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      className={
        variant === "primary"
          ? "rounded-xl bg-yellow-400 px-8 py-4 font-bold text-black transition hover:scale-105"
          : "rounded-xl border border-white px-8 py-4 transition hover:bg-white hover:text-blue-700"
      }
    >
      {children}
    </button>
  );
}