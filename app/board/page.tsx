'use client';

import { useState, useEffect } from 'react';

interface Score {
  team: string;
  loc: number;
  time: number;
}

export default function Scoreboard() {
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchScores = async () => {
    try {
      const response = await fetch('/api/submit');
      const data = await response.json();
      setScores(data.scores || []);
    } catch (error) {
      console.error('Failed to fetch scores:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScores();
    const interval = setInterval(fetchScores, 2000); // Refresh every 2 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center">
        <div className="text-green-600 text-xl">Loading scoreboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-6xl font-bold text-green-800 mb-2">CODE JENGA</h1>
          <p className="text-green-600 text-lg">Make it smaller. Keep it green.</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Leaderboard</h2>
          
          {scores.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No scores submitted yet. Be the first to compress some code!
            </div>
          ) : (
            <div className="space-y-3">
              {scores.map((score, index) => (
                <div
                  key={`${score.team}-${score.time}`}
                  className={`flex items-center justify-between p-4 rounded-lg ${
                    index === 0 
                      ? 'bg-yellow-100 border-2 border-yellow-300' 
                      : index === 1 
                      ? 'bg-gray-100 border-2 border-gray-300'
                      : index === 2
                      ? 'bg-orange-100 border-2 border-orange-300'
                      : 'bg-green-50 border border-green-200'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`text-2xl font-bold ${
                      index === 0 ? 'text-yellow-600' : 
                      index === 1 ? 'text-gray-600' : 
                      index === 2 ? 'text-orange-600' : 
                      'text-green-600'
                    }`}>
                      {index + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-lg text-gray-800">
                        {score.team}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(score.time).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">
                      {score.loc}
                    </div>
                    <div className="text-sm text-gray-500">LOC</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 text-center text-green-600">
          <p className="text-sm">Auto-refreshing every 2 seconds</p>
          <p className="text-xs mt-1">Run <code className="bg-green-100 px-2 py-1 rounded">pnpm score</code> to submit your LOC</p>
        </div>
      </div>
    </div>
  );
}
