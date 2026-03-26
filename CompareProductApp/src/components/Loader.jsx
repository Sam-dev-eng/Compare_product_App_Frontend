export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
       <p className="text-gray-400 mt-8 text-center">
        🔎 Finding the best deals across multiple stores... <br />
            This may take up to a few minutes ⏳
      </p>
      {/* Animated card skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full px-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-gray-800 rounded-2xl p-4 animate-pulse"
          >
            <div className="h-40 bg-gray-700 rounded-xl mb-3"></div>
            <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-700 rounded w-1/2"></div>
          </div>
        ))}
      </div>

      {/* Message */}
     
    </div>
  );
}