/* Proposed two-player missions with three rounds each. Gameplay still needs development and testing. */
window.GROUPS = [
  {
    "slug": "bim-technical",
    "number": "01",
    "name": "BIM Engineer + Technical Engineer",
    "roles": ["bim", "technical"],
    "mission": "The Hidden Clash",
    "hook": "Find the clash. Draw the new route. Build it together.",
    "challenge": "A water pipe and an air duct are drawn in the same place, so the pipe must go under the duct.",
    "story": "The pair travel back to the basement of Jewel. The waterfall's water pipe and an air duct were drawn in the same space. This is called a clash. The BIM Engineer shrinks and flies up to find it. The Technical Engineer draws a new route under the duct. The BIM Engineer then builds the new pipe from pipes and elbows.",
    "goal": "Find where the pipe hits the duct, and build a new pipe under it.",
    "jobs": [
      { "role": "bim", "text": "Shrinks, flies up to the pipes and finds the clash. Later builds the new pipe." },
      { "role": "technical", "text": "Stays on the floor, walks to the clash and draws the new route under the duct." }
    ],
    "play": {
      "title": "How the mission plays",
      "steps": [
        { "title": "Find", "text": "The BIM Engineer goes small and flies along the water pipe. A marker shows the way. At the clash, the player aims at it and presses E." },
        { "title": "Meet", "text": "The Technical Engineer walks across the floor to the same place and presses E." },
        { "title": "Draw", "text": "On a side view of the clash, the Technical Engineer clicks a few points to draw the pipe's new way under the duct, then sends the drawing." },
        { "title": "Build", "text": "The BIM Engineer sees the drawing as a row of empty slots. The player drags a pipe or an elbow into each slot, and the right part clicks in. An elbow is a bend in a pipe." },
        { "title": "Check", "text": "The BIM Engineer presses CHECK. The game tests that the new pipe is joined up and clear of the duct." }
      ]
    },
    "mistakes": [
      { "when": "A wrong part is dropped on a slot.", "game": "The part drops back. “That slot needs a 45-degree elbow.”" },
      { "when": "CHECK is pressed too early.", "game": "“4 parts still missing.”" },
      { "when": "The drawing does not clear the duct.", "game": "“Go lower under the duct.”" }
    ],
    "lesson": "Building teams look for clashes in the 3D model first, so that they are never built on site.",
    "levels": [
      {
        "level": 1,
        "title": "Find the clash",
        "issue": "Somewhere along its way, the water pipe passes through an air duct.",
        "location": "Basement service area · fictional",
        "actions": [
          { "role": "bim", "text": "Goes small, flies along the water pipe and marks the place where it hits the duct." },
          { "role": "technical", "text": "Walks to the clash on the floor and confirms it." }
        ],
        "map": ["Fly along the pipe", "Mark the clash", "Meet at the clash"]
      },
      {
        "level": 2,
        "title": "Draw the route",
        "issue": "The pipe needs a new way, under the duct.",
        "location": "At the clash · fictional",
        "actions": [
          { "role": "technical", "text": "Draws the new route on a side view and sends it." },
          { "role": "bim", "text": "Receives the drawing and opens the build screen at the clash." }
        ],
        "map": ["Study the clash", "Draw under the duct", "Send the drawing"]
      },
      {
        "level": 3,
        "title": "Build and check",
        "issue": "The new pipe is built from pipes and elbows, then checked.",
        "location": "At the clash · fictional",
        "actions": [
          { "role": "bim", "text": "Drags pipes and elbows into the empty slots, then presses CHECK." },
          { "role": "technical", "text": "Follows the build. The drawing is the plan the BIM Engineer builds from." }
        ],
        "map": ["Fill the empty slots", "Finish the new pipe", "Press CHECK"]
      }
    ]
  },
  {
    "slug": "construction-safety",
    "number": "02",
    "name": "Construction Engineer + Safety Engineer",
    "roles": ["construction", "safety"],
    "mission": "The Safe Lift",
    "hook": "Lift the load. Keep everyone out from under it.",
    "challenge": "Heavy loads go up by crane, and nobody may stand under them.",
    "story": "The pair travel back to the building site. Three loads for the waterfall's pump rooms must go up by tower crane. The Construction Engineer drives the crane. The Safety Engineer keeps everyone out of the lift zones. The crane moves only after the Safety Engineer gives ALL CLEAR.",
    "goal": "Land three loads safely, with nobody under them.",
    "jobs": [
      { "role": "construction", "text": "Checks the load and drives the tower crane with one large GO button." },
      { "role": "safety", "text": "Closes the lift zones, guides workers out of the way and gives ALL CLEAR." }
    ],
    "play": {
      "title": "How one lift goes",
      "steps": [
        { "title": "Hook on", "text": "The Construction Engineer reads the load card and presses HOOK ON, then READY." },
        { "title": "Close the zones", "text": "The Safety Engineer closes the pick-up zone at the bottom and the landing zone at the top. One press at a zone post puts up all the barriers and the sign." },
        { "title": "All clear", "text": "With both zones closed and nobody inside, the Safety Engineer gives ALL CLEAR." },
        { "title": "Go", "text": "The Construction Engineer holds one large GO button. The load goes up, across and down along a safe path. Letting go stops it." },
        { "title": "Land", "text": "The load lands and the hook lets go by itself. The zones open again." }
      ]
    },
    "mistakes": [
      { "when": "GO is held before ALL CLEAR.", "game": "The crane does not move. “Wait for ALL CLEAR from Safety.”" },
      { "when": "ALL CLEAR is tried with a worker inside a zone.", "game": "“A worker is inside the L1 zone. Ask them to step outside.”" },
      { "when": "A zone opens or a worker gets in during a lift.", "game": "The crane stops by itself. “STOP. The lift zone is not safe. Load held.”" }
    ],
    "lesson": "On a building site, safety decides when a lift may start.",
    "levels": [
      {
        "level": 1,
        "title": "First lift",
        "issue": "A bundle of pipes goes up. Every step is shown on screen, and no worker comes near.",
        "location": "Tower crane and lift zones · fictional",
        "actions": [
          { "role": "construction", "text": "Hooks on the load and, after ALL CLEAR, holds GO until the load lands." },
          { "role": "safety", "text": "Closes both lift zones and gives ALL CLEAR." }
        ],
        "map": ["Hook on the load", "Close both zones", "ALL CLEAR, then GO"]
      },
      {
        "level": 2,
        "title": "A worker in the way",
        "issue": "A set of valves goes up. A worker keeps walking through the pick-up zone.",
        "location": "Tower crane and lift zones · fictional",
        "actions": [
          { "role": "safety", "text": "Asks the worker to step outside, puts up a THIS WAY arrow and gives ALL CLEAR." },
          { "role": "construction", "text": "Prepares the load, waits for ALL CLEAR and lifts." }
        ],
        "map": ["A worker walks in", "Show the way round", "ALL CLEAR, then GO"]
      },
      {
        "level": 3,
        "title": "Wind!",
        "issue": "An electrical panel goes up. Halfway, a gust of wind swings the load and blows a barrier over.",
        "location": "Tower crane and lift zones · fictional",
        "actions": [
          { "role": "safety", "text": "Stands the barrier up, clears the zone and gives ALL CLEAR again." },
          { "role": "construction", "text": "Waits until the load hangs still, then lands it after ALL CLEAR." }
        ],
        "map": ["The wind swings the load", "Stand the barrier up", "ALL CLEAR, then land"]
      }
    ]
  },
  {
    "slug": "planning-quantity",
    "number": "03",
    "name": "Planning Engineer + Quantity Surveyor",
    "roles": ["planning", "quantity"],
    "mission": "The Delivery Route",
    "hook": "Count the elbows. Order them. Get the truck through.",
    "challenge": "The new pipe needs elbows, and the truck needs a way through the building site.",
    "story": "The pair travel back to the building site. The waterfall's pipe needs elbows, the fittings that let a pipe turn. The Quantity Surveyor counts them in the pump room and places the order. The Planning Engineer plans the truck's way from the site entrance to the store, across a site where roads close. Then a road closes and the drawing changes, and both must react.",
    "goal": "Order the right number of elbows, and get the truck to the store.",
    "jobs": [
      { "role": "planning", "text": "Puts arrows on the site map, tests the route and chooses the truck." },
      { "role": "quantity", "text": "Counts the elbows in the pump room, places the order and signs the delivery note." }
    ],
    "play": {
      "title": "How the mission plays",
      "steps": [
        { "title": "Count", "text": "In the pump room, the Quantity Surveyor aims at each elbow and presses E to tag it. The screen counts small and large elbows. An elbow is a bend in a pipe." },
        { "title": "Order", "text": "The order sheet has two boxes, small and large, and one rule: order what was counted, plus one spare of each size." },
        { "title": "Plan the road", "text": "The site map shows closed roads in red. The Planning Engineer drags arrows onto road corners. The truck turns at an arrow and drives straight on where there is none." },
        { "title": "Test drive", "text": "TEST DRIVE sends the empty truck along the road. If it has to stop, the place lights up and the driver says why." },
        { "title": "Load", "text": "A card shows the weight of the order. The Planning Engineer picks the small lorry or the big truck." },
        { "title": "Deliver", "text": "SEND TRUCK starts the delivery. At the store, the Quantity Surveyor signs the delivery note." }
      ]
    },
    "mistakes": [
      { "when": "A tag lands on a fitting that is not an elbow.", "game": "The tag bounces off. “That is not an elbow.”" },
      { "when": "A number in the order is wrong.", "game": "“The number of large elbows is wrong. Look again in the pump room.”" },
      { "when": "The arrows lead to a closed road.", "game": "The truck stops before it. The driver says: “Road closed ahead. I'm waiting here until you give me a road.”" }
    ],
    "lesson": "Count before ordering, and plan the route before the truck leaves. On a building site, plans change.",
    "levels": [
      {
        "level": 1,
        "title": "Find the road",
        "issue": "Some site roads are closed. The truck needs a way from the site entrance to the store.",
        "location": "Site map and pump room · fictional",
        "actions": [
          { "role": "planning", "text": "Puts arrows on the site map and runs TEST DRIVE until the empty truck arrives." },
          { "role": "quantity", "text": "Starts the count and tags the elbows that are easy to find." }
        ],
        "map": ["Read the site map", "Place the arrows", "TEST DRIVE"]
      },
      {
        "level": 2,
        "title": "Order and load",
        "issue": "The elbows are ordered, and the order goes on the right truck.",
        "location": "Site map and pump room · fictional",
        "actions": [
          { "role": "quantity", "text": "Finds the last elbows, which are harder to see, and sends the order." },
          { "role": "planning", "text": "Reads the weight of the order, picks the truck and loads it." }
        ],
        "map": ["Count small and large", "Send the order", "Choose the truck"]
      },
      {
        "level": 3,
        "title": "Road closed!",
        "issue": "The truck is on its way when the road ahead closes. A new drawing adds two elbows.",
        "location": "Site map and pump room · fictional",
        "actions": [
          { "role": "planning", "text": "Moves the arrows to make a new road and sends the truck on." },
          { "role": "quantity", "text": "Finds the two new elbows, orders only those and signs the delivery note." }
        ],
        "map": ["The truck stops", "New road, extra order", "The truck arrives"]
      }
    ]
  },
  {
    "slug": "mep-qaqc",
    "number": "04",
    "name": "Facility Management Engineer + QAQC Engineer",
    "roles": ["mep", "qaqc"],
    "mission": "Leak Hunt",
    "hook": "Find the leaks. Fix them. Bring the water back.",
    "challenge": "The pump room is leaking, so no water reaches the waterfall.",
    "story": "The pair travel back to the pump room. Water drips and sprays from the pipes, and the tank is almost empty. The QAQC Engineer finds each leak and tests each repair. The Facility Management Engineer makes the repair. When every pipe is dry, they start the pump together.",
    "goal": "Find every leak, fix it, and start the pump.",
    "jobs": [
      { "role": "qaqc", "text": "The checker. Finds each leak, picks the right repair ring and tests the repair." },
      { "role": "mep", "text": "The fixer. Closes the valve, fits the ring and opens the valve again." }
    ],
    "play": {
      "title": "How one leak goes",
      "steps": [
        { "title": "Mark", "text": "The QAQC Engineer finds the leak, aims at it and presses E." },
        { "title": "Pick the ring", "text": "A card offers three repair rings: small, medium and large. The QAQC Engineer picks the size written on that pipe's label. A tall marker then shows the leak to both players." },
        { "title": "Close", "text": "The Facility Management Engineer closes the valve of that pipe. Each pipe and its valve share a colour and a letter." },
        { "title": "Fix", "text": "The Facility Management Engineer fits the ring, then opens the valve again." },
        { "title": "Test", "text": "The QAQC Engineer tests the repair. “Dry. Passed.” The water tank gauge goes up." }
      ]
    },
    "mistakes": [
      { "when": "The ring is fitted while the valve is open.", "game": "A splash on the screen. “Close valve A first!”" },
      { "when": "The ring is the wrong size.", "game": "“It doesn't fit! Ask QAQC for another ring.”" },
      { "when": "The test is tried while the valve is still closed.", "game": "“Open valve A first. Then I can test it.”" }
    ],
    "lesson": "A repair is finished only when it has been tested. One engineer fixes, and the other checks.",
    "levels": [
      {
        "level": 1,
        "title": "First leak",
        "issue": "One leak, in plain sight. Every step is shown on screen.",
        "location": "Pump room · fictional",
        "actions": [
          { "role": "qaqc", "text": "Marks the leak, picks the ring and tests the repair." },
          { "role": "mep", "text": "Closes the valve, fits the ring and opens the valve." }
        ],
        "map": ["Find the leak", "Close, fit, open", "Test: dry"]
      },
      {
        "level": 2,
        "title": "Two at once",
        "issue": "Two leaks on two pipes. One is hard to see.",
        "location": "Pump room · fictional",
        "actions": [
          { "role": "qaqc", "text": "Marks the first leak, then searches for the hidden one." },
          { "role": "mep", "text": "Repairs the first leak while the QAQC Engineer searches." }
        ],
        "map": ["Mark the first leak", "Work at the same time", "Both pipes dry"]
      },
      {
        "level": 3,
        "title": "The big test",
        "issue": "Both players press START. The pump runs, then a pipe bursts and the pump stops.",
        "location": "Pump room · fictional",
        "actions": [
          { "role": "qaqc", "text": "Presses START, marks the burst, picks the ring and tests the repair." },
          { "role": "mep", "text": "Presses START, repairs the burst pipe and starts the pump again with the QAQC Engineer." }
        ],
        "map": ["Press START together", "Fix the burst pipe", "The tank fills"]
      }
    ]
  },
  {
    "slug": "sustainability-architect",
    "number": "05",
    "name": "Sustainability Engineer + Architect",
    "roles": ["sustainability", "architecture"],
    "mission": "Cool the Valley",
    "hook": "Plant trees. Cool the valley. Save the power.",
    "challenge": "The valley is too hot, and the cooling machines use the power the waterfall needs.",
    "story": "The pair travel back to a very hot day. Three chillers, the building's large cooling machines, work hard to keep the valley cool. They use the power the waterfall needs. The Sustainability Engineer works in the chiller plant room and sees the heat on a screen. The Architect works in the valley and plants trees for shade. Only the screen shows the heat, and only the Architect sees the place, so the two need each other.",
    "goal": "Plant trees to cool the valley, then switch off the chillers.",
    "jobs": [
      { "role": "sustainability", "text": "Works in the chiller plant room. Marks each hot spot on the heat screen, sends rainwater to each new tree and switches off a chiller when its terrace is cool." },
      { "role": "architecture", "text": "Works in the valley. Plants a tree at each hot spot, without blocking the path or the view." }
    ],
    "play": {
      "title": "How one hot spot goes",
      "steps": [
        { "title": "Mark", "text": "On the heat screen, the Sustainability Engineer presses a red hot spot. In the valley, a tall red beam and three planting rings appear at that place." },
        { "title": "Plant", "text": "The Architect walks to the beam and chooses a ring. One ring is on the visitor path, one blocks the photo view, and one is clear. Only the clear ring keeps the tree." },
        { "title": "Water", "text": "The heat screen now offers WATER. The Sustainability Engineer presses it, rainwater reaches the young tree, and the tree grows." },
        { "title": "Cool", "text": "The beam turns green. On the heat screen the spot turns green, and the terrace's temperature drops." },
        { "title": "Switch off", "text": "When every hot spot on a terrace is cool, the Sustainability Engineer walks to that terrace's chiller and switches it off. The power bar goes up." }
      ]
    },
    "mistakes": [
      { "when": "The tree is planted on the visitor path.", "game": "The tree pops out. “The tree blocks the path! Try another ring.”" },
      { "when": "The tree is planted in front of the photo spot.", "game": "The tree pops out. “The tree blocks the view! Try another ring.”" },
      { "when": "A chiller is switched off too early.", "game": "It beeps and starts again. “Too early! Terrace 2 is still hot.”" }
    ],
    "lesson": "Good design saves energy. Shade and rainwater do part of the cooling, so the machines can rest.",
    "levels": [
      {
        "level": 1,
        "title": "First tree",
        "issue": "One hot spot on Terrace 1. Every step is shown on screen.",
        "location": "Chiller plant room and the valley · fictional",
        "actions": [
          { "role": "sustainability", "text": "Marks the hot spot, sends rainwater and switches off chiller 1." },
          { "role": "architecture", "text": "Walks to the beam and plants the tree in the clear ring." }
        ],
        "map": ["Mark the hot spot", "Plant and water", "Chiller 1 off"]
      },
      {
        "level": 2,
        "title": "Two hot spots",
        "issue": "Two hot spots on Terrace 2, in any order.",
        "location": "Chiller plant room and the valley · fictional",
        "actions": [
          { "role": "sustainability", "text": "Marks both hot spots, waters both trees and switches off chiller 2." },
          { "role": "architecture", "text": "Plants a tree at each hot spot, clear of the path and the view." }
        ],
        "map": ["Mark two hot spots", "Plant two trees", "Chiller 2 off"]
      },
      {
        "level": 3,
        "title": "The hot afternoon",
        "issue": "Two hot spots on Terrace 3. Then the afternoon sun adds one more, and chiller 3 starts again.",
        "location": "Chiller plant room and the valley · fictional",
        "actions": [
          { "role": "sustainability", "text": "Cools Terrace 3 and switches off chiller 3. After the surprise, does it once more." },
          { "role": "architecture", "text": "Plants two trees on Terrace 3, then one last tree after the surprise." }
        ],
        "map": ["Cool Terrace 3", "The afternoon sun arrives", "One last tree"]
      }
    ]
  }
];
