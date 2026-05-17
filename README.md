# Fire Ranger: Ashline - Game Design Document

## 1. Full Game Concept
**Fire Ranger: Ashline** is an intense, fast-paced 2D action-survival rescue game designed for mobile and PC. Featuring a stylized pixel art or hand-drawn aesthetic, the game emphasizes thrilling rescue operations against a dynamic, ever-spreading enemy: *Fire*.

The player takes on the role of an elite Fire Ranger, tasked with fighting wildfires, rescuing civilians, and preventing the spread of devastation across diverse environments like forests, villages, bridges, caves, and mountains. Fire isn't just a static obstacle; it behaves dynamically, spreading based on wind direction, dry terrain, explosions, and structural collapses. 

The core loop involves navigating treacherous levels, managing resources (water, tools, stamina), clearing paths, and rescuing survivors under strict time limits. The game balances the raw action of traversal and hazard management with the emotional weight of rescue, wrapped in a cinematic atmosphere of intense orange, red, black, and ash-gray visuals.

## 2. Main Character Description
**Name:** Elias "Ash" Thorne (or player-chosen name)
**Role:** Elite Wildland Fire Ranger
**Appearance:** Ash wears a customized, high-tech, yet rugged fire-retardant suit. It's stained with soot and ash, showing the wear and tear of countless missions. He wears a heavy-duty helmet with a glowing visor (doubling as a smoke mask/HUD) and carries a multipurpose water tank on his back, connected to a specialized nozzle.
**Personality:** Stoic, determined, and deeply empathetic. He is haunted by a past failure where he couldn't save his own squad, driving his relentless need to protect every life he encounters.
**Abilities:** Extremely agile, capable of sprinting, sliding under debris, wall-jumping off sturdy surfaces, and vaulting over obstacles. He is an expert in rapid fire-suppression and emergency triage.

## 3. Enemy and Hazard Types
Fire is the primary antagonist, presenting in various forms and hazards:
*   **The Creeping Ash (Low-tier):** Slow-moving ground fires that consume dry brush and block paths. Easily extinguished but quickly re-ignite if fuel remains.
*   **Crown Fires (Mid-tier):** Fires that leap from tree canopy to canopy, dropping burning branches and creating unpredictable hazards from above.
*   **Flashovers (High-tier):** Sudden, explosive ignitions in enclosed spaces (cabins, caves) when oxygen is suddenly introduced. Requires predictive timing to avoid.
*   **Firenadoes (Boss/Environmental Hazard):** Massive, swirling columns of fire created by extreme heat and wind. Cannot be extinguished, only outrun or bypassed.
*   **Saboteurs (Living Enemies):** Masked figures occasionally seen fleeing scenes, dropping incendiary devices or setting traps. They don't fight directly but create new fire zones.

**Environmental Hazards:**
*   **Toxic Smoke:** Reduces visibility and drains health if the smoke mask is damaged or unequipped.
*   **Falling Debris:** Burning trees, collapsing roofs, and crumbling rock.
*   **Weakened Structures:** Floors and bridges that break under the player's weight.
*   **Wind Gusts:** Accelerates fire spread and pushes the player backward.

## 4. Mission Structure
Each mission follows a structured flow designed to build tension:
1.  **Deployment (Intro):** A quick cinematic or radio brief outlining the crisis, the environment, and the number of known survivors.
2.  **The Approach (Action/Traversal):** The player navigates toward the hot zone, clearing minor fires and establishing a safe path.
3.  **The Crisis (Rescue & Suppression):** The core gameplay phase. The player must locate and rescue civilians/animals while fighting back the spreading flames to create an escape route. Secondary objectives (like cutting firebreaks) are presented here.
4.  **The Climax (Escape):** A sudden escalation (a structural collapse, a shift in wind, an explosion) forces a rapid, high-stakes escape with the survivors.
5.  **Debrief (Results):** Scoring based on lives saved, time taken, and structural damage prevented.

## 5. Upgrade System
Players earn "Hero Points" and "Salvage" to upgrade gear at the Ranger Base between missions:
*   **Water Hose:** Upgrades capacity, pressure (range), and spread (wide mist vs. concentrated stream).
*   **Fire Axe:** Upgrades swing speed and damage against barricades/trees. Can unlock a charged attack to instantly fell large trees for firebreaks.
*   **Smoke Mask:** Upgrades filter duration, visibility enhancement (thermal imaging to see through thick smoke), and durability.
*   **Mobility Gear:** Unlocks the Rope Launcher for grappling, better boots for faster sprinting and reduced slide friction, and heat-resistant plating to withstand brief contact with fire.
*   **Consumables/Gadgets:**
    *   *Extinguisher Grenades:* Instant, wide-area fire suppression.
    *   *Foam Bombs:* Coats an area in fire-retardant foam, preventing spread for a set duration.
    *   *Rescue Drone:* A deployable drone that scouts ahead to locate survivors or drop small water payloads.

## 6. 10 Level Ideas
1.  **The Spark (Tutorial):** A small, localized fire in a dry creek bed. Introduces basic movement, hose mechanics, and the first animal rescue.
2.  **Burning Forest Trail:** A frantic run through a dense pine forest. Focuses on verticality (climbing trees) and avoiding Crown Fires.
3.  **Lumber Camp Evacuation:** A logging camp engulfed in flames. Introduces the Fire Axe to break through locked doors and clear fallen logs to save trapped workers.
4.  **The Ashen Village:** A nighttime mission in a rural settlement. Focuses on house-to-house rescues, managing Flashovers, and saving civilians trapped on roofs.
5.  **Bridge Fire Escape:** A linear, fast-paced level on a massive, burning wooden/steel suspension bridge. The fire is chasing the player from behind, forcing constant forward momentum.
6.  **Caverns of Smoke:** An underground mission where a surface fire has ignited a coal seam. Visibility is near zero; relies heavily on the Smoke Mask and thermal imaging.
7.  **The Refinery Incident:** An industrial zone where chemical fires require specialized Foam Bombs. Introduces the Saboteur enemy type setting secondary explosions.
8.  **Storm-Night Wildfire:** Heavy rain battles the fire, but lightning strikes create new, unpredictable flashpoints. Wind mechanics are at their strongest here.
9.  **Mountain Peak Rescue:** A vertical climb to save hikers trapped by a fire moving up the mountainside. Focuses on platforming, the Rope Launcher, and dodging falling burning boulders.
10. **The Inferno (Final Boss Event):** A massive firestorm consuming an entire valley. The player must navigate a gauntlet of Firenadoes, confront the lead Saboteur, and trigger a massive controlled explosion to starve the firestorm of oxygen.

## 7. A Short Intro Story
The sky hasn't been blue in weeks. A suffocating blanket of ash chokes the region of Oakhaven. They called it the "Summer of Embers"—a season of unprecedented wildfires. But Elias "Ash" Thorne knew better. Fire had a rhythm, a natural logic. These fires were chaotic, deliberate. They were attacking critical infrastructure.

As the alarm klaxon blares through Ranger Station 9, Ash straps on his heavy tank. The radio crackles with panicked voices from the Whispering Pines logging camp. 
"They're trapped! The only road out is gone!"
Ash kicks open the bay doors, the heat hitting him like a physical blow. The forest is screaming. He checks his hose pressure, grips his axe, and steps into the inferno. He doesn't just fight the fire to save the forest; he fights to find the truth hidden in the ashes.

## 8. UI Concept
The UI is designed to be minimal to keep immersion high, focusing on immediate survival information.
*   **Top Left (Vitals):**
    *   **Health Bar:** A segmented shield icon representing heat resistance. If it breaks, the player starts taking permanent damage.
    *   **Air Quality Meter:** A lung icon that slowly drains in thick smoke. Refills in clear areas.
*   **Top Right (Mission Status):**
    *   **Timer:** Displayed aggressively in red during escape sequences.
    *   **Rescue Counter:** Icons of people/animals. Grayed out initially, lighting up gold when saved, turning red if lost.
*   **Bottom Left (Equipment):**
    *   **Water Tank Level:** A large, prominent gauge showing remaining water.
    *   **Active Tool:** An icon showing the currently equipped tool (Axe, Rope Launcher), with button prompts for swapping.
*   **Bottom Right (Consumables):**
    *   Small icons for Extinguisher Grenades or Foam Bombs, with quantity numbers.
*   **On-Screen Indicators:**
    *   Subtle directional arrows pointing towards off-screen survivors (only appears when close).
    *   Heat distortion effects at the edges of the screen when taking damage.
