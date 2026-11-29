# Football Man: crime & prison design (Tyler's decisions, 2026-11-29)

Status: BUILT in V 0.0.2.0000 (module p40b/m258.js, test real/crime1.js in the gate) from Tyler's full spec of 2026-11-29. Prison football league: NOT built (future update).
Version label stays V 0.0.2.0000 until Tyler says change (internal BUILD number 20000).

## Death and victims
- Real players (and Tyler's own/family characters) can never be murdered. Only made-up characters can be victims.
- Player Lives Matter still applies: a murdered player's career ends, but his stats, history and records are kept forever.
- You get an invite to his funeral.
- Nobody dies in the game except people the player murders.

## Prison and your contract
- A prison sentence does NOT void your contract. It runs out only when its years run out in game.
- Example: 3-year sentence on a 4-year contract -> you come back for the final year.
- After that year the team decides on an extension from how good you are and your coach grade:
  - good player / good grade -> they want you back (extension offer),
  - bad grade -> coach lets you go ("you keep getting in trouble and you're not performing").
- You age normally while inside.

## Prison, first version (start small, keep the foundation for later)
- One room: a cell block with cells. More rooms (yard, weight room, cafeteria, guard area) come later.
- A day clock / daily schedule like the game "Hard Time" (lockdown, meal and yard times as the day passes).
- That's all you can do in prison for now. Activities, escape and the prison league get added in later updates.

## Jolty (PED)
- Tyler is redesigning Jolty and its drug testing. Wait for his new system; don't build the old one.
- Using a PED is a league violation (suspension, reputation), not a crime. Selling/distributing illegal PEDs is a crime.

## Still to confirm before building
- Crime only in college and pro (except Gambling Gary's planned high-school visit)? Settings switch "Crime & prison" on/off (friends play too)?
- Jolty: which attributes (the game has 6: accuracy, arm, awareness, speed, carrying, truck).

## Drug dealing (as proposed, pending Tyler's OK)
- 0.55% of made-up characters are dealers, fixed at save start (adjustable).
- 1-2 unsolicited offers a season at most, 4 game weeks apart, 3 total a season (dealers + PEDs), by random roll.
- A dealer who already approached you doesn't repeat the same pitch. If you bought before, he can text you later.
- Products for now: cannabis (and Jolty once redesigned).
- Your own selling: buyers 31.5% of made-up characters. Quality check: 1-star 15% accept; 2-4 stars scaled (adjustable). Price: each buyer has a top price; 55% pay $50/g for 5-star.
- Snitches: 7.5%, hidden, fixed. Selling to one can get you reported.
- Legal states: possession of a personal amount is legal there; unlicensed selling is illegal everywhere; selling earns less where legal shops exist.

## Full original spec
The complete crime/drugs/gambling/weapons/prison spec Tyler wrote on 2026-11-29 is the source of truth for every number above.

## What was built (V 0.0.2.0000)
- All odds live in one table, `CRZ`, at the top of m258.js. Traits are computed from the save's seed plus the player's name, so they stay fixed for the whole save without being stored in it. Generated players only (`isGen`); real players, you and your family never get them.
- Dealers (0.55%) and PED dealers/Jolty users (1%): at most 3 approaches a season, at least 4 weeks apart.
- Jolty: +3 Accuracy/Throw power/Awareness/Speed/Carrying applied only in games; overall rating unchanged. Effect lasts 2 weeks after the last dose; detectable for 6 (longer after long use). Shown on the hub and in the phone's Record app. Stopping takes time to clear.
- Drug test: 21.5% of seasons, a random week, "DRUG TEST TODAY" card, testing room with an official. Play and Sim are blocked until you take it. Cumulative odds of a catch over consecutive dirty tests: 21.5/43.75/57.8%. You can ask up to 3 random league players for a sample (~17.5% say yes); the substitute's sample decides. A positive test is a league suspension (4 games pro), not a crime.
- Phone apps: Green Leaf (personal 5g / wholesale 84g, cart, checkout, delivered home), Stash (inventory, books: cost, revenue, profit; sell at $10-$50/g, Jolty resale), Pawn shop (4 weapons), Record, Gridiron Bets (when installed), Gary texts (block/unblock).
- State law: the team's stadium state (pro), the school's state (college), or the home state (HS). Possession is risky only where cannabis is illegal; unlicensed selling is a crime everywhere; snitches (7.5%) can report sales.
- Gary: HS game 4 or 5, college junior game 3, pro season 4 game 2 or 3, 10 seasons later, ages 45 and 48-50; never in the playoffs. Point shaving has a hidden 15-40% detection chance (+5 points each time). Each bet on your own game has its own arrest roll: 0.1% on the first, +0.1 point per bet, capped at 6.7%.
- Tax fraud in Pro Bowl week (5% audit, 40% found). Locker-room fights (20% reported). Weapons: knife 65% success; detection modifiers as in the spec. Victims are made-up players only. Their roster spot is refilled and their stats are kept; you get a funeral invite.
- Sentencing within the spec ranges. A first minor offense is usually a fine or probation; repeat offenses get longer sentences; under 18 means juvenile detention at half length. Prison drops sponsors for sentences of a year or more. The contract is never voided.
- Prison: Cell, Yard, Weight room, Cafeteria, Guard area on a Hard Time-style day clock. Talk to inmates and guards, work for commissary money, rest, lift, and run QB drills (lifting and drills slowly add points; skipping drills lets skills slip). The team plays on without you each week. Release can come mid-season. Escape: 20% to get the gate open, then a guard-and-camera stealth run; recapture adds 3/7/15/40/55 years. If you press Play while escaped, you're caught (with the officer's line).
- After retirement: "Live another year", up to "Thanks for Playing." at 100. Settings has an on/off switch.
- Coach rule: a convicted player (within the last 4 years) whose contract runs out with a coach grade under 70 is not re-signed.
