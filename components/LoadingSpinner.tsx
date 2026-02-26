export default function LoadingSpinner() {
  return (
    <div className="max-w-md w-full mx-auto">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-2xl p-12 text-center animate-fade-in">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
        <p className="text-white/90 text-lg">Fetching weather data...</p>
      </div>
    </div>
  );
}
