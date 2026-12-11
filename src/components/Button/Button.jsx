function Button({ children, variant = "primary" }) {
  const variantes = {
    primary: "bg-blue-500 text-white",
    danger: "bg-red-500 text-white"
  };

  return (
    <button className={`px-4 py-2 rounded ${variantes[variant]}`}>
      {children}
    </button>
  );
}

export default Button;