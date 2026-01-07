
export const CAMPAIGN_2 = [
    {
        id: 201, // L1
        name: "Sticky Steps",
        emitter: { x: 5, y: 9, safeRadius: 0.5 },
        target: { x: 5, y: 1, radius: 0.5 },
        shotLimit: 2,
        walls: [
            // The Wall Blocking the Shot
            { type: 'dampening', start: { x: 0, y: 5 }, end: { x: 10, y: 5 }, color: 'muted_purple' },
            // The Sticky Spot - Allows player to climb past the wall
            // Placed on side wall area
            { type: 'sticky', start: { x: 8, y: 7 }, end: { x: 10, y: 7 }, color: 'sticky' },
            // Second Sticky Spot (Past the wall)
            { type: 'sticky', start: { x: 2, y: 3 }, end: { x: 4, y: 3 }, color: 'sticky' },
            // Tutorial
        ],
        tutorialText: "AIM FOR THE GREEN WALLS\nTO RELOCATE YOUR TURRET!"
    },
    {
        id: 202, // L2
        name: "Split Decision",
        emitter: { x: 5, y: 9.5, safeRadius: 0.5 },
        target: { x: 5, y: 5, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Box surrounding target with small opening at bottom?
            // Or better: Use split to hit target BEHIND a shield.

            // Shield in front of target
            { type: 'reflective', start: { x: 4, y: 6 }, end: { x: 6, y: 6 }, color: 'cyan' },

            // Split Wall (Yellow) below shield
            // Hitting this splits shot into Left/Right to bypass shield?
            { type: 'split', start: { x: 4.5, y: 8 }, end: { x: 5.5, y: 8 }, color: 'split' },

            // Side angled walls to bounce the split shots onto target?
            { type: 'reflective', start: { x: 2, y: 5 }, end: { x: 3, y: 4 }, color: 'cyan' },
            { type: 'reflective', start: { x: 8, y: 5 }, end: { x: 7, y: 4 }, color: 'cyan' },

            // Back wall
            { type: 'dampening', start: { x: 2, y: 2 }, end: { x: 8, y: 2 }, color: 'muted_purple' }
        ],
        tutorialText: "YELLOW WALLS SPLIT YOUR BEAM.\nUSE ANGLES TO BYPASS SHIELDS!"
    },
    {
        id: 203, // L3
        name: "Red Alert",
        emitter: { x: 1, y: 9, safeRadius: 0.5 },
        target: { x: 9, y: 1, radius: 0.5 },
        shotLimit: 3,
        walls: [
            // Narrow Diagonal Path
            // Safe Reflexive Walls
            { type: 'reflective', start: { x: 0, y: 5 }, end: { x: 5, y: 5 }, color: 'cyan' },
            { type: 'reflective', start: { x: 5, y: 5 }, end: { x: 10, y: 5 }, color: 'cyan' },

            // Hazard Walls (Don't touch!)
            // Floating Mines?
            { type: 'hazard', start: { x: 2, y: 7 }, end: { x: 3, y: 7 }, color: 'hazard' },
            { type: 'hazard', start: { x: 7, y: 3 }, end: { x: 8, y: 3 }, color: 'hazard' },

            // Sticky Safety Net?
            { type: 'sticky', start: { x: 9, y: 8 }, end: { x: 10, y: 8 }, color: 'sticky' }
        ],
        tutorialText: "RED WALLS ARE FATAL.\nAVOID THEM AT ALL COSTS!"
    }
];
