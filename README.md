# CODE JENGA 🧱

**Make it smaller. Keep it green.**

A competitive coding game where teams refactor verbose utility code down to the smallest possible LOC while keeping all tests passing.

## The Game (1 sentence)

Start with fully working repo. Teams delete/refactor as much code as possible while all tests stay green. Lowest LOC wins.

## Why It Slaps

- **Zero moving parts** - no mutators, no fancy infra
- **Cursor-native** - prompt to compress/refactor; watch tests
- **Spectator-friendly** - "lines dropped" leaderboard is instantly understandable  
- **Funny** - cursed one-liners, outrageous refactors, roastable commit messages

## How to Run

### Setup
```bash
npm install
npm run dev
```

### Playing the Game

1. **Start the scoreboard**: Visit `http://localhost:3000/board` to see the live leaderboard
2. **Refactor code**: Edit files in `/src` only - make them as small as possible!
3. **Keep tests green**: Run `npm test` to ensure all tests still pass
4. **Submit score**: Run `TEAM=your-team-name npm run score` to submit your LOC count

### Rules

- ✅ Edit `/src` only - tests & package.json are locked
- ✅ Must pass `npm test` 
- ✅ Lowest LOC wins
- ✅ Tie-breaker: first to submit the winning LOC
- ❌ No cheating - tests must actually pass

## Scripts

- `npm test` - Run all tests
- `npm run score` - Count LOC in src/ and submit to scoreboard
- `npm run dev` - Start development server
- `npm run build` - Build for production

## Scoring

The score script automatically:
- Scans `src/**/*.{ts,tsx,js,jsx}` 
- Counts non-empty, non-comment lines
- POSTs to scoreboard with your team name
- Shows your submitted LOC count

## Fun Awards 🏆

- **"One-Line Wonder"** - shortest function
- **"Regex Menace"** - most questionable but legal refactor  
- **"Docstring Massacre"** - most comments removed while staying readable

## Tips to Juice the Fun

- Projector shows `/board` for everyone to see
- MC does "live diff show-and-tell" for top team's spiciest change
- Add bonus test at minute 8 to shake rankings
- Roast the most cursed refactors

## Project Structure

```
├── src/           # Intentionally verbose utility code (refactor this!)
│   ├── stringUtils.ts
│   ├── arrayUtils.ts  
│   ├── mathUtils.ts
│   └── objectUtils.ts
├── tests/         # Locked Jest tests (don't touch!)
├── app/
│   ├── board/     # Live scoreboard UI
│   └── api/submit # Score submission endpoint
└── package.json   # Scripts and dependencies
```

## Example Refactor

**Before (verbose):**
```typescript
export function capitalizeFirstLetter(inputString: string): string {
  if (inputString === null || inputString === undefined || inputString.length === 0) {
    return inputString;
  }
  const firstCharacter = inputString.charAt(0).toUpperCase();
  const remainingString = inputString.slice(1);
  const result = firstCharacter + remainingString;
  return result;
}
```

**After (compressed):**
```typescript
export const capitalizeFirstLetter=(s:string)=>s?s[0].toUpperCase()+s.slice(1):s
```

**LOC dropped: 8 → 1** 🎉

---

*Ready to compress some code? Let's see who can make it the smallest!*