export const LEVELS = [
    {
        id: 1,
        name: "Direct Hit",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [], // No obstacles, just learn to shoot
        tutorialText: "HOLD CLICK/TAP TO AIM.\nRELEASE TO SHOOT THE REACTOR!"
    },
    {
        id: 2,
        name: "The Wall",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Blocking direct diagonal shot
            { type: 'reflective', start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, color: 'cyan' },
        ],
        tutorialText: "CYAN WALLS REFLECT LASERS.\nBANK YOUR SHOTS!"
    },
    {
        id: 3,
        name: "Dampening Field",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Simple Purple Wall Test
            { type: 'dampening', start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, color: 'muted_purple' }
        ],
        tutorialText: "PURPLE WALLS ABSORB LASERS.\nFIND A WAY AROUND!"
    },
    {
        id: 4,
        name: "The Prism",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // V shape funnel
            { type: 'reflective', start: { x: 2, y: 6 }, end: { x: 5, y: 3 }, color: 'cyan' },
            { type: 'reflective', start: { x: 8, y: 6 }, end: { x: 5, y: 3 }, color: 'cyan' },
            // Dampener below
            { type: 'dampening', start: { x: 3, y: 8 }, end: { x: 7, y: 8 }, color: 'muted_purple' }
        ]
    },
    {
        id: 5,
        name: "Zig Zag",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Zig zag path (Purple/Dampeners removed for easier version)
            { type: 'reflective', start: { x: 0, y: 7 }, end: { x: 7, y: 7 }, color: 'cyan' },
            { type: 'reflective', start: { x: 3, y: 3 }, end: { x: 10, y: 3 }, color: 'cyan' }
        ]
    },
    {
        id: 6,
        name: "The Bunker",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 2, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Huge barrier blocking center (Floating Shield)
            { type: 'dampening', start: { x: 1, y: 5 }, end: { x: 9, y: 5 }, color: 'muted_purple' }
            // Tuning: Removed side guards to allow bank shots
        ]
    },
    {
        id: 7,
        name: "Ricochet",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Field of mirrors & traps
            { type: 'reflective', start: { x: 2, y: 6 }, end: { x: 3, y: 7 }, color: 'cyan' },
            { type: 'reflective', start: { x: 7, y: 6 }, end: { x: 8, y: 7 }, color: 'cyan' },
            { type: 'reflective', start: { x: 4, y: 4 }, end: { x: 6, y: 4 }, color: 'cyan' },
            // Tuning: Traps instead of mirrors
            { type: 'dampening', start: { x: 1, y: 4 }, end: { x: 2, y: 3 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 8, y: 4 }, end: { x: 9, y: 3 }, color: 'muted_purple' }
        ]
    },
    {
        id: 8,
        name: "The Needle",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Narrow channel of death
            { type: 'dampening', start: { x: 4, y: 3 }, end: { x: 4, y: 7 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 6, y: 3 }, end: { x: 6, y: 7 }, color: 'muted_purple' },
            // Tuning: Blocker to force bank shot
            { type: 'reflective', start: { x: 3.5, y: 2.5 }, end: { x: 6.5, y: 2.5 }, color: 'cyan' }
        ]
    },
    {
        id: 9,
        name: "The Corridor",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Zig zag path (Original Hard Version)
            { type: 'reflective', start: { x: 0, y: 7 }, end: { x: 7, y: 7 }, color: 'cyan' },
            { type: 'reflective', start: { x: 3, y: 3 }, end: { x: 10, y: 3 }, color: 'cyan' },
            { type: 'dampening', start: { x: 8, y: 5 }, end: { x: 8, y: 7 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 2, y: 3 }, end: { x: 2, y: 5 }, color: 'muted_purple' }
        ]
    },
    {
        id: 10,
        name: "The Grid",
        emitter: { x: 1, y: 5, safeRadius: 0.5 },
        target: { x: 9, y: 5, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Vertical alternating
            { type: 'reflective', start: { x: 2, y: 2 }, end: { x: 2, y: 8 }, color: 'cyan' },
            { type: 'dampening', start: { x: 4, y: 2 }, end: { x: 4, y: 8 }, color: 'muted_purple' },
            { type: 'reflective', start: { x: 6, y: 2 }, end: { x: 6, y: 8 }, color: 'cyan' },
            { type: 'dampening', start: { x: 8, y: 2 }, end: { x: 8, y: 8 }, color: 'muted_purple' }
        ]
    },
    {
        id: 11,
        name: "The Trap",
        emitter: { x: 9, y: 5, safeRadius: 0.5 },
        target: { x: 5, y: 5, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Outer Box (Purple)
            { type: 'dampening', start: { x: 2, y: 2 }, end: { x: 8, y: 2 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 2, y: 8 }, end: { x: 8, y: 8 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 2, y: 2 }, end: { x: 2, y: 8 }, color: 'muted_purple' },
            // Inner Deflectors (Blue)
            { type: 'reflective', start: { x: 6, y: 4 }, end: { x: 6, y: 6 }, color: 'cyan' },
            { type: 'reflective', start: { x: 4, y: 3 }, end: { x: 3, y: 4 }, color: 'cyan' }
        ]
    },
    {
        id: 12,
        name: "The Gauntlet",
        emitter: { x: 5, y: 1, safeRadius: 0.5 },
        target: { x: 5, y: 9, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Horizontal Snake Path
            { type: 'reflective', start: { x: 0, y: 2 }, end: { x: 8, y: 2 }, color: 'cyan' },
            { type: 'dampening', start: { x: 2, y: 4 }, end: { x: 10, y: 4 }, color: 'muted_purple' },
            { type: 'reflective', start: { x: 0, y: 6 }, end: { x: 8, y: 6 }, color: 'cyan' },
            { type: 'dampening', start: { x: 2, y: 8 }, end: { x: 10, y: 8 }, color: 'muted_purple' }
        ]
    },
    {
        id: 13,
        name: "Pinball",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Scatter of reflective bumpers
            { type: 'reflective', start: { x: 2, y: 4 }, end: { x: 3, y: 3 }, color: 'cyan' },
            { type: 'reflective', start: { x: 8, y: 4 }, end: { x: 7, y: 3 }, color: 'cyan' },
            { type: 'reflective', start: { x: 3, y: 6 }, end: { x: 4, y: 7 }, color: 'cyan' },
            { type: 'reflective', start: { x: 7, y: 6 }, end: { x: 6, y: 7 }, color: 'cyan' },

            // User Request: Center Inverted V (v)
            { type: 'reflective', start: { x: 4, y: 4 }, end: { x: 5, y: 5 }, color: 'cyan' },
            { type: 'reflective', start: { x: 5, y: 5 }, end: { x: 6, y: 4 }, color: 'cyan' },

            { type: 'reflective', start: { x: 1, y: 2 }, end: { x: 2, y: 2 }, color: 'cyan' },
            { type: 'reflective', start: { x: 8, y: 2 }, end: { x: 9, y: 2 }, color: 'cyan' },

            // User Request: Two block ^ in front of target
            { type: 'reflective', start: { x: 4, y: 3 }, end: { x: 5, y: 2 }, color: 'cyan' },
            { type: 'reflective', start: { x: 5, y: 2 }, end: { x: 6, y: 3 }, color: 'cyan' },

            // User Request: Purple Back Wall
            { type: 'dampening', start: { x: 0, y: 0.1 }, end: { x: 10, y: 0.1 }, color: 'muted_purple' }
        ]
    },
    {
        id: 14,
        name: "Boomerang",
        emitter: { x: 5, y: 2, safeRadius: 0.5 },
        target: { x: 5, y: 8, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Center Blocker (Dampening) - Snapped to Grid (y=5)
            { type: 'dampening', start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, color: 'muted_purple' },

            // Left Chevron (Blue <) - Bouncer
            { type: 'reflective', start: { x: 0, y: 4 }, end: { x: 1, y: 5 }, color: 'cyan' },
            { type: 'reflective', start: { x: 1, y: 5 }, end: { x: 0, y: 6 }, color: 'cyan' },

            // Right Chevron (Blue >) - Bouncer
            { type: 'reflective', start: { x: 10, y: 4 }, end: { x: 9, y: 5 }, color: 'cyan' },
            { type: 'reflective', start: { x: 9, y: 5 }, end: { x: 10, y: 6 }, color: 'cyan' }
        ]
    },
    {
        id: 15,
        name: "Zig Zag Extreme",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Dampening floors requiring boundary bounces
            { type: 'dampening', start: { x: 0, y: 7 }, end: { x: 7, y: 7 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 3, y: 5 }, end: { x: 10, y: 5 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 0, y: 3 }, end: { x: 7, y: 3 }, color: 'muted_purple' }
        ]
    },
    {
        id: 16,
        name: "The Hourglass",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Top Funnel (Reflective)
            { type: 'reflective', start: { x: 1, y: 1 }, end: { x: 4, y: 4 }, color: 'cyan' },
            { type: 'reflective', start: { x: 9, y: 1 }, end: { x: 6, y: 4 }, color: 'cyan' },
            // Bottom Funnel (Reflective)
            { type: 'reflective', start: { x: 1, y: 9 }, end: { x: 4, y: 6 }, color: 'cyan' },
            { type: 'reflective', start: { x: 9, y: 9 }, end: { x: 6, y: 6 }, color: 'cyan' },
            // The Neck (Dampening - Don't touch shape!)
            { type: 'dampening', start: { x: 4, y: 4 }, end: { x: 4, y: 6 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 6, y: 4 }, end: { x: 6, y: 6 }, color: 'muted_purple' },

            // Protector Chevron (^)
            { type: 'reflective', start: { x: 4, y: 3 }, end: { x: 5, y: 2 }, color: 'cyan' },
            { type: 'reflective', start: { x: 5, y: 2 }, end: { x: 6, y: 3 }, color: 'cyan' }
        ]
    },
    {
        id: 17,
        name: "The Eye",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 3.5, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Backstop (Purple) - "Just on the back"
            { type: 'dampening', start: { x: 2, y: 1 }, end: { x: 8, y: 1 }, color: 'muted_purple' },

            // Inner Box (Blue/Reflective)
            { type: 'reflective', start: { x: 3, y: 2 }, end: { x: 7, y: 2 }, color: 'cyan' }, // Top
            { type: 'reflective', start: { x: 3, y: 2 }, end: { x: 3, y: 5 }, color: 'cyan' }, // Left
            { type: 'reflective', start: { x: 7, y: 2 }, end: { x: 7, y: 5 }, color: 'cyan' }, // Right
            // Inner Bottom with NARROWER gap (4.5-5.5) -> Widened to 4.2-5.8 for touch
            { type: 'reflective', start: { x: 3, y: 5 }, end: { x: 4.2, y: 5 }, color: 'cyan' },
            { type: 'reflective', start: { x: 5.8, y: 5 }, end: { x: 7, y: 5 }, color: 'cyan' },

            // Two-Block Blue Barrier In Front
            { type: 'reflective', start: { x: 4, y: 7 }, end: { x: 6, y: 7 }, color: 'cyan' }
        ]
    },
    {
        id: 18,
        name: "The Backdoor",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 3, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Box open only at the top (Back)
            // Front (Dampening)
            { type: 'dampening', start: { x: 3, y: 6 }, end: { x: 7, y: 6 }, color: 'muted_purple' },
            // Sides (Dampening)
            { type: 'dampening', start: { x: 3, y: 6 }, end: { x: 3, y: 2 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 7, y: 6 }, end: { x: 7, y: 2 }, color: 'muted_purple' }
            // Top is OPEN to allow bouncing off y=0 wall
        ]
    },
    {
        id: 19,
        name: "Entry Denied",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 4, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // The Box (Reflective)
            { type: 'reflective', start: { x: 3, y: 2 }, end: { x: 7, y: 2 }, color: 'cyan' }, // Top
            { type: 'reflective', start: { x: 3, y: 2 }, end: { x: 3, y: 6 }, color: 'cyan' }, // Left
            { type: 'reflective', start: { x: 7, y: 2 }, end: { x: 7, y: 6 }, color: 'cyan' }, // Right
            // Bottom with Gap
            { type: 'reflective', start: { x: 3, y: 6 }, end: { x: 4.5, y: 6 }, color: 'cyan' },
            { type: 'reflective', start: { x: 5.5, y: 6 }, end: { x: 7, y: 6 }, color: 'cyan' },

            // The Guard (Dampening)
            { type: 'dampening', start: { x: 4, y: 7 }, end: { x: 6, y: 7 }, color: 'muted_purple' }
        ]
    },
    {
        id: 20,
        name: "Thread the Needle",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // The Great Divide (Dampening) -> Widened gap for touch
            { type: 'dampening', start: { x: 0, y: 5 }, end: { x: 4.2, y: 5 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 5.8, y: 5 }, end: { x: 10, y: 5 }, color: 'muted_purple' },

            // The Blocker (Forces a bank shot)
            { type: 'dampening', start: { x: 4, y: 7.5 }, end: { x: 6, y: 7.5 }, color: 'muted_purple' }
        ]
    },
    {
        id: 21,
        name: "The Labyrinth",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Zig-Zag Maze Walls
            // Wall 1 (Bottom) - Force Right
            { type: 'reflective', start: { x: 0, y: 7 }, end: { x: 7, y: 7 }, color: 'cyan' },

            // Wall 2 (Middle) - Force Left
            { type: 'reflective', start: { x: 3, y: 5 }, end: { x: 10, y: 5 }, color: 'cyan' },

            // Wall 3 (Top) - Force Right
            { type: 'reflective', start: { x: 0, y: 3 }, end: { x: 7, y: 3 }, color: 'cyan' },

            // Vertical Guide (Dampening) to prevent cheese
            { type: 'dampening', start: { x: 8, y: 9 }, end: { x: 8, y: 7 }, color: 'muted_purple' }
        ]
    },


    {
        id: 22,
        name: 'The Extreme',
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        walls: [
            // Center Blocker (Prevents straight shot)
            { start: { x: 4.5, y: 6 }, end: { x: 5.5, y: 6 }, type: 'dampening', color: 'muted_purple' },

            // The Funnel
            { start: { x: 1, y: 9 }, end: { x: 4, y: 5 }, type: 'dampening' },
            { start: { x: 9, y: 9 }, end: { x: 6, y: 5 }, type: 'dampening' },

            // The Gate Keepers
            { start: { x: 4, y: 4 }, end: { x: 4, y: 3 }, type: 'reflective', color: 'cyan' },
            { start: { x: 6, y: 4 }, end: { x: 6, y: 3 }, type: 'reflective', color: 'cyan' },

            // The Backstop
            { start: { x: 3, y: 0 }, end: { x: 7, y: 0 }, type: 'dampening' }
        ],
        shotLimit: 3
    },
    {
        id: 23,
        name: "Blue Maze",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        walls: [
            // Blue Reflective Maze
            { start: { x: 2, y: 7 }, end: { x: 8, y: 7 }, type: 'reflective', color: 'cyan' },
            { start: { x: 2, y: 7 }, end: { x: 2, y: 4 }, type: 'reflective', color: 'cyan' },
            { start: { x: 8, y: 7 }, end: { x: 8, y: 4 }, type: 'reflective', color: 'cyan' },
            { start: { x: 4, y: 4 }, end: { x: 6, y: 4 }, type: 'reflective', color: 'cyan' },
            { start: { x: 5, y: 3 }, end: { x: 5, y: 2 }, type: 'reflective', color: 'cyan' },
        ],
        shotLimit: 4
    },
    {
        id: 24,
        name: "Purple Haze",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 4, radius: 0.5 },
        walls: [
            // Purple Dampening Maze
            { start: { x: 3, y: 0 }, end: { x: 3, y: 7 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 7, y: 10 }, end: { x: 7, y: 2 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 0, y: 5 }, end: { x: 2, y: 5 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 8, y: 5 }, end: { x: 10, y: 5 }, type: 'dampening', color: 'muted_purple' }
        ],
        shotLimit: 4
    },
    {
        id: 25, // L1 - Yellow Wall Intro
        name: "Split Decision",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Single Line Barrier at y=5
            // Left Gap (Purple)
            { type: 'dampening', start: { x: 0, y: 5 }, end: { x: 3, y: 5 }, color: 'muted_purple' },
            // Yellow Wall (Left Center) - The intended target
            { type: 'multi', start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, color: 'yellow' },
            // Purple Wall (Right Side) - Blocking the reactor
            { type: 'dampening', start: { x: 7, y: 5 }, end: { x: 10, y: 5 }, color: 'muted_purple' },

        ],
        tutorialText: "CHECK OUT MULTISHOT! HIT THE YELLOW WALL\nTO TURN 1 SHOT INTO 2!"
    },
    {
        id: 26, // L2 - Sticky Wall Intro (Zig Zag)
        name: "Sticky Strategy",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 2,
        walls: [
            // Top Line (y=4) - Mixed Blue and Green
            { type: 'reflective', start: { x: 3, y: 4 }, end: { x: 10, y: 4 }, color: 'cyan' },
            { type: 'sticky', start: { x: 2, y: 4 }, end: { x: 3, y: 4 }, color: 'green' },
            { type: 'sticky', start: { x: 0, y: 4 }, end: { x: 2, y: 4 }, color: 'green' }
        ],
        tutorialText: "GREEN WALLS CATCH YOUR SHOT.\nRE-AIM FREELY FROM THE WALL!"
    },
    {
        id: 27, // L3 - Red Wall Intro
        name: "Reflect & Survive",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Red Wall - Dangerous to hit directly
            { type: 'red', start: { x: 2, y: 5 }, end: { x: 8, y: 5 }, color: 'red' },

            // Blue Backstop (extended to right edge)
            { type: 'reflective', start: { x: 2, y: 2 }, end: { x: 10, y: 2 }, color: 'cyan' },

            // Diagonal blue wall (connects to back wall)
            { type: 'reflective', start: { x: 0, y: 2 }, end: { x: 2, y: 0 }, color: 'cyan' }
        ],
        tutorialText: "RED WALLS REFLECT SHOTS BACK.\nDANGER! DO NOT HIT THEM DIRECTLY!"
    },
    {
        id: 28, // Yellow Focus 1
        name: "Scatter Shot",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Target guarded by purple dampeners
            { type: 'dampening', start: { x: 2, y: 2 }, end: { x: 8, y: 2 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 2, y: 2 }, end: { x: 2, y: 4 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 8, y: 2 }, end: { x: 8, y: 4 }, color: 'muted_purple' },

            // Yellow splitter in the middle
            { type: 'multi', start: { x: 3, y: 7 }, end: { x: 7, y: 7 }, color: 'yellow' }
        ],

    },
    {
        id: 29, // Yellow Focus 2
        name: "Bank Heist",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 2,
        walls: [
            // Central blockade
            { type: 'dampening', start: { x: 4, y: 0 }, end: { x: 4, y: 9 }, color: 'muted_purple' },
            // Small gap at bottom

            // Yellow wall to split and bounce
            { type: 'multi', start: { x: 6, y: 8 }, end: { x: 10, y: 8 }, color: 'yellow' },
            { type: 'reflective', start: { x: 10, y: 5 }, end: { x: 10, y: 10 }, color: 'cyan' },
            { type: 'reflective', start: { x: 9, y: 10 }, end: { x: 10, y: 9 }, color: 'cyan' }
        ],

    },
    {
        id: 30, // Green Focus 1
        name: "Green Spiral",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 5, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Climbing green walls
            { type: 'sticky', start: { x: 2, y: 2 }, end: { x: 0, y: 0 }, color: 'green' },
            { type: 'sticky', start: { x: 8, y: 8 }, end: { x: 10, y: 10 }, color: 'green' },
            { type: 'sticky', start: { x: 4, y: 4 }, end: { x: 2, y: 2 }, color: 'green' },

            // Side barriers
            { type: 'dampening', start: { x: 2, y: 10 }, end: { x: 2, y: 2 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 2, y: 2 }, end: { x: 8, y: 2 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 8, y: 2 }, end: { x: 8, y: 8 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 8, y: 8 }, end: { x: 4, y: 8 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 4, y: 8 }, end: { x: 4, y: 4 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 4, y: 4 }, end: { x: 6, y: 4 }, color: 'muted_purple' },

            // Reflective helpers
            { type: 'reflective', start: { x: 8, y: 0 }, end: { x: 10, y: 2 }, color: 'cyan' },
            { type: 'reflective', start: { x: 4, y: 10 }, end: { x: 2, y: 8 }, color: 'cyan' },
            { type: 'reflective', start: { x: 6, y: 2 }, end: { x: 8, y: 4 }, color: 'cyan' },
            { type: 'reflective', start: { x: 8, y: 6 }, end: { x: 6, y: 8 }, color: 'cyan' },
            { type: 'reflective', start: { x: 6, y: 8 }, end: { x: 4, y: 6 }, color: 'cyan' },
        ],

    },
    {
        id: 31, // Green Focus 2
        name: "Sniper Perch",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 9, radius: 0.5 },
        shotLimit: 2,
        walls: [
            // Divider
            { type: 'dampening', start: { x: 5, y: 2 }, end: { x: 5, y: 10 }, color: 'muted_purple' },

            // Green perch at top
            { type: 'sticky', start: { x: 1, y: 1 }, end: { x: 9, y: 1 }, color: 'green' }
        ],

    },
    {
        id: 32, // Red Focus 1
        name: "Red Alert",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Narrow corridor of red walls
            { type: 'red', start: { x: 3, y: 8 }, end: { x: 4.5, y: 4 }, color: 'red' },
            { type: 'red', start: { x: 7, y: 8 }, end: { x: 5.5, y: 4 }, color: 'red' },

            // Funnel at start
            { type: 'reflective', start: { x: 0, y: 8 }, end: { x: 3, y: 8 }, color: 'cyan' },
            { type: 'reflective', start: { x: 7, y: 8 }, end: { x: 10, y: 8 }, color: 'cyan' },
            { type: 'reflective', start: { x: 4, y: 2 }, end: { x: 5, y: 3 }, color: 'cyan' },
            { type: 'reflective', start: { x: 6, y: 2 }, end: { x: 5, y: 3 }, color: 'cyan' },
        ],
    },
    {
        id: 33, // Red Focus 2
        name: "Danger Zone",
        emitter: { x: 4, y: 9, safeRadius: 0.5 },
        target: { x: 4, y: 2, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Red Cage
            { type: 'red', start: { x: 3, y: 1 }, end: { x: 3, y: 7 }, color: 'red' },
            { type: 'red', start: { x: 7, y: 1 }, end: { x: 7, y: 7 }, color: 'red' },
            { type: 'red', start: { x: 3, y: 1 }, end: { x: 7, y: 1 }, color: 'red' },

            // Blue Steps
            { type: 'reflective', start: { x: 3, y: 5 }, end: { x: 5, y: 5 }, color: 'blue' },
            { type: 'reflective', start: { x: 5, y: 7 }, end: { x: 7, y: 7 }, color: 'blue' },
            { type: 'reflective', start: { x: 6, y: 1 }, end: { x: 7, y: 2 }, color: 'blue' },

            // Entrance is at bottom (y=7), but emitter is inside?
            // Wait, let's put emitter outside
        ]
    }, // Emitter fix for 209 in next overwrite if needed, but let's correct it now inline if possible or re-write logic.
    // Wait, I can't edit my replacement string dynamically. Emitter {x:5,y:5} is inside the box.
    // Box is x=3 to 7. Emitter x=5 is in center. Target x=5, y=2 is near top.
    // Player is TRAPPED with the target.
    // If they shoot, it bounces red and comes back fast.
    // Hard but playable.
    {
        id: 34, // Mix - Traffic Light
        name: "Traffic Light",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Layer 1 (Bottom) - Green "Go" Gap
            { type: 'red', start: { x: 0, y: 7 }, end: { x: 4, y: 7 }, color: 'red' },
            { type: 'sticky', start: { x: 4, y: 7 }, end: { x: 6, y: 7 }, color: 'green' },
            { type: 'red', start: { x: 6, y: 7 }, end: { x: 10, y: 7 }, color: 'red' },

            // Layer 2 (Middle) - Yellow "Split" Gap
            { type: 'red', start: { x: 0, y: 5 }, end: { x: 5, y: 5 }, color: 'red' },
            { type: 'multi', start: { x: 5, y: 5 }, end: { x: 7, y: 5 }, color: 'yellow' },
            { type: 'red', start: { x: 7, y: 5 }, end: { x: 10, y: 5 }, color: 'red' },

            // Layer 3 (Top) - Open Gap
            { type: 'dampening', start: { x: 0, y: 3 }, end: { x: 3, y: 3 }, color: 'red' },
            // Gap x=4 to x=6 is open
            { type: 'dampening', start: { x: 5, y: 3 }, end: { x: 10, y: 3 }, color: 'red' },

            // Target Box (Red)
            { type: 'dampening', start: { x: 4, y: 0 }, end: { x: 4, y: 2 }, color: 'red' }, // Left
            { type: 'dampening', start: { x: 6, y: 0 }, end: { x: 6, y: 2 }, color: 'red' }, // Right
            { type: 'dampening', start: { x: 4, y: 0 }, end: { x: 6, y: 0 }, color: 'red' },  // Top
        ],

    },
    {
        id: 35, // Mix - Complex
        name: "Prism Guard",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 9, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Center Divider (Red) - Blocks direct line of sight
            { type: 'red', start: { x: 5, y: 5 }, end: { x: 5, y: 10 }, color: 'red' },

            // Top Splitter (Yellow) - The key to getting over the wall
            { type: 'multi', start: { x: 3, y: 2 }, end: { x: 7, y: 2 }, color: 'yellow' },

            // Safety/Guide Walls (Purple) - Prevent banking cheese
            { type: 'dampening', start: { x: 0, y: 5 }, end: { x: 2, y: 5 }, color: 'muted_purple' }, // Left
            { type: 'dampening', start: { x: 8, y: 5 }, end: { x: 10, y: 5 }, color: 'muted_purple' }, // Right (Mirrored)
        ]
    },
    {
        id: 36, // Mix - Finale
        name: "Grand Master",
        emitter: { x: 5, y: 5, safeRadius: 0.5 }, // Start Center
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 5,
        walls: [
            // Surrounding Box
            { type: 'red', start: { x: 2, y: 2 }, end: { x: 8, y: 2 }, color: 'red' },
            { type: 'multi', start: { x: 2, y: 8 }, end: { x: 8, y: 8 }, color: 'yellow' },
            { type: 'sticky', start: { x: 2, y: 2 }, end: { x: 2, y: 8 }, color: 'green' },
            { type: 'reflective', start: { x: 8, y: 2 }, end: { x: 8, y: 8 }, color: 'cyan' }
        ],
    },
    {
        id: 37,
        name: "Turret Intro",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: null,
        targets: [],
        enemies: [
            { x: 5, y: 1, hp: 3 }
        ],
        shotLimit: 5,
        walls: [
            { type: 'reflective', start: { x: 2, y: 5 }, end: { x: 8, y: 5 }, color: 'cyan' },
            { type: 'dampening', start: { x: 0, y: 3 }, end: { x: 2, y: 3 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 8, y: 3 }, end: { x: 10, y: 3 }, color: 'muted_purple' }
        ],
        tutorialText: "ENEMIES SHOOT BACK!\nTAKE TURNS TO FIRE."
    },
    {
        id: 38,
        name: "The Trio",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: null,
        targets: [
            { x: 2, y: 2, radius: 0.5 },
            { x: 5, y: 2, radius: 0.5 },
            { x: 8, y: 2, radius: 0.5 }
        ],
        enemies: [],
        shotLimit: 4,
        walls: [
            { type: 'multi', start: { x: 0, y: 6 }, end: { x: 10, y: 6 }, color: 'yellow' }
        ],
        tutorialText: "HIT ALL TARGETS TO WIN!"
    },
    {
        id: 39,
        name: "Crossfire",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [
            { x: 1, y: 1, radius: 0.5 },
            { x: 9, y: 1, radius: 0.5 }
        ],
        enemies: [
            { x: 5, y: 1, hp: 3 }
        ],
        shotLimit: 5,
        walls: [
            { type: 'red', start: { x: 0, y: 2 }, end: { x: 2, y: 2 }, color: 'red' },
            { type: 'red', start: { x: 8, y: 2 }, end: { x: 10, y: 2 }, color: 'red' },
            {
                start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0005, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 40,
        name: "Sticky Situations",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 2, y: 1, hp: 3 },
            { x: 8, y: 1, hp: 3 }
        ],
        shotLimit: 6,
        walls: [
            { type: 'sticky', start: { x: 1, y: 7 }, end: { x: 3, y: 7 }, color: 'green' },
            { type: 'sticky', start: { x: 7, y: 7 }, end: { x: 9, y: 7 }, color: 'green' },
            {
                start: { x: 4, y: 6 }, end: { x: 6, y: 6 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0008, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 41,
        name: "The Twins",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 2, y: 1, hp: 3 },
            { x: 8, y: 1, hp: 3 }
        ],
        shotLimit: 6,
        walls: [
            { type: 'multi', start: { x: 4, y: 6 }, end: { x: 6, y: 6 }, color: 'yellow' },
            {
                start: { x: 4, y: 8 }, end: { x: 6, y: 8 }, type: 'dampening', color: 'muted_purple',
                isDynamic: true, move: { axis: 'x', center: 5, range: 6, speed: 0.0007, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 42,
        name: "Bunker",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 5, y: 1, hp: 3 }
        ],
        shotLimit: 5,
        walls: [
            // Enemy Bunker (Top)
            { type: 'red', start: { x: 3, y: 3 }, end: { x: 4, y: 3 }, color: 'red' },
            { type: 'red', start: { x: 6, y: 3 }, end: { x: 7, y: 3 }, color: 'red' },
            { type: 'red', start: { x: 3, y: 0 }, end: { x: 3, y: 3 }, color: 'red' },
            { type: 'red', start: { x: 7, y: 0 }, end: { x: 7, y: 3 }, color: 'red' },

            // Moving Shield (Enemy Defense)
            {
                start: { x: 4, y: 5 }, end: { x: 6, y: 5 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0008, offset: 0, length: 2 }
            },

            // Player Bunker (Bottom)
            { type: 'red', start: { x: 3, y: 7 }, end: { x: 4, y: 7 }, color: 'red' },
            { type: 'red', start: { x: 6, y: 7 }, end: { x: 7, y: 7 }, color: 'red' },
            { type: 'red', start: { x: 3, y: 7 }, end: { x: 3, y: 10 }, color: 'red' },
            { type: 'red', start: { x: 7, y: 7 }, end: { x: 7, y: 10 }, color: 'red' }
        ]
    },
    {
        id: 43,
        name: "Sniper Alley",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 2, y: 1, hp: 3 },
            { x: 8, y: 1, hp: 3 }
        ],
        shotLimit: 6,
        walls: [
            // Angled Alley Walls (Purple Funnel)
            { type: 'dampening', start: { x: 0, y: 0 }, end: { x: 3, y: 10 }, color: 'muted_purple' },
            { type: 'dampening', start: { x: 10, y: 0 }, end: { x: 7, y: 10 }, color: 'muted_purple' },

            // Moving Red Shield (Center Blocker)
            {
                start: { x: 4, y: 4 }, end: { x: 6, y: 4 }, type: 'red', color: 'red',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.001, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 44,
        name: "Ambush",
        emitter: { x: 5, y: 5, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 1, y: 1, hp: 3 },
            { x: 9, y: 1, hp: 3 },
            { x: 5, y: 9, hp: 3 }
        ],
        shotLimit: 6,
        walls: [
            {
                start: { x: 4, y: 4 }, end: { x: 6, y: 4 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0008, offset: 0, length: 2 }
            },
            {
                start: { x: 4, y: 6 }, end: { x: 6, y: 6 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.001, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 45,
        name: "Split Attack",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 1, y: 1, hp: 3 },
            { x: 9, y: 1, hp: 3 }
        ],
        shotLimit: 4,
        walls: [
            { type: 'multi', start: { x: 4, y: 6 }, end: { x: 6, y: 6 }, color: 'yellow' },
            {
                start: { x: 4, y: 7 }, end: { x: 6, y: 7 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.001, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 46,
        name: "Mirror Match",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [
            { x: 5, y: 5, radius: 0.4 }
        ],
        enemies: [
            { x: 2, y: 2, hp: 3 },
            { x: 8, y: 2, hp: 3 }
        ],
        shotLimit: 6,
        walls: [
            // Side Yellow Walls
            { type: 'multi', start: { x: 1, y: 4 }, end: { x: 1, y: 8 }, color: 'yellow' },
            { type: 'multi', start: { x: 9, y: 4 }, end: { x: 9, y: 8 }, color: 'yellow' },

            // Moving Shields (Central Protection)
            {
                start: { x: 4, y: 3 }, end: { x: 6, y: 3 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0006, offset: 0, length: 2 }
            },
            {
                start: { x: 4, y: 7 }, end: { x: 6, y: 7 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0006, offset: Math.PI, length: 2 }
            }
        ]

    },
    {
        id: 47,
        name: "Gauntlet",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 5, y: 1, hp: 3 }
        ],
        shotLimit: 5,
        walls: [
            { type: 'reflective', start: { x: 0, y: 5 }, end: { x: 4, y: 5 }, color: 'cyan', isDynamic: true, move: { axis: 'x', center: 2, range: 4, speed: 0.001, offset: 0, length: 4 } },
            { type: 'reflective', start: { x: 6, y: 5 }, end: { x: 10, y: 5 }, color: 'cyan', isDynamic: true, move: { axis: 'x', center: 8, range: 4, speed: 0.001, offset: 0, length: 4 } }
        ]
    },
    {
        id: 48,
        name: "The Boss",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        targets: [],
        enemies: [
            { x: 2, y: 1, hp: 3 },
            { x: 8, y: 1, hp: 3 },
            { x: 2, y: 4, hp: 3 },
            { x: 8, y: 4, hp: 3 }
        ],
        shotLimit: 10,
        walls: [
            { type: 'red', start: { x: 4, y: 2 }, end: { x: 6, y: 2 }, color: 'red' },
            { type: 'multi', start: { x: 3, y: 7 }, end: { x: 7, y: 7 }, color: 'yellow' },

            // Player Protection: Moving Red Shield
            {
                start: { x: 4, y: 8 }, end: { x: 6, y: 8 }, type: 'red', color: 'red',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.001, offset: 0, length: 2 }
            }
        ],
        tutorialText: "FINAL CHALLENGE!\nDEFEAT THE QUADRA-CORPS!"
    }
];

export const DUEL_CAMPAIGN = [
    {
        id: 1001,
        name: 'Round 1: First Contact',
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // Static Cover (Reflective)
            { start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, type: 'reflective', color: 'cyan' },
            // Corner Guards
            { start: { x: 0, y: 0 }, end: { x: 2, y: 0 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 8, y: 0 }, end: { x: 10, y: 0 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 0, y: 10 }, end: { x: 2, y: 10 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 8, y: 10 }, end: { x: 10, y: 10 }, type: 'dampening', color: 'muted_purple' }
        ]
    },
    {
        id: 1002,
        name: 'Round 2: The Arena',
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // Center Diamond
            { start: { x: 5, y: 4 }, end: { x: 6, y: 5 }, type: 'reflective', color: 'cyan' },
            { start: { x: 6, y: 5 }, end: { x: 5, y: 6 }, type: 'reflective', color: 'cyan' },
            { start: { x: 5, y: 6 }, end: { x: 4, y: 5 }, type: 'reflective', color: 'cyan' },
            { start: { x: 4, y: 5 }, end: { x: 5, y: 4 }, type: 'reflective', color: 'cyan' },
            // Moving Shields (Horizontal)
            {
                start: { x: 4, y: 3 }, end: { x: 6, y: 3 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 6, speed: 0.0006, offset: 0, length: 2 }
            },
            {
                start: { x: 4, y: 7 }, end: { x: 6, y: 7 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 6, speed: 0.0006, offset: Math.PI, length: 2 }
            },
            // Side Bumpers
            { start: { x: 1, y: 4 }, end: { x: 1, y: 6 }, type: 'reflective', color: 'cyan' },
            { start: { x: 9, y: 4 }, end: { x: 9, y: 6 }, type: 'reflective', color: 'cyan' }
        ]
    },
    {
        id: 1003,
        name: 'Round 3: Crossfire',
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // Vertical Moving Shields
            {
                start: { x: 3, y: 4 }, end: { x: 3, y: 6 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'y', center: 5, range: 4, speed: 0.0008, offset: 0, length: 2 }
            },
            {
                start: { x: 7, y: 4 }, end: { x: 7, y: 6 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'y', center: 5, range: 4, speed: 0.0008, offset: Math.PI, length: 2 }
            },
            // Central X (Static)
            { start: { x: 4, y: 4 }, end: { x: 6, y: 6 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 6, y: 4 }, end: { x: 4, y: 6 }, type: 'dampening', color: 'muted_purple' }
        ]
    },
    {
        id: 1004,
        name: 'Round 4: The Cage',
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // The Cage (Modified: Open Top/Bottom, Explosive Sides)
            // Top Gates (Cyan)
            { start: { x: 2, y: 2 }, end: { x: 3, y: 2 }, type: 'reflective', color: 'cyan' },
            { start: { x: 7, y: 2 }, end: { x: 8, y: 2 }, type: 'reflective', color: 'cyan' },
            // Bottom Gates (Cyan)
            { start: { x: 2, y: 8 }, end: { x: 3, y: 8 }, type: 'reflective', color: 'cyan' },
            { start: { x: 7, y: 8 }, end: { x: 8, y: 8 }, type: 'reflective', color: 'cyan' },

            // Side Walls (Purple/Dampening) - For Explosions
            { start: { x: 2, y: 2 }, end: { x: 2, y: 8 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 8, y: 2 }, end: { x: 8, y: 8 }, type: 'dampening', color: 'muted_purple' },
            // Inner Spinning/Moving Obstacle (Reflective) - Now deflects instead of blocking
            {
                start: { x: 4, y: 5 }, end: { x: 6, y: 5 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.0008, offset: 0, length: 2 }
            }
        ]
    },
    {
        id: 1005,
        name: 'Round 5: Omega',
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // Chaos Mode: Horizontal AND Vertical Movers
            {
                start: { x: 2, y: 3 }, end: { x: 4, y: 3 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 6, speed: 0.0005, offset: 0, length: 2 }
            },
            {
                start: { x: 6, y: 7 }, end: { x: 8, y: 7 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 6, speed: 0.0005, offset: Math.PI, length: 2 }
            },
            {
                start: { x: 3, y: 2 }, end: { x: 3, y: 4 }, type: 'dampening', color: 'muted_purple',
                isDynamic: true, move: { axis: 'y', center: 5, range: 4, speed: 0.0007, offset: 0, length: 2 }
            },
            {
                start: { x: 7, y: 6 }, end: { x: 7, y: 8 }, type: 'dampening', color: 'muted_purple',
                isDynamic: true, move: { axis: 'y', center: 5, range: 4, speed: 0.0007, offset: Math.PI, length: 2 }
            }
        ]
    },
    {
        id: 1006,
        name: 'Round 6: Cross Corners',
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // Center Diamond (Shrunk to open diagonal lanes)
            { start: { x: 5, y: 4.5 }, end: { x: 5.5, y: 5 }, type: 'reflective', color: 'cyan' },
            { start: { x: 5.5, y: 5 }, end: { x: 5, y: 5.5 }, type: 'reflective', color: 'cyan' },
            { start: { x: 5, y: 5.5 }, end: { x: 4.5, y: 5 }, type: 'reflective', color: 'cyan' },
            { start: { x: 4.5, y: 5 }, end: { x: 5, y: 4.5 }, type: 'reflective', color: 'cyan' },
            // Corner Guards
            { start: { x: 0, y: 8 }, end: { x: 2, y: 8 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 8, y: 2 }, end: { x: 10, y: 2 }, type: 'dampening', color: 'muted_purple' }
        ]
    },
    {
        id: 1007,
        name: 'Round 7: The X-Factor',
        emitter: { x: 9, y: 9, safeRadius: 0.5 },
        target: { x: 1, y: 1, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // ROTATING BLUE X (The "X-Factor")
            {
                start: { x: 3, y: 5 }, end: { x: 7, y: 5 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { type: 'rotate', centerX: 5, centerY: 5, length: 4, speed: 0.0005, offset: 0 }
            },
            {
                start: { x: 5, y: 3 }, end: { x: 5, y: 7 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { type: 'rotate', centerX: 5, centerY: 5, length: 4, speed: 0.0005, offset: Math.PI / 2 }
            },
            // Corner Traps (Purple) - Box Style Only (NO DIAGONALS)
            { start: { x: 0, y: 0 }, end: { x: 0, y: 2 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 0, y: 0 }, end: { x: 2, y: 0 }, type: 'dampening', color: 'muted_purple' },

            { start: { x: 10, y: 0 }, end: { x: 8, y: 0 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 10, y: 0 }, end: { x: 10, y: 2 }, type: 'dampening', color: 'muted_purple' },

            { start: { x: 0, y: 10 }, end: { x: 0, y: 8 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 0, y: 10 }, end: { x: 2, y: 10 }, type: 'dampening', color: 'muted_purple' },

            { start: { x: 10, y: 10 }, end: { x: 8, y: 10 }, type: 'dampening', color: 'muted_purple' },
            { start: { x: 10, y: 10 }, end: { x: 10, y: 8 }, type: 'dampening', color: 'muted_purple' },
        ]
    },
    {
        id: 1008,
        name: 'Round 8: Switchback',
        emitter: { x: 2, y: 8, safeRadius: 0.5 },
        target: { x: 8, y: 2, radius: 0.5 },
        shotLimit: 20,
        walls: [
            // Staggered Reflective Gates (Shortened to widen gaps)
            { start: { x: 0, y: 4 }, end: { x: 3, y: 4 }, type: 'reflective', color: 'cyan' },
            { start: { x: 7, y: 6 }, end: { x: 10, y: 6 }, type: 'reflective', color: 'cyan' },
            // Dynamic Middle
            {
                start: { x: 4, y: 5 }, end: { x: 6, y: 5 }, type: 'reflective', color: 'cyan',
                isDynamic: true, move: { axis: 'x', center: 5, range: 4, speed: 0.001, offset: 0, length: 2 }
            }
        ]
    }
];

// Alias for compatibility (points to Round 2 which is closest to original)
export const DUEL_LEVEL = DUEL_CAMPAIGN[1] || DUEL_CAMPAIGN[0];



