export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50 text-center p-6">
      {/* ✅ Shop Picture */}
      <img
        src="flower1.jpeg"
        alt="Flower Shop"
        className="rounded-lg shadow-lg mb-6"
      />

      {/* ✅ Shop Name */}
      <h1 className="text-4xl font-bold text-pink-700 mb-2">
        Blossom Flowers
      </h1>

      {/* ✅ Tagline */}
      <p className="text-lg text-gray-700 max-w-xl">
        Fresh flowers for every occasion – spreading happiness one bouquet at a time.
      </p>
    </div>
  );
}
