Multi-Stopwatch + Countdown

How to run
1. Clone or download this repository.
2. Open the `index.html` file in your browser.
3. Done! You can add multiple *Stopwatches* and *Timers*, each running independently.

Features (MVP)
- Stopwatches Section**
  - Add multiple stopwatches.
  - Each stopwatch can *Start/Pause*, *Reset*, and record *Lap times*.
  - Lap times appear in a list under the stopwatch.

Timers (Countdown) Section
  - Add multiple countdown timers.
  - User sets a start time in `MM:SS` format.
  - Timer counts down smoothly to `00:00.000`.
  - When it reaches zero:
    - It stops automatically.
    - Shows a clear visual cue (`Time’s up!` text and color change).

General
  - Time format is always *MM:SS.mmm* (e.g., `02:07.245`).
  - Each stopwatch or timer works *independently*.
  - DOM-driven (no page reloads).

Challenge 
- Delete a stopwatch/timer card with confirmation.
- Persist data in localStorage.
- Rename a stopwatch or timer.
- Reorder cards (drag-and-drop or keyboard shortcuts).
- Extra data like fastest lap highlight or averages.

Known issues / limitations
- Countdown input does not validate times greater than `59:59`.
- The "time up" signal is only a visual change (no sound).
- No persistence when refreshing the page.
