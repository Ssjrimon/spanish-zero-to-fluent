# Habits: daily goals, streaks, no hearts, no paywalls (spec for the UI bot)

The goal is consistent daily practice without pressure mechanics. Time counts, not lives.

## Daily goal (time-based)

- Simon picks a daily goal: **5, 10, 15 or 20 minutes** (default 10). He can change it any time; changes apply from the next day.
- **Active time** counts: time with the app in the foreground and an interaction (answer, tap, play, speech) in the last 60 seconds. Hands-free drills and listening count while audio is playing, even with the screen off.
- The daily ring fills toward the goal. Hitting the goal marks the day **done**. Extra time is shown ("+7 min") but there is no separate reward.
- The day boundary is local midnight in America/Chicago (Simon's timezone setting). Store `dayKey = YYYY-MM-DD` in his zone.
- Suggested plan for the time chosen: 5 min = review + 1 drill; 10 = + cloze or dictation; 15 = + new lesson step; 20 = + listening or tutor role-play.

## Streak

- The streak counts consecutive done days.
- **Streak freezes:** Simon earns 1 freeze for every 7-day streak, holding at most 2. A missed day automatically uses a freeze if one is available; the streak continues and that day shows a snowflake.
- **Repair window:** if no freeze is available, he can repair a missed day by doing **twice** the daily goal within the next 24 hours. This is allowed once per 30 days.
- **Rest days:** Simon may mark up to 1 planned rest day per week in advance. It does not break or extend the streak.
- Breaking the streak shows the longest streak and a gentle message. Never show guilt notifications.
- Reminders: one notification at the time Simon chooses, sent only if the day is not done yet. Never send more than one a day.

## No hearts, no paywalls

- **No hearts, lives, or energy.** Mistakes never block progress. They go to the mistake notebook (docs/mistake-notebook.md).
- **No paywalls, gems, or purchasable boosts.** Every feature and every content file is available. Nothing is locked behind ads or streaks.
- **No leaderboards by default.** Progress compares Simon to his own past: minutes per week, words known, can-do items ticked.
- Stage gates stay educational. A stage check suggests review when the score is below 70%, but Simon can always continue.

## Data (Convex)

```ts
settings: { dailyGoalMin: 5 | 10 | 15 | 20; reminderTime?: 'HH:MM'; timezone: 'America/Chicago' }
days: { dayKey: string; activeSec: number; goalMin: number; done: boolean; frozen?: boolean; repaired?: boolean; rest?: boolean }
streak: { current: number; longest: number; freezes: 0 | 1 | 2; lastRepairAt?: number }
```
