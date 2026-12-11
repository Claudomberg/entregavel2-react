function Card({ titulo, descricao }) {
  return (
    <div className="border border-gray-300 rounded p-4 bg-white">
      <h2 className="text-xl font-bold">{titulo}</h2>
      <p>{descricao}</p>
    </div>
  );
}

export default Card;