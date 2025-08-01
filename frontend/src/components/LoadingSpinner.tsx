export default function LoadingSpinner() {
  return (
    <div className="flex min-h-screen min-w-min bg-purple-200 items-center justify-center">
      <div className="loader border-t-transparent border-solid animate-spin rounded-full border-4 border-pink-500 h-16 w-16"></div>
    </div>
  );
}