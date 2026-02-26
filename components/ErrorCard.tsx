interface ErrorCardProps {
  message: string;
}

export default function ErrorCard({ message }: ErrorCardProps) {
  return (
    <div className="max-w-md w-full mx-auto">
      <div className="backdrop-blur-lg bg-red-500/20 border border-red-500/30 rounded-2xl shadow-2xl p-8 text-center animate-fade-in">
        <div className="text-6xl mb-4">⚠️</div>
        <h2 className="text-2xl font-bold text-white mb-3">Oops!</h2>
        <p className="text-white/90">{message}</p>
        <div className="mt-6">
          <p className="text-white/70 text-sm">Please try searching for another city.</p>
        </div>
      </div>
    </div>
  );
}
