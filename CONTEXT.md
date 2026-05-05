# Space Invaders

Een speelbaar Space Invaders spel gebouwd met p5.js, gehost via GitHub Pages. Puur statisch, geen build-stap, geometrische graphics zonder externe assets.

## Language

**Sketch**:
Het p5.js hoofdbestand (`sketch.js`) dat de game loop beheert (setup/draw).
_Avoid_: main, app, game loop file

**GameState**:
De huidige fase van het spel: `START`, `PLAYING`, of `GAME_OVER`.
_Avoid_: screen, mode, phase

**Player**:
De door de gebruiker bestuurde entiteit onderin het scherm die beweegt en schiet.
_Avoid_: ship, spaceship, hero

**Enemy**:
Één vijandelijk object in het grid. Beweegt collectief en schiet terug.
_Avoid_: invader, alien, monster

**Grid**:
De collectieve formatie van alle Enemies die als één geheel beweegt.
_Avoid_: swarm, formation, enemies (als collectief)

**Bullet**:
Een projectiel afgevuurd door de Player of een Enemy.
_Avoid_: shot, laser, projectile

**Score**:
Het huidige aantal punten van de actieve sessie.
_Avoid_: points, tally

**HighScore**:
De hoogste ooit behaalde Score, opgeslagen in localStorage.
_Avoid_: best score, top score, record

**Life**:
Één van de drie pogingen die de Player heeft. Verloren bij een treffer.
_Avoid_: health, heart, chance

## Relationships

- De **Sketch** beheert de actieve **GameState**
- De **Grid** bestaat uit meerdere **Enemies**
- Zowel de **Player** als een **Enemy** kan een **Bullet** afvuren
- De **HighScore** wordt bij elke **GAME_OVER** vergeleken met de huidige **Score** en indien hoger opgeslagen in localStorage

**Theme**:
De visuele Vitas-huisstijl toegepast op het spel: donkerblauw achtergrond, oranje Player, witte enemies, titel "VITAS INVADERS".
_Avoid_: skin, reskin, kleurschema

## Example dialogue

> **Dev:** "Wanneer een Enemy de Player raakt, wat gebeurt er dan?"
> **Domain expert:** "De Player verliest een Life. Bij 0 Lives gaat de GameState naar GAME_OVER."

> **Dev:** "Sla ik de Score op per Enemy kill?"
> **Domain expert:** "Ja — elke Enemy kill verhoogt de Score. De HighScore wordt alleen opgeslagen bij GAME_OVER."
