function Input({ type = "text", placeholder }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="border border-gray-400 rounded p-2"
    />
  );
}

export default Input;