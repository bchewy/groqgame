import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-green-800 mb-4">CODE JENGA</h1>
        <p className="text-2xl text-green-600 mb-8">Make it smaller. Keep it green.</p>
        <Link 
          href="/board" 
          className="inline-block bg-green-600 text-white px-8 py-4 rounded-lg text-xl font-semibold hover:bg-green-700 transition-colors"
        >
          View Scoreboard
        </Link>
        <div className="mt-8 text-green-700">
          <p className="text-sm">Run <code className="bg-green-100 px-2 py-1 rounded">npm test</code> to check your refactors</p>
          <p className="text-sm mt-2">Run <code className="bg-green-100 px-2 py-1 rounded">TEAM=yourteam npm run score</code> to submit</p>
        </div>
      </div>
    </div>
  );
}

