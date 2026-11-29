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

## Cannabis v2, gear, delivery, smoking & the Crime menu (Tyler 2026-11-29, still V 0.0.2.0000; module p40b/m259.js, test real/crime2.js)
- One inventory by strain (grams). Buy in **Grams (5g)** or **Bulk (3 oz = 84g)**. Old personal/wholesale stock was merged into it.
- Strains: Practice Squad (THC 9%), Backup Mids (14%), Blitz Haze (19%), Hail Mary Kush (24%), Ultra Bowl OG (29%).
- Selling: you set your own price per gram for each strain (−5/−1/+1/+5). Each buyer has a personal top price inside the spec's bands (7.5% think $20 is too much, about a third think $40 is, 55% pay $50+ for 5-star; lower strains scale down). Only a snitch can get you caught selling (no random cops).
- Gear tab: Basic $65 / Standard $350 / Premium $500 / Luxury $1,500 / Ultimate Luxury $15,000 bongs (looks only, same high), Silicone Pipe $30, Joints $10 (0.5g each), Rillos $5 (1g each). Bongs and pipes are kept; joints and rillos are used up.
- Delivery: checkout → processing → out for delivery → notification (40-70 seconds real time, or right away when a week passes) → a package at the front door of your 3D house (or a Collect button on the Home screen) → everything goes onto a table in your house.
- Smoking at the table (3D house: gear in hand, the character faces the camera, puffs of smoke; elsewhere a short 2D scene). It uses the right grams and gear.
- The high (real time): builds ~20s, holds 45s + 9s per star, fades over 60s. Stronger with higher THC; smoking again stacks. Visual: richer colours, contrast, soft blur/haze with focus pulses, warm glow, purple-ish vignette, slow sway; walking is slower and drifts. No green tint. Ratings and stats are never touched. Audio is not changed (the game has no master sound mix to soften).
- 🚨 Crime: a button in the career menu and on made-up teammates in the locker room. Pick anyone made up (search the whole league) → Chat (hints about who smokes or knows a guy), Sell to him, Steal (shows the cash and item he's carrying; ~60% he doesn't notice; if he does, 50% he calls police; ~10% a camera catches you later; theft or grand theft over $5,000), Murder (choose a place: the locker room = certain arrest; garage, alley or his house use the weapon's normal odds). The pawn shop shows each weapon's odds (knife, dagger and pipe kill 65% of the time, the revolver 72%).
- Controller: on these screens it moves row by row and keeps its place when the screen redraws (Add to cart no longer throws you to the top; Checkout and every chip are reachable).
- Packs (Tyler): joints $5 per pack of 5, rillos $10 per pack of 5.
- Crime & prison On/Off: Settings switch, and a choice on the create-a-character screen (default On). Off hides the Crime tab, the crime phone apps and every crime event.
- **High system (spec 11):** every smoke rolls a potency inside its star band (1★ 10-30, 2★ 31-50, 3★ 51-70, 4★ 71-84, 5★ 85-100). HIGH LEVEL (small pill under the top-left button) climbs by potency × 0.6, rising over a few seconds, max 100%. Duration from the first smoke of a high, in real play time (paused while the game is closed or hidden): 1 smoke 30 min, 2 smokes 45 min, 3+ 60 min. Fades over the last 20% (at least 3 minutes) of that time, then back to 0%. A week that passes without you playing it live, an offseason, prison time or a retired year clears it at once. The level drives the visuals, walking and sound (a muffling filter on everything the game plays). Ratings and stats are never touched.
