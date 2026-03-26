export default function ProductCard({ product }) {
  const handleClick = () => {
    if (product.product_url) {
      window.open(product.product_url, "_blank"); // open in new tab
    }
  };

  return (
    <div
      onClick={handleClick}
      className="
        bg-gray-900 rounded-2xl p-4 cursor-pointer
        transition duration-300 ease-in-out
        hover:scale-105 hover:bg-gray-800
        hover:shadow-2xl hover:shadow-black/50
      "
    >
      <img
        src={product.image_url}
        alt={product.name}
        className="w-full h-48 object-cover rounded-xl"
      />

      <div className="mt-3">
        <h2 className="text-white font-semibold text-sm line-clamp-2">
          {product.name}
        </h2>

        <p className="text-gray-400 text-xs mt-1">
          {product.slogan || "Unknown brand"}
        </p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-green-400 font-bold">
            {product.price} {product.currency}
          </span>

          <span className="text-xs text-gray-500 uppercase">
            {product.source}
          </span>
        </div>
      </div>
    </div>
  );
}