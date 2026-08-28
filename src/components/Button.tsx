interface btnProps {
  category: string;
  currentActive: string;
  handler: (category: string) => void;
}

const Button = ({ handler, category, currentActive }: btnProps) => {
  const defaultClass =
    "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors";
  return (
    <button
      onClick={() => handler(category)}
      className={`${defaultClass} ${
        currentActive === category
          ? "bg-black text-white" // Active styling
          : "bg-gray-100 text-gray-800 hover:bg-gray-200" // Inactive styling
      }`}
    >
      {category}
    </button>
  );
};

export default Button;
