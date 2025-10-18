import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for scores
const scores: { team: string; loc: number; time: number }[] = [];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { team, loc } = body;

    // Validate input
    if (!team || typeof team !== 'string') {
      return NextResponse.json({ error: 'Team name is required' }, { status: 400 });
    }

    if (typeof loc !== 'number' || loc < 0) {
      return NextResponse.json({ error: 'Valid LOC count is required' }, { status: 400 });
    }

    // Add score to array
    scores.push({
      team: team.trim(),
      loc,
      time: Date.now()
    });

    // Sort by LOC ascending, then by time (first to submit wins ties)
    scores.sort((a, b) => {
      if (a.loc !== b.loc) {
        return a.loc - b.loc;
      }
      return a.time - b.time;
    });

    return NextResponse.json({ 
      ok: true, 
      message: `Score submitted: ${team} - ${loc} LOC`,
      position: scores.findIndex(s => s.team === team && s.loc === loc && s.time === scores[scores.length - 1].time) + 1
    });

  } catch (error) {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ scores });
}
