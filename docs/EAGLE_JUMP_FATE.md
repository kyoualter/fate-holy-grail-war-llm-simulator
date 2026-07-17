# Eagle Jump Fate

**Working format:** narrative RPG / visual novel for Microsoft Windows  
**Setting:** a fictional, walkable French river town in 2026  
**Core promise:** seven playable women, seven Master routes, one all-yuri Holy Grail War that no single perspective can fully explain.

## Project thesis

The existing Holy Grail War simulator becomes the foundation for a authored, route-based game. The war is not organized around one privileged protagonist. Every Master is playable, and each route reveals a different emotional, tactical, and metaphysical account of the same shared chronology.

The founding Fate framework already supplies much of the metaphysics: Masters, Servants, Command Seals, concealment, heroic spirits, sacrifice, inherited magic, the Church, and the wish-granting system. The game can therefore spend its energy on character relations, town geography, route contradiction, and the specific ontology of this war.

## The town

Use a fictional French town so the map can be compressed for dramatic clarity without being chained to exact real-world geography.

Required landmarks:

- a large bridge over the river, serving as threshold, landmark, and recurring duel site
- an old church, serving as sanctuary, arbitration site, archive, and possible trap
- a dense forest at the town edge, where civic order thins and older magic persists
- a compact town center with cafés, apartments, shops, civic buildings, and narrow streets
- a riverbank or canal path for intimate scenes, surveillance, and ambushes
- a train station that represents escape while rarely permitting it
- a school, studio, or temporary Eagle Jump workspace that anchors ordinary daytime life

Walking is part of the Grail War. The player should learn routes, shortcuts, sightlines, and distances through repeated traversal. The same physical map becomes a different lived map for each protagonist.

## Narrative structure

### Common prologue

The prologue establishes:

1. the town as a closed ritual field
2. the seven Masters as incomplete silhouettes
3. the first summoning cycle
4. a public rupture that makes ordinary life impossible
5. the Church gathering or equivalent formal declaration of the war
6. the viewpoint fracture into seven routes

Aoba is the preferred calibration viewpoint for the prologue because she naturally introduces the game through design, curiosity, and observation rather than inherited magical authority.

### Seven routes

Each route covers the same war from a different Master’s perspective. Shared events recur with altered context, tone, and moral meaning.

A bridge battle may be exhilarating in one route, terrifying in another, and later revealed to have been staged by a third participant. Route contradiction is not an error. It is the game’s central epistemic form.

Each route should contain:

- a distinct relation to the town map
- a primary yuri bond or romantic axis
- a secondary rivalry, dependency, or temptation
- a different interpretation of the Grail
- at least one event that radically recontextualizes another route
- a route-specific ending and one unresolved residue

## Initial Master roster

The exact seven pairings remain editable, but the current foundation is:

| Master | Servant / role | Route identity |
|---|---|---|
| Aoba Suzukaze | Archer / EMIYA | the calibration route; design, imitation, self-authorship |
| Hajime Shinoda | Lancer / Cú Chulainn | velocity, appetite, courage, physical traversal |
| Hifumi Takimoto | Saber, exact identity TBD | silence, concealment, inward resolve |
| Rin Tōyama | priestly or Kirei-adjacent role | institutions, judgment, administration, controlled cruelty |
| Yagami Kō | Gilgamesh-aligned role | prestige, spectacle, the genuine article |
| Master VI | Rider pairing TBD | mobility, escape, commerce, or border-crossing |
| Master VII | Assassin pairing TBD, Sasaki Kojirō preferred candidate | thresholds, repetition, impossible technique |

The cast should remain all women. Romantic and affective relations between women are not optional garnish. They are the connective tissue through which alliances, betrayals, command, sacrifice, and self-recognition become playable.

## Route topology

The town is shared, but perception changes by protagonist:

- **Aoba:** storefronts, visual motifs, studio spaces, costume details, informal shortcuts
- **Hajime:** distance, terrain, sprint routes, vertical access, places where bodies can move freely
- **Hifumi:** quiet paths, concealment, sightlines, safe interiors, animal traces
- **Rin:** schedules, institutions, surveillance, authority, who is permitted to stand where
- **Yagami:** symbolic prestige, theatrical vantage points, places where victory can be witnessed
- **Master VI:** transit, borders, deliveries, arrivals, exits
- **Master VII:** repetition, gates, chokepoints, ritual geometry, locations that feel temporally displaced

## Core gameplay loop

1. Choose a destination on the town map.
2. Spend a time block walking there.
3. Encounter authored scenes, rumors, traces, or combat pressure.
4. Adjust bonds, suspicion, injuries, magical resources, and route knowledge.
5. Decide whether to reveal, conceal, pursue, retreat, negotiate, or invoke a Command Seal.
6. Reach the nightly convergence event with a route-specific understanding of what is happening.

The game should not become an open-ended chatbot. LLM generation may support development tools, optional simulation, or non-canonical variation, but the main routes should be authored and testable.

## Technical direction

Current repository stack: React, Vite, TypeScript.

Refactor toward a data-driven VN architecture:

- `GameState` becomes persistent route state rather than a simple simulator phase
- authored scenes are represented as nodes with conditions, effects, choices, and next-node references
- character and route manifests live in typed data files
- the town map is a graph of locations and walking connections
- shared chronology events have route-specific scene variants
- save files store route, scene node, flags, bonds, resources, and discovered knowledge
- combat begins as authored decision scenes rather than a full action system

## First playable slice

Build one polished vertical slice rather than seven skeletal routes.

### Slice contents

- title screen and project identity
- common-prologue opening in Aoba’s viewpoint
- daytime Eagle Jump scene in the French town
- Aoba designing her own in-game avatar
- evening walk from the studio to the bridge
- first supernatural disturbance
- one meaningful choice with visible state consequences
- arrival at the old church
- route-selection screen showing all seven Masters, with only Aoba initially playable
- local save/load

### Definition of done

The slice succeeds when the player can launch the Windows build, enter the town, walk through one complete authored sequence, make a choice, save, reload, and finish at the seven-route prism screen.

## Immediate implementation tasks

1. Define typed `MasterId`, `RouteId`, `LocationId`, `SceneNode`, `Choice`, and `RouteState` models.
2. Create the seven-Master route manifest with confirmed entries and explicit TBD fields.
3. Replace the simulator-only start flow with a title screen and prologue state machine.
4. Create a simple node-based town map: studio, town square, bridge, river path, church, forest edge, station.
5. Write the Aoba prologue scene outline as structured data.
6. Add save/load using versioned local storage.
7. Preserve the existing simulator as a separate experimental mode instead of deleting it.

## Open design questions

- What is the town’s name and regional visual identity?
- Are all seven Masters Eagle Jump characters, or does the roster include original women?
- Is Rin Tōyama formally a Master, the Church overseer, or both through an irregular contract?
- Is Yagami Kō herself a Master, a Gilgamesh analogue, or paired with Gilgamesh?
- Which seven central yuri pairings define the route matrix?
- Does completing routes unlock an eighth convergence route, or should the seven perspectives remain permanently irreducible?
- How much tactical combat should be represented directly versus through authored choices?

This document is the project anchor. New code should serve the walkable town, seven-route structure, and all-yuri relational core rather than drifting back toward a generic battle simulator.
