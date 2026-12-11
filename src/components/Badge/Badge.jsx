function Badge({ children, variant = "success" }) {
  const variantes = {
    success: "bg-green-100 text-green-700",
    error: "bg-red-100 text-red-700"
  };

  return (
    <span className={`px-2 py-1 rounded ${variantes[variant]}`}>
      {children}
    </span>
  );
}

export default Badge;