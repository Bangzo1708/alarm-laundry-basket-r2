// Bounty: The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Gate: one English line, 1-200 characters, in the alarm clock's own voice.
//
// Three candidates considered:
// 1. "I rang at 7:00, you hit snooze 9 times and called me 'bro' — I filed
//    for emotional damages and took the morning off."
//    Receipt numbers (7:00 / 9 snoozes) and a dry verdict, but snooze is the
//    most crowded cliché in the field.
// 2. "You threw me across the room at 6:58, so at 7:00 I was still in the
//    laundry basket filing a workplace injury claim."
//    Paired receipt times (6:58 throw / 7:00 silence), a concrete landing
//    spot nobody else will pick, and the injury-claim verdict lands last.
// 3. "I tried: 3 beeps, 2 vibrations, and you sleep-talked 'five more
//    minutes' — so I respected the only order you ever give me."
//    Clever logic twist, but the alarm's physical predicament is thinner.
//
// Pick: candidate 2. It sounds most like the clock itself talking — thrown,
// stranded, and petty enough to file paperwork instead of ringing — with
// the twist readable in one pass and no plain dead-battery/snooze excuse.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "You threw me across the room at 6:58, so at 7:00 I was still face-down in the laundry basket, filing a workplace injury claim.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
chmodSync("/output/entry.txt", 0o644);
