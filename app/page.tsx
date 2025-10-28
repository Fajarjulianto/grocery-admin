import Link from "next/link";

export default function WelcomePage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
        <p className="text-gray-400 mb-8">Please log in to continue.</p>
        <Link
          href="/login"
          className="bg-green-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-green-700 transition-colors"
        >
          Go to Login Page
        </Link>
      </div>
    </div>
  );
}
