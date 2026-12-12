# Football Man — city street spec (Tyler, 2026-12-12, verbatim)

Earlier the same day: "I want to add a street to the game, like maybe from your house you could walk outside towards the front edge or something, and it says go to the street And it leads to basically the city with a bunch of stores and stuff, but we really only need one street" … "I'll send you the prompt. It's going to be another big update probably."

---

FOOTBALL MAN — COMPLETE CITY STREET IMPLEMENTATION

Build the first fully explorable city street in Football Man. This is an expansion of the existing game, not a replacement or redesign of existing systems.

The goal is to create a functional, explorable 3D city where the player can walk around, enter and interact with businesses, purchase items, use services, drive vehicles, interact with pedestrians, and access football facilities.

IMPORTANT: Do not just create buildings that look like stores. Every business must have its own functioning interactions, inventory, services, and connections to the existing game systems.

1. CITY LAYOUT — FOLLOW THIS EXACT ORDER

Create one continuous, slightly curved city street. The player should see both sides of the street from a third-person camera positioned behind the character.

There must be one continuous two-way road with sidewalks and storefronts on both sides.

LEFT SIDE — FRONT TO BACK

1. Smoke Shop
2. Goaty’s Plus
3. Nyk
4. Jorton
5. Home Store

Do not rearrange these businesses or add duplicates.

RIGHT SIDE — FRONT TO BACK

1. Weapon Store
2. Tattoo Shop
3. Pet Store
4. Nightclub
5. Car Dealership
6. Auto Repair Shop
7. Gas Station

The Gas Station must be the furthest business toward the back of the street.

These placements are mandatory. Do not duplicate a business, combine two businesses into one building, omit a business, or randomly change the order.

2. STORE INTERACTIONS AND INVENTORY

Every storefront must have a visible entrance and an interaction point. When the player approaches the entrance, display an interaction prompt. Pressing the interact button should open that specific business.

Each store must have its own inventory and functionality. Items must never appear in the wrong store.

Smoke Shop

* Sell the existing smoke-shop products and inventory.
* Connect purchases to the player’s existing inventory and money system.
* Keep the store separate from Goaty’s Plus.

Goaty’s Plus

This is the primary clothing store.

* Sell Goaty’s clothing and other approved in-game clothing brands.
* Include shirts, pants, and other wearable clothing.
* Include the existing exotic color and style options.
* Allow the player to preview clothing before purchasing.
* Purchasing an item adds it to the player’s wardrobe.
* Allow the player to equip and change purchased clothing.
* Initial inventory should include five cleats, five game-day shoes, five shirts, and five pants for each clothing brand.

Nyk

This is a fictional athletic footwear brand.

* Sell Nyk footwear, including the first-generation shoe designs.
* Include the approved Nyk Lowcut 1-style designs.
* Allow the player to preview, purchase, and equip shoes.
* Do not introduce second-generation designs yet.
* Do not use real Nike logos or branding. Use the fictional Nyk brand and its own assets.

Jorton

This is a separate fictional athletic footwear brand.

* Sell Jorton footwear, including first-generation designs.
* Allow the player to preview, purchase, and equip shoes.
* Do not introduce second-generation designs yet.
* Do not use real Jordan logos or branding. Use the fictional Jorton brand and its own assets.

Nyk and Jorton must remain separate stores with their own inventories.

Home Store

* Sell furniture, decorations, and home accessories.
* Connect purchases to the existing house and furniture-placement system.
* Purchased furniture must be available at the player’s home.
* Allow the player to place, move, and arrange furniture using the existing house functionality.
* Do not create a separate house inventory system that conflicts with the existing one.

Weapon Store

* Sell the existing approved weapons and equipment.
* Connect purchases to the player’s existing inventory, equipment, and money systems.
* Allow the player to equip and manage purchased equipment.
* Do not put weapons in the smoke shop or other stores.

Tattoo Shop

* Allow the player to browse tattoo designs.
* Preview tattoos on the player’s character before purchasing.
* Allow tattoos to be placed on appropriate body locations.
* Purchased tattoos must remain on the character.
* Connect tattoo purchases to the existing money system.

Pet Store

Include the following dog breeds:

* Cairn Terrier
* Dachshund
* Labrador Retriever
* Dalmatian
* Corgi

Also include any other dog breeds already supported by the game.

* Display available dogs inside the store.
* Allow the player to interact with and preview dogs.
* Allow the player to purchase a dog.
* Purchased dogs must become owned pets associated with the player’s house.
* Make sure the player can access and interact with owned pets through the existing house system.
* Keep prices reasonable, with a slight premium for owning a pet.

Do not put pets in the weapon store or any other business.

Nightclub

* Create an enterable nightclub with an interior.
* Include a dance floor, music, lighting, and NPCs.
* Allow the player to socialize with NPCs.
* Allow the player to dance and participate in nightclub activities.
* Connect social interactions to the existing relationship and character systems where applicable.
* There must be exactly one nightclub on this street.

Car Dealership

* Display vehicles that the player can browse.
* Include different vehicle types and price ranges.
* Allow the player to inspect vehicles before purchasing.
* Purchasing a vehicle must add it to the player’s owned vehicles.
* Connect the dealership to the existing vehicle ownership and money systems.
* Purchased vehicles must be usable in the city and retain their ownership.

Auto Repair Shop

* Allow the player to bring owned vehicles here.
* Provide vehicle repair functionality.
* Allow vehicle customization where supported by the existing vehicle system.
* Connect repair costs to the player’s money.
* Changes must persist after leaving the shop.
* Do not sell vehicles here. Vehicle purchases belong at the Car Dealership.

Gas Station

* Place this business at the very end of the right side of the street.
* Allow the player to refuel owned vehicles.
* Connect fuel consumption and refueling to the existing vehicle system.
* Include a convenience-store interior if supported.
* Make sure refueling actually changes the vehicle’s fuel level.
* Do not make this a decorative-only building.

3. FOOTBALL FACILITIES — LEFT SIDE

Place the football facilities on the LEFT side of the overall city environment.

Include three distinct elements:

1. A massive professional football stadium.
2. A separate team training facility/team headquarters.
3. An outdoor football practice field near the training facility.

The stadium should be a major landmark and visibly larger and more impressive than the surrounding buildings.

The training facility must be a separate building. It should include:

* Weight room.
* Workout equipment.
* Training areas.
* Football-related training activities.

The outdoor practice field must be visibly separate from the stadium and training facility.

Stadium Interaction

When the player approaches the stadium entrance and presses the interact button, display a menu titled:

TEAM FACILITIES

Include exactly these two primary options:

* Play Next Game
* Training Facility

Functionality:

* Play Next Game must enter the game’s existing next-game flow.
* Training Facility must take the player directly to the separate training facility.
* Do not make the player walk all the way across the city to access training.
* Do not replace or break the existing game schedule, game selection, or training systems.

The locker room belongs inside the stadium. Do not create a separate locker-room building.

4. ROAD, TRAFFIC, AND PEDESTRIANS

Road

* One continuous, slightly curved two-way road.
* Double yellow center line.
* One lane traveling in each direction.
* Cars must stay in their assigned lanes.
* Vehicles on opposite sides of the yellow line must travel in opposite directions.
* Every vehicle must face the direction it is traveling.
* No cars driving against traffic.
* No cars randomly switching lanes, driving on sidewalks, or crossing through buildings.
* Add realistic intersections, crosswalks, sidewalks, and parking areas where appropriate.

The road should look like a functional street, not disconnected road segments.

Pedestrians

Populate the city with NPC pedestrians who:

* Walk naturally along sidewalks.
* Avoid walking through buildings, vehicles, or other pedestrians.
* Can be approached and interacted with.
* Can have conversations with the player.
* Can provide directions or information.
* Can develop friendships and relationships through the existing relationship system.
* Can eventually recognize the player as a famous football player.

NPCs should not just stand in place as decorations. Give them basic routines and believable movement.

5. PLAYER CONTROLS AND INTERACTIONS

Maintain the existing control scheme.

* Keep the phone assigned to the D-pad.
* Preserve existing movement and camera controls.
* Use the established interaction control for store entrances, NPCs, facilities, and other objects.
* Show clear interaction prompts when the player is close enough.
* Do not introduce conflicting controls or replace existing mappings without a reason.

Every interaction prompt must actually perform the action it advertises.

Examples:

* Entering Goaty’s Plus opens Goaty’s Plus, not another store.
* Purchasing shoes adds them to the player’s wardrobe.
* Purchasing a dog makes it an owned pet at the player’s house.
* Refueling increases the vehicle’s fuel level.
* Repairing a vehicle actually restores its condition.
* Selecting Training Facility takes the player to the correct facility.
* Selecting Play Next Game starts the existing next-game flow.

6. EXISTING HOUSE AND WORLD SYSTEMS

Preserve the existing house system.

* Every existing house must have a functioning entrance and exit to the city.
* The player must be able to leave their house and enter the city naturally.
* Keep existing furniture, inventory, and home functionality.
* Home Store purchases must connect to the existing furniture system.
* Purchased pets must connect to the existing house system.
* Vehicles must be able to travel between the player’s home and the city.

Do not create duplicate systems for features that already exist.

7. VISUAL STYLE AND CAMERA

Use the colorful, blocky, approachable 3D aesthetic established for Football Man, with inspiration from Crossy Road’s visual simplicity.

However:

* Use a third-person camera behind the player.
* Do not use an isometric or overhead camera.
* Make the player visible in the foreground.
* Give the buildings distinct storefront appearances and readable signs.
* Make the street feel like a small, living open-world environment.
* Include trees, streetlights, sidewalks, parked cars, moving traffic, pedestrians, and appropriate city details.

The visual style should be consistent across the entire street.

8. PERFORMANCE AND EXPANSION

* Optimize traffic and pedestrian systems.
* Avoid unnecessary NPCs or vehicles that cause performance problems.
* Use efficient loading and rendering for storefront interiors.
* Make the street expandable so additional neighborhoods and streets can be added later.
* Do not sacrifice existing game performance to add decorative details.

For now, build this first street properly before expanding the city.

9. IMPLEMENTATION AND TESTING REQUIREMENTS

Before considering this feature complete, inspect the existing project and identify the systems that should be reused.

Do not rebuild existing systems unnecessarily.

Implement the city in a way that connects to the actual game state, inventory, money, player appearance, house, vehicle, pet, schedule, and training systems.

Test every business individually.

Verify:

1. Every storefront appears exactly once.
2. Every storefront is in the specified front-to-back order.
3. Each store opens the correct interior or interface.
4. Each store contains only its intended inventory and services.
5. Purchases deduct the correct amount of money.
6. Purchased items persist and appear in the correct inventory.
7. Purchased clothing and shoes can be equipped.
8. Purchased pets are associated with the player’s house.
9. Vehicles purchased at the dealership are owned and drivable.
10. Auto Repair actually repairs vehicles.
11. Gas Station actually refuels vehicles.
12. NPCs can be approached and interacted with.
13. The stadium menu has the correct two options.
14. Both stadium menu options work correctly.
15. The training facility, practice field, and stadium are separate and accessible as intended.
16. The road traffic travels in the correct directions.
17. The player can enter and exit their existing house without breaking the world.

Fix bugs discovered during testing rather than simply reporting them.

FINAL PRIORITY

A fully functional city is more important than a visually impressive but non-interactive city.

Do not mark this feature complete just because the street and buildings appear on screen. The stores, inventory, purchases, player interactions, traffic, pedestrians, and football facilities must all work and connect to the existing Football Man systems.

Preserve all existing gameplay and features. This is an expansion, not a replacement.

---

## Follow-up 1 (Tyler, 2026-12-12, verbatim) — Smoke Shop products

> Same weed that’s probably already in the game I’ll make more, but you can order them online so that should be the weed you use and for the states where weed isn’t legal, just call it Delta eight. that’ll probably be fine. Same brand, just a Delta eight strand. Strength doesn’t need to change that much, though, or potency, whatever you call it

## Follow-up 2 (Tyler, 2026-12-12, verbatim) — GOATY’S PLUS CLOTHING STORE INVENTORY

FOOTBALL MAN — GOATY’S PLUS CLOTHING STORE INVENTORY

Update the Goaty’s Plus clothing store to have a larger selection of Goaty’s products, with a smaller selection of Nike and Jordan products.

Goaty’s must be the primary brand. Nike and Jordan should only have a limited selection. Do not give all three brands equal inventory.

1. GOATY’S — MAIN BRAND

Goaty’s should have the largest inventory in the store.

Include:

* 5 cleats
* 5 game-day shoes
* 5 shirts
* 5 pants

Total: 20 Goaty’s items.

Give Goaty’s a variety of designs, colors, styles, and appearances. Include some more exotic and unique color combinations so the inventory doesn’t feel generic.

2. NIKE — LIMITED SELECTION

Include only approximately 2 items per category:

* 2 cleats
* 2 game-day shoes
* 2 shirts
* 2 pants

Total: 8 Nike items.

Nike should be a secondary brand at Goaty’s Plus, not the main focus.

3. JORDAN — LIMITED SELECTION

Include only approximately 2 items per category:

* 2 cleats
* 2 game-day shoes
* 2 shirts
* 2 pants

Total: 8 Jordan items.

Jordan should also be a secondary brand with a small selection.

4. STORE TOTAL

Brand	Cleats	Game-day shoes	Shirts	Pants	Total
Goaty’s	5	5	5	5	20
Nike	2	2	2	2	8
Jordan	2	2	2	2	8
Total	9	9	9	9	36

5. STORE FUNCTIONALITY

* Organize products by brand and category.
* Allow the player to browse each brand separately.
* Show product names, prices, and previews.
* Allow the player to preview clothing and footwear on their character before purchasing.
* Deduct the correct amount of money when purchasing.
* Add purchased items to the player’s existing wardrobe.
* Allow purchased items to be equipped and changed later.
* Make sure purchases persist after leaving the store.
* Do not create a duplicate wardrobe or inventory system.

6. KEEP THE OTHER STORES SEPARATE

Goaty’s Plus is the multi-brand clothing store.

Nyk and Jorton remain separate footwear stores with their own fictional brand identities and inventories. Their initial designs should remain first-generation only. Do not add second-generation shoes yet.

Do not confuse the brands:

* Goaty’s = primary clothing brand at Goaty’s Plus.
* Nike = limited selection at Goaty’s Plus.
* Jordan = limited selection at Goaty’s Plus.
* Nyk = separate store.
* Jorton = separate store.

Do not move Nyk or Jorton products into Goaty’s Plus as replacements for their own stores.

IMPORTANT: Preserve the existing store layout, city, player systems, and inventory functionality. This is an inventory update, not a redesign of the city or a replacement of existing systems.

## Follow-up 3 (Tyler, 2026-12-12) — reference image

> Here's an image that you should probably base your stuff on

Saved as `docs/city-street-reference.png`. What it shows (use as the look to match):
- Third-person camera low behind the player, standing on the road's centre line; double yellow line, wide grey road, light sidewalks with curbs, both sides visible.
- LEFT storefronts, front to back: Smoke Shop (purple sign, green leaf), Goaty's Plus (black sign, white goat head), Nyk, Jorton, Home Store (blue sign). One continuous low brick/stone row with big lit shop windows.
- RIGHT, front to back: Weapon Store (black sign, red crosshair), Tattoo Shop, Pet Store, Nightclub (purple neon, cocktail glass), Car Dealership, Auto Repair; Gas Station (blue sign, pump icon, red canopy) closing the far end.
- Behind the left row, up on a rise: big blue STADIUM with light towers and goal posts, a TEAM FACILITIES entrance sign, a separate TRAINING FACILITY building, and a green practice field between them.
- Blocky voxel trees, black lamp posts, trash cans, planters; blocky clouds, blue sky; evening shop lighting.
- HUD: date/time box top-left ("Tue, Week 13 • 8:12 PM"), money top-right, minimap bottom-left with N arrow, stamina/energy bar, control hints bottom-right (Phone on the D-pad).
- Nyk and Jorton signs must use our own made-up logos (no swoosh / jumpman), per the spec.
