function fixture(x, y, color = null) {
  const lines = [];
  const add = (...points) => lines.push(points.map(([dx, dy, z]) => ({ x: x + dx, y: y + dy, z })));
  return { x, y, lines, add, color };
}

export function makeAirportFixtures(building) {
  const fixtures = [];
  // The top row is one large departure lounge. Keep furnishings to its perimeter
  // and leave the north exit clear at the west end.
  // Small vending machine with a product window and dispensing slot.
  {
    const f = fixture(building.x + 10.5, building.y + 1.15);
    f.add([-.34, 0, 0], [.34, 0, 0], [.34, 0, .72], [-.34, 0, .72], [-.34, 0, 0]);
    // Front faces south, toward the open lounge.
    f.add([-.25, .025, .35], [.12, .025, .35], [.12, .025, .62], [-.25, .025, .62], [-.25, .025, .35]);
    for (const z of [.43, .51]) f.add([-.23, .035, z], [.1, .035, z]);
    for (let i = 0; i < 3; i++) f.add([.18 + i * .045, .04, .58], [.2 + i * .045, .04, .58]);
    f.add([.13, .03, .08], [.28, .03, .08], [.28, .03, .23], [.13, .03, .23], [.13, .03, .08]);
    fixtures.push(f);
  }
  // Three compact seats, with their backs toward the north wall and seats facing south.
  {
    const f = fixture(building.x + 16.2, building.y + 1.1);
    for (let i = 0; i < 3; i++) {
      const x = i * .72;
      f.add([x, 0, .34], [x + .54, 0, .34], [x + .54, 0, .68], [x, 0, .68], [x, 0, .34]);
      f.add([x, .04, .32], [x + .54, .04, .32], [x + .54, .4, .32], [x, .4, .32], [x, .04, .32]);
      for (const dx of [.08, .46]) f.add([x + dx, .12, .32], [x + dx, .12, .06]);
    }
    fixtures.push(f);
  }
  // Compact wall fountain with a recognizable basin, bubbler and drain, facing west.
  {
    const f = fixture(building.x + 25.8, building.y + 4.6);
    f.add([0, -.24, .04], [0, .24, .04], [0, .24, .52], [0, -.24, .52], [0, -.24, .04]);
    f.add([-.03, -.3, .5], [-.03, .3, .5], [-.25, .23, .61], [-.25, -.23, .61], [-.03, -.3, .5]);
    f.add([-.28, -.09, .63], [-.28, -.09, .72], [-.1, -.09, .72]);
    f.add([-.1, -.09, .72], [-.1, -.09, .64]);
    f.add([-.18, -.1, .53], [-.12, -.1, .53]);
    fixtures.push(f);
  }
  // Three passenger coaches parked along the north frontage, clear of the entrance at the west end.
  for (const xOffset of [14.5]) {
    const coach = fixture(building.x + xOffset, building.y - 2.8, '#8fcfc8');
    // Rotate the coach's front (its local +X end) toward the north, away from the building.
    const addCoach = (...points) => coach.add(...points.map(([x, y, z]) => [-y * .595, -x * .493, z * .527]));
    // Long passenger body with a lower chassis and clipped front cab.
    addCoach([-2.85, -.72, .58], [2.15, -.72, .58], [2.85, -.48, .58], [2.85, .48, .58], [2.15, .72, .58], [-2.85, .72, .58], [-2.85, -.72, .58]);
    addCoach([-2.85, -.72, .58], [-2.85, -.72, 1.9], [2.15, -.72, 1.9], [2.85, -.48, 1.62], [2.85, .48, 1.62], [2.15, .72, 1.9], [-2.85, .72, 1.9], [-2.85, -.72, .58]);
    addCoach([-2.85, .72, .58], [-2.85, .72, 1.9]);
    addCoach([2.15, -.72, 1.9], [2.15, .72, 1.9]);
    // Passenger windows on both sides, with a broad front windscreen.
    for (const side of [-1, 1]) {
      for (const x of [-2.35, -1.55, -.75, .05, .85, 1.55]) {
        addCoach([x, side * .735, 1.18], [x + .58, side * .735, 1.18], [x + .58, side * .735, 1.72], [x, side * .735, 1.72], [x, side * .735, 1.18]);
      }
    }
    addCoach([2.19, -.48, 1.12], [2.19, .48, 1.12], [2.72, .4, 1.36], [2.72, -.4, 1.36], [2.19, -.48, 1.12]);
    // Three axles per side.
    for (const x of [-1.95, .75, 2.15]) {
      for (const side of [-1, 1]) {
        const wheel = Array.from({ length: 9 }, (_, i) => {
          const angle = i * Math.PI * 2 / 8;
          return [x + Math.cos(angle) * .31, side * .74, .35 + Math.sin(angle) * .31];
        });
        addCoach(...wheel);
      }
    }
    // Mirrors and destination sign make the coach read clearly from a distance.
    addCoach([2.45, -.48, 1.25], [2.7, -.68, 1.42], [2.7, -.68, 1.58]);
    addCoach([2.45, .48, 1.25], [2.7, .68, 1.42], [2.7, .68, 1.58]);
    addCoach([2.05, -.73, 1.73], [2.7, -.48, 1.73]);
    fixtures.push(coach);
  }
  // Replace two coach bays with a taxi and a parked motorbike, both facing away from E.
  const makeTaxi = xOffset => {
    const taxi = fixture(building.x + xOffset, building.y - 2.8, '#ffd166');
    const addTaxi = (...points) => taxi.add(...points.map(([x, y, z]) => [x * .3, y * .3, z * .3]));
    addTaxi([-.62, -.95, .32], [.62, -.95, .32], [.62, .8, .32], [-.62, .8, .32], [-.62, -.95, .32]);
    addTaxi([-.62, -.95, .32], [-.62, -.95, .76], [-.55, -.45, .82], [.55, -.45, .82], [.62, -.2, .76], [.62, .8, .32]);
    addTaxi([-.62, -.2, .76], [.62, -.2, .76], [.55, .78, .72], [-.55, .78, .72], [-.62, -.2, .76]);
    // Windscreen, rear glass and roof sign.
    addTaxi([-.48, -.48, .84], [.48, -.48, .84], [.44, -.19, 1.18], [-.44, -.19, 1.18], [-.48, -.48, .84]);
    addTaxi([-.44, .48, 1.14], [.44, .48, 1.14], [.5, .72, .76], [-.5, .72, .76], [-.44, .48, 1.14]);
    addTaxi([-.2, .02, 1.2], [.2, .02, 1.2], [.2, .02, 1.32], [-.2, .02, 1.32], [-.2, .02, 1.2]);
    for (const x of [-.65, .65]) {
      for (const y of [-.62, .55]) {
        const wheel = Array.from({ length: 9 }, (_, i) => {
          const angle = i * Math.PI * 2 / 8;
          return [x, y + Math.cos(angle) * .22, .3 + Math.sin(angle) * .22];
        });
        addTaxi(...wheel);
      }
    }
    addTaxi([-.42, -.96, .57], [-.16, -.98, .57]);
    addTaxi([.16, -.98, .57], [.42, -.96, .57]);
    fixtures.push(taxi);
  };
  makeTaxi(9.2);
  makeTaxi(11.5);

  const motorcycle = fixture(building.x + 17.5, building.y - 2.8, '#d9e0e3');
  const addMotorcycle = (...points) => motorcycle.add(...points.map(([x, y, z]) => [x * .25, y * .25, z * .25]));
  for (const y of [-.72, .72]) {
    const wheel = Array.from({ length: 9 }, (_, i) => {
      const angle = i * Math.PI * 2 / 8;
      return [0, y + Math.cos(angle) * .31, .34 + Math.sin(angle) * .31];
    });
    addMotorcycle(...wheel);
  }
  addMotorcycle([0, -.72, .34], [0, -.28, .68], [0, .12, .55], [0, .72, .34]);
  addMotorcycle([0, -.28, .68], [0, -.05, .96], [0, .38, .9], [0, .55, .68]);
  addMotorcycle([0, .05, .92], [0, .58, .92]);
  addMotorcycle([-.35, -.63, .98], [.35, -.63, .98], [.35, -.48, .98], [-.35, -.48, .98], [-.35, -.63, .98]);
  addMotorcycle([-.38, -.7, 1.02], [.38, -.7, 1.02]);
  addMotorcycle([-.24, -.75, 1.12], [.24, -.75, 1.12], [.24, -.75, 1.26], [-.24, -.75, 1.26], [-.24, -.75, 1.12]);
  addMotorcycle([-.16, .42, .7], [.16, .42, .7]);
  fixtures.push(motorcycle);
  return fixtures;
}

export function makeUnicornGarden(x, y) {
  const fixtures = [];

  // Low plinth and a side-on unicorn statue, with its horn raised above the roses.
  const statue = fixture(x, y, '#e7d9b7');
  statue.add([-.8, -.48, .12], [.8, -.48, .12], [.8, .48, .12], [-.8, .48, .12], [-.8, -.48, .12]);
  statue.add([-.8, -.48, .12], [-.8, -.48, .4], [.8, -.48, .4], [.8, .48, .4], [-.8, .48, .4], [-.8, -.48, .4]);
  // Rounded body rings and four legs.
  const bodyRings = [
    { x: -.72, w: .08, z: 1.25 }, { x: -.48, w: .34, z: 1.43 },
    { x: .05, w: .43, z: 1.48 }, { x: .52, w: .34, z: 1.42 }, { x: .72, w: .08, z: 1.27 }
  ];
  for (const ring of bodyRings) {
    statue.add([ring.x, -ring.w, ring.z], [ring.x, ring.w, ring.z]);
    statue.add([ring.x, -ring.w, ring.z], [ring.x, 0, ring.z + .28]);
    statue.add([ring.x, ring.w, ring.z], [ring.x, 0, ring.z + .28]);
  }
  for (let i = 0; i < bodyRings.length - 1; i++) {
    const a = bodyRings[i], b = bodyRings[i + 1];
    for (const side of [-1, 1]) statue.add([a.x, side * a.w, a.z], [b.x, side * b.w, b.z]);
    statue.add([a.x, 0, a.z + .28], [b.x, 0, b.z + .28]);
  }
  for (const legX of [-.52, .48]) {
    for (const legY of [-.25, .25]) {
      statue.add([legX, legY, 1.25], [legX - .08, legY, .55], [legX + .04, legY, .5]);
    }
  }
  // Neck, head, pointed ears, horn, mane and flowing tail.
  statue.add([.48, 0, 1.55], [.76, 0, 1.9], [1.02, 0, 2.12]);
  statue.add([.76, -.22, 1.9], [1.22, -.2, 2.02], [1.35, -.13, 1.88], [1.04, -.18, 1.78], [.76, -.22, 1.9]);
  statue.add([.76, .22, 1.9], [1.22, .2, 2.02], [1.35, .13, 1.88], [1.04, .18, 1.78], [.76, .22, 1.9]);
  statue.add([1.02, -.1, 2.06], [1.17, -.1, 2.58], [1.26, -.1, 2.04]);
  statue.add([.84, -.17, 2.02], [.7, -.17, 2.28], [.58, -.17, 2.32], [.62, -.17, 2.12]);
  statue.add([.78, .17, 2.02], [.64, .17, 2.27], [.53, .17, 2.3], [.57, .17, 2.1]);
  statue.add([-.68, 0, 1.36], [-.98, 0, 1.08], [-1.22, 0, 1.2], [-1.36, 0, 1.46]);
  fixtures.push(statue);

  const roseLocations = [];
  const garden = fixture(x, y, '#8dbb80');
  const flowerHeads = fixture(x, y, '#e87594');
  const bed = fixture(x, y, '#bd9a72');
  const radius = 2.25;
  const roseScale = .8;
  // The semicircle opens toward the path and wraps around the statue's far side.
  for (let i = 0; i <= 8; i++) {
    const angle = i * Math.PI / 8;
    const rx = Math.cos(angle) * radius;
    const ry = Math.sin(angle) * radius;
    roseLocations.push([rx, ry]);
    garden.add([rx, ry, .06 * roseScale], [rx, ry, .56 * roseScale]);
    garden.add([rx, ry, .28 * roseScale], [rx - .22 * roseScale, ry + .04 * roseScale, .4 * roseScale], [rx - .3 * roseScale, ry + .04 * roseScale, .34 * roseScale]);
    garden.add([rx, ry, .34 * roseScale], [rx + .2 * roseScale, ry + .02 * roseScale, .47 * roseScale], [rx + .3 * roseScale, ry + .02 * roseScale, .4 * roseScale]);
    const petals = Array.from({ length: 9 }, (_, petal) => {
      const a = petal * Math.PI * 2 / 8;
      return [rx + Math.cos(a) * .17 * roseScale, ry + Math.sin(a) * .17 * roseScale, (.63 + (petal % 2) * .035) * roseScale];
    });
    flowerHeads.add(...petals);
  }
  for (let i = 0; i < roseLocations.length - 1; i++) {
    const [ax, ay] = roseLocations[i], [bx, by] = roseLocations[i + 1];
    const scale = 2.55 / radius;
    bed.add([ax * scale, ay * scale, .035], [bx * scale, by * scale, .035]);
  }
  fixtures.push(bed, garden, flowerHeads);
  return fixtures;
}

export function makeRocketAirport(rocket) {
  const fixtures = [];
  const runway = fixture(rocket.x, rocket.y, '#d7e6e8');
  const halfLength = 19;
  const halfWidth = 5;
  const z = .025;
  // Parallel edge lines and threshold bars make a clear landing strip around the ship.
  runway.add([-halfLength, -halfWidth, z], [halfLength, -halfWidth, z]);
  runway.add([-halfLength, halfWidth, z], [halfLength, halfWidth, z]);
  for (const x of [-halfLength, halfLength]) {
    for (let y = -halfWidth + .5; y <= halfWidth - .5; y += 1.1) {
      runway.add([x, y, z], [x, y + .55, z]);
    }
  }
  // Dashed centerline sections sit outside the rocket's footprint.
  for (const x of [-16, -13, -10, 10, 13, 16]) runway.add([x, 0, z], [x + 1.4, 0, z]);
  fixtures.push(runway);

  // A shorter cross runway gives the field a small-aircraft area away from the rocket.
  const crossRunway = fixture(rocket.x - 15, rocket.y + 1, '#c4d9df');
  const crossHalfLength = 17;
  const crossHalfWidth = 4;
  crossRunway.add([-crossHalfWidth, -crossHalfLength, z], [-crossHalfWidth, crossHalfLength, z]);
  crossRunway.add([crossHalfWidth, -crossHalfLength, z], [crossHalfWidth, crossHalfLength, z]);
  for (const y of [-crossHalfLength, crossHalfLength]) {
    for (let x = -crossHalfWidth + .4; x <= crossHalfWidth - .4; x += 1.2) {
      crossRunway.add([x, y, z], [x + .55, y, z]);
    }
  }
  for (const y of [-13, -9, -5, 5, 9, 13]) crossRunway.add([0, y, z], [0, y + 1.5, z]);
  fixtures.push(crossRunway);

  // A second side runway on the south side of the field for another vintage aircraft.
  const southRunwayX = rocket.x + 10;
  const southRunwayY = rocket.y + 22;
  const southRunway = fixture(southRunwayX, southRunwayY, '#c4d9df');
  southRunway.add([-4, -10, z], [-4, 10, z]);
  southRunway.add([4, -10, z], [4, 10, z]);
  for (const y of [-10, 10]) {
    for (let x = -3.4; x <= 2.4; x += 1.2) southRunway.add([x, y, z], [x + .6, y, z]);
  }
  for (const y of [-7, -3, 1, 5]) southRunway.add([0, y, z], [0, y + 1.4, z]);
  fixtures.push(southRunway);

  // Vintage biplane parked beside the cross runway, with nose pointed south.
  const plane = fixture(rocket.x - 24, rocket.y + 8, '#f0c36b');
  const bodyRings = [
    [-2.25, .08, .92], [-1.75, .25, .98], [-.85, .32, 1.02],
    [.45, .28, .98], [1.45, .19, .93], [2.05, .06, .9]
  ];
  for (const [y, w, h] of bodyRings) {
    plane.add([-w, y, h], [w, y, h]);
    plane.add([-w, y, h], [-w * .8, y, h + .13]);
    plane.add([w, y, h], [w * .8, y, h + .13]);
  }
  for (let i = 0; i < bodyRings.length - 1; i++) {
    const [ay, aw, ah] = bodyRings[i], [by, bw, bh] = bodyRings[i + 1];
    plane.add([-aw, ay, ah], [-bw, by, bh]);
    plane.add([aw, ay, ah], [bw, by, bh]);
    plane.add([-aw * .8, ay, ah + .13], [-bw * .8, by, bh + .13]);
    plane.add([aw * .8, ay, ah + .13], [bw * .8, by, bh + .13]);
  }
  plane.add([-3.5, -.45, 1.42], [3.5, -.45, 1.42], [3.15, .38, 1.42], [-3.15, .38, 1.42], [-3.5, -.45, 1.42]);
  plane.add([-3.05, .05, .72], [3.05, .05, .72], [2.75, .72, .72], [-2.75, .72, .72], [-3.05, .05, .72]);
  for (const side of [-1, 1]) {
    plane.add([side * .28, -.35, 1.36], [side * 2.65, .1, .76]);
    plane.add([side * 2.65, -.35, 1.36], [side * .28, .1, .76]);
  }
  plane.add([-1.25, 1.55, 1], [1.25, 1.55, 1], [1.05, 1.95, 1], [-1.05, 1.95, 1], [-1.25, 1.55, 1]);
  plane.add([0, 1.5, .98], [0, 2.02, 1.65], [0, 2.02, .98]);
  for (const side of [-1, 1]) {
    plane.add([side * .22, -.65, .83], [side * .62, -.55, .22]);
    const wheel = Array.from({ length: 9 }, (_, i) => {
      const a = i * Math.PI * 2 / 8;
      return [side * .62 + Math.cos(a) * .22, -.55, .22 + Math.sin(a) * .22];
    });
    plane.add(...wheel);
  }
  plane.add([-.72, -2.35, .95], [.72, -2.35, .95]);
  plane.add([0, -2.35, .23], [0, -2.35, 1.67]);
  fixtures.push(plane);

  // A second biplane rests on the southern side runway, facing north.
  const secondPlane = fixture(southRunwayX, southRunwayY, '#ea8f68');
  for (const [y, w, h] of bodyRings) {
    secondPlane.add([-w, y, h], [w, y, h]);
    secondPlane.add([-w, y, h], [-w * .8, y, h + .13]);
    secondPlane.add([w, y, h], [w * .8, y, h + .13]);
  }
  for (let i = 0; i < bodyRings.length - 1; i++) {
    const [ay, aw, ah] = bodyRings[i], [by, bw, bh] = bodyRings[i + 1];
    secondPlane.add([-aw, ay, ah], [-bw, by, bh]);
    secondPlane.add([aw, ay, ah], [bw, by, bh]);
    secondPlane.add([-aw * .8, ay, ah + .13], [-bw * .8, by, bh + .13]);
    secondPlane.add([aw * .8, ay, ah + .13], [bw * .8, by, bh + .13]);
  }
  secondPlane.add([-3.5, -.45, 1.42], [3.5, -.45, 1.42], [3.15, .38, 1.42], [-3.15, .38, 1.42], [-3.5, -.45, 1.42]);
  secondPlane.add([-3.05, .05, .72], [3.05, .05, .72], [2.75, .72, .72], [-2.75, .72, .72], [-3.05, .05, .72]);
  for (const side of [-1, 1]) {
    secondPlane.add([side * .28, -.35, 1.36], [side * 2.65, .1, .76]);
    secondPlane.add([side * 2.65, -.35, 1.36], [side * .28, .1, .76]);
    secondPlane.add([side * .22, -.65, .83], [side * .62, -.55, .22]);
    const wheel = Array.from({ length: 9 }, (_, i) => {
      const a = i * Math.PI * 2 / 8;
      return [side * .62 + Math.cos(a) * .22, -.55, .22 + Math.sin(a) * .22];
    });
    secondPlane.add(...wheel);
  }
  secondPlane.add([-1.25, 1.55, 1], [1.25, 1.55, 1], [1.05, 1.95, 1], [-1.05, 1.95, 1], [-1.25, 1.55, 1]);
  secondPlane.add([0, 1.5, .98], [0, 2.02, 1.65], [0, 2.02, .98]);
  secondPlane.add([-.72, -2.35, .95], [.72, -2.35, .95]);
  secondPlane.add([0, -2.35, .23], [0, -2.35, 1.67]);
  fixtures.push(secondPlane);

  // A hot air balloon rises south of the main rocket runway.
  const balloonX = rocket.x + 1;
  const balloonY = rocket.y + 34;
  const balloon = fixture(balloonX, balloonY, '#f2a45e');
  const envelopeRings = [
    { z: 3.1, r: .35 }, { z: 3.65, r: 1.25 }, { z: 4.55, r: 1.8 },
    { z: 5.55, r: 1.72 }, { z: 6.35, r: 1.25 }, { z: 6.8, r: .45 }
  ];
  for (const { z: ringZ, r } of envelopeRings) {
    const ring = Array.from({ length: 13 }, (_, i) => {
      const angle = i * Math.PI * 2 / 12;
      return [Math.cos(angle) * r, Math.sin(angle) * r, ringZ];
    });
    balloon.add(...ring);
  }
  for (let i = 0; i < envelopeRings.length - 1; i++) {
    const lower = envelopeRings[i], upper = envelopeRings[i + 1];
    for (let j = 0; j < 12; j++) {
      const angle = j * Math.PI / 6;
      balloon.add([Math.cos(angle) * lower.r, Math.sin(angle) * lower.r, lower.z],
        [Math.cos(angle) * upper.r, Math.sin(angle) * upper.r, upper.z]);
    }
  }
  // Alternating meridians add colorful balloon panels in the wireframe.
  const balloonPanels = fixture(balloonX, balloonY, '#f26e64');
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3;
    balloonPanels.add(...envelopeRings.map(({ z: ringZ, r }) => [Math.cos(angle) * r, Math.sin(angle) * r, ringZ]));
  }
  fixtures.push(balloon, balloonPanels);
  const basket = fixture(balloonX, balloonY, '#d7bd82');
  basket.add([-.48, -.4, 1.35], [.48, -.4, 1.35], [.48, .4, 1.35], [-.48, .4, 1.35], [-.48, -.4, 1.35]);
  basket.add([-.48, -.4, .55], [.48, -.4, .55], [.48, .4, .55], [-.48, .4, .55], [-.48, -.4, .55]);
  for (const x of [-.48, .48]) for (const y of [-.4, .4]) basket.add([x, y, .55], [x, y, 1.35]);
  for (const x of [-.38, .38]) for (const y of [-.3, .3]) basket.add([x, y, 1.35], [x * 1.3, y * 1.3, 3.15]);
  fixtures.push(basket);

  // Biggles in a flight cap and goggles, standing beside his biplane.
  const pilot = fixture(rocket.x - 18.5, rocket.y + 10, '#d9c59d');
  pilot.add([-.2, 0, .08], [-.2, 0, .7], [-.43, 0, .08], [-.2, 0, .08]);
  pilot.add([.2, 0, .08], [.2, 0, .7], [.43, 0, .08], [.2, 0, .08]);
  pilot.add([-.29, 0, .66], [-.29, 0, 1.18], [.29, 0, 1.18], [.29, 0, .66], [-.29, 0, .66]);
  pilot.add([-.28, 0, 1.08], [-.52, 0, .86], [-.54, 0, .62]);
  pilot.add([.28, 0, 1.08], [.52, 0, .86], [.54, 0, .62]);
  pilot.add([-.17, 0, 1.16], [-.17, 0, 1.54], [.17, 0, 1.54], [.17, 0, 1.16]);
  pilot.add([-.2, 0, 1.48], [-.18, 0, 1.67], [0, 0, 1.76], [.18, 0, 1.67], [.2, 0, 1.48]);
  pilot.add([-.32, 0, 1.52], [.32, 0, 1.52]);
  fixtures.push(pilot);
  const goggles = fixture(rocket.x - 18.5, rocket.y + 10, '#ffd66f');
  for (const side of [-1, 1]) {
    goggles.add([side * .18, -.025, 1.43], [side * .04, -.025, 1.43], [side * .04, -.025, 1.55], [side * .18, -.025, 1.55], [side * .18, -.025, 1.43]);
  }
  goggles.add([-.04, -.025, 1.49], [.04, -.025, 1.49]);
  fixtures.push(goggles);

  // A dedicated short landing strip and a small moored airship on the east side.
  const airshipX = rocket.x + 28;
  const airshipY = rocket.y + 10;
  const airshipStrip = fixture(airshipX, airshipY, '#b9d9e4');
  airshipStrip.add([-4, -15, z], [-4, 15, z]);
  airshipStrip.add([4, -15, z], [4, 15, z]);
  for (const y of [-15, 15]) {
    for (let x = -3.3; x <= 2.5; x += 1.1) airshipStrip.add([x, y, z], [x + .65, y, z]);
  }
  for (const y of [-11, -7, -3, 3, 7, 11]) airshipStrip.add([0, y, z], [0, y + 1.5, z]);
  fixtures.push(airshipStrip);

  // Elongated ring sections, tail fins and a suspended gondola make the zeppelin silhouette.
  const zeppelin = fixture(airshipX, airshipY, '#a8d8d1');
  const airshipRings = [
    [-6, .08, 5.75], [-4.8, .52, 6.1], [-3, .92, 6.35],
    [0, 1.12, 6.45], [3, .92, 6.35], [4.8, .52, 6.1], [6, .08, 5.75]
  ];
  for (const [y, radius, height] of airshipRings) {
    const ring = Array.from({ length: 9 }, (_, i) => {
      const angle = i * Math.PI * 2 / 8;
      return [Math.cos(angle) * radius, y, height + Math.sin(angle) * radius * .62];
    });
    zeppelin.add(...ring);
  }
  for (let i = 0; i < airshipRings.length - 1; i++) {
    const [y1, r1, h1] = airshipRings[i], [y2, r2, h2] = airshipRings[i + 1];
    for (let j = 0; j < 8; j++) {
      const angle = j * Math.PI / 4;
      zeppelin.add(
        [Math.cos(angle) * r1, y1, h1 + Math.sin(angle) * r1 * .62],
        [Math.cos(angle) * r2, y2, h2 + Math.sin(angle) * r2 * .62]
      );
    }
  }
  // Gondola, fins and short mooring ropes.
  zeppelin.add([-.55, -1.1, 5.25], [.55, -1.1, 5.25], [.55, 1.1, 5.25], [-.55, 1.1, 5.25], [-.55, -1.1, 5.25]);
  zeppelin.add([-.55, -1.1, 5.25], [-.4, -1.1, 4.82], [.4, -1.1, 4.82], [.55, -1.1, 5.25]);
  zeppelin.add([-.55, 1.1, 5.25], [-.4, 1.1, 4.82], [.4, 1.1, 4.82], [.55, 1.1, 5.25]);
  zeppelin.add([-.12, 5.1, 5.9], [-.12, 6.25, 6.35], [-.12, 7, 5.9], [-.12, 6.25, 5.5], [-.12, 5.1, 5.9]);
  zeppelin.add([.12, 5.1, 5.9], [.12, 6.25, 6.35], [.12, 7, 5.9], [.12, 6.25, 5.5], [.12, 5.1, 5.9]);
  zeppelin.add([0, -4.8, 5.95], [0, -5.5, 5.45], [0, -4.8, 5.55]);
  zeppelin.add([-.7, 0, 5.4], [-1.4, 0, .04]);
  zeppelin.add([.7, 0, 5.4], [1.4, 0, .04]);
  fixtures.push(zeppelin);

  // Bright rescue truck with cab, hose reel, lights and six wheel outlines.
  const fireTruck = fixture(rocket.x + 18.5, rocket.y + 10, '#ff806f');
  fireTruck.add([-1.7, -.72, .34], [1.65, -.72, .34], [1.65, .72, .34], [-1.7, .72, .34], [-1.7, -.72, .34]);
  fireTruck.add([-1.7, -.72, .34], [-1.7, -.72, 1.05], [-.35, -.72, 1.05], [-.35, -.72, .34]);
  fireTruck.add([-1.7, .72, .34], [-1.7, .72, 1.05], [-.35, .72, 1.05], [-.35, .72, .34]);
  fireTruck.add([-.35, -.72, .34], [-.35, -.72, 1.45], [.9, -.72, 1.45], [1.05, -.72, .34]);
  fireTruck.add([-.35, .72, .34], [-.35, .72, 1.45], [.9, .72, 1.45], [1.05, .72, .34]);
  fireTruck.add([-.35, -.72, 1.45], [-.35, .72, 1.45]);
  fireTruck.add([.9, -.72, 1.45], [.9, .72, 1.45]);
  fireTruck.add([1.65, -.62, .68], [1.95, -.62, .68], [1.95, .62, .68], [1.65, .62, .68]);
  // Hose reel on the rear body and a roof ladder.
  for (let side of [-1, 1]) {
    const reel = Array.from({ length: 9 }, (_, i) => {
      const a = i * Math.PI * 2 / 8;
      return [.72 + Math.cos(a) * .38, side * .735, .88 + Math.sin(a) * .38];
    });
    fireTruck.add(...reel);
  }
  fireTruck.add([-.2, -.35, 1.5], [1.35, -.35, 1.5]);
  fireTruck.add([-.2, -.2, 1.63], [1.35, -.2, 1.63]);
  for (let x = -.05; x <= 1.2; x += .3) fireTruck.add([x, -.35, 1.5], [x, -.2, 1.63]);
  fireTruck.add([-.95, -.74, 1.1], [-.55, -.74, 1.1], [-.55, -.74, 1.28], [-.95, -.74, 1.28], [-.95, -.74, 1.1]);
  for (const x of [-1.15, .25, 1.35]) {
    for (const side of [-1, 1]) {
      const wheel = Array.from({ length: 9 }, (_, i) => {
        const a = i * Math.PI * 2 / 8;
        return [x + Math.cos(a) * .26, side * .73, .27 + Math.sin(a) * .26];
      });
      fireTruck.add(...wheel);
    }
  }
  fixtures.push(fireTruck);

  // A tall pole and striped windsock mark the field's wind direction.
  const pole = fixture(rocket.x - 9, rocket.y - 3.5, '#b9d9e4');
  pole.add([0, 0, 0], [0, 0, 4.2]);
  pole.add([-.18, 0, 4.08], [.18, 0, 4.08]);
  fixtures.push(pole);
  const sockRed = fixture(rocket.x - 9, rocket.y - 3.5, '#ff8c72');
  sockRed.add([.12, 0, 4.02], [.85, 0, 3.72], [1.15, 0, 3.72]);
  sockRed.add([.12, 0, 4.02], [.85, 0, 4.32], [1.15, 0, 4.32]);
  sockRed.add([1.15, 0, 3.72], [1.15, 0, 4.32]);
  sockRed.add([.48, 0, 3.87], [.48, 0, 4.17]);
  sockRed.add([.84, 0, 3.72], [.84, 0, 4.32]);
  fixtures.push(sockRed);

  // Compact electric tow tractor with cab, chassis, bumpers and four wheel outlines.
  const tug = fixture(rocket.x + 8, rocket.y - 2.5);
  tug.add([-.9, -.48, .22], [.9, -.48, .22], [.9, .48, .22], [-.9, .48, .22], [-.9, -.48, .22]);
  tug.add([-.72, -.4, .55], [.42, -.4, .55], [.42, .4, .55], [-.72, .4, .55], [-.72, -.4, .55]);
  tug.add([-.72, -.4, .55], [-.48, -.4, 1.22], [.32, -.4, 1.22], [.42, -.4, .55]);
  tug.add([-.72, .4, .55], [-.48, .4, 1.22], [.32, .4, 1.22], [.42, .4, .55]);
  tug.add([-.48, -.4, 1.22], [-.48, .4, 1.22]);
  tug.add([.32, -.4, 1.22], [.32, .4, 1.22]);
  tug.add([.9, -.52, .32], [1.15, -.52, .32], [1.15, .52, .32], [.9, .52, .32]);
  for (const wheelX of [-.58, .62]) {
    for (const wheelY of [-.51, .51]) {
      const points = Array.from({ length: 9 }, (_, index) => {
        const angle = index * Math.PI * 2 / 8;
        return [wheelX + Math.cos(angle) * .2, wheelY, .24 + Math.sin(angle) * .2];
      });
      tug.add(...points);
    }
  }
  fixtures.push(tug);

  // Low two-bay baggage trailer parked beside the tractor.
  const cart = fixture(rocket.x + 11, rocket.y - 2.5, '#a9d8ca');
  cart.add([-.85, -.48, .38], [.85, -.48, .38], [.85, .48, .38], [-.85, .48, .38], [-.85, -.48, .38]);
  cart.add([-.85, -.48, .38], [-.85, -.48, .76], [-.05, -.48, .76], [-.05, -.48, .38]);
  cart.add([-.85, .48, .38], [-.85, .48, .76], [-.05, .48, .76], [-.05, .48, .38]);
  cart.add([.05, -.48, .38], [.85, -.48, .38], [.85, -.48, .76], [.05, -.48, .76], [.05, -.48, .38]);
  cart.add([.05, .48, .38], [.85, .48, .38], [.85, .48, .76], [.05, .48, .76], [.05, .48, .38]);
  cart.add([-.85, -.48, .38], [-1.05, -.48, .2], [-1.05, .48, .2], [-.85, .48, .38]);
  for (const wheelX of [-.55, .55]) {
    for (const wheelY of [-.5, .5]) {
      const points = Array.from({ length: 9 }, (_, index) => {
        const angle = index * Math.PI * 2 / 8;
        return [wheelX + Math.cos(angle) * .15, wheelY, .17 + Math.sin(angle) * .15];
      });
      cart.add(...points);
    }
  }
  fixtures.push(cart);

  // A blocky blue-and-red LEGO-inspired space cruiser, parked just east of the main strip.
  const cruiserX = rocket.x + 23;
  const cruiserY = rocket.y - 10;
  const cruiser = fixture(cruiserX, cruiserY, '#59a8ff');
  const hull = [
    [0, -3.35], [.62, -2.75], [1, -1.65], [1, 1.35], [.78, 2.25],
    [-.78, 2.25], [-1, 1.35], [-1, -1.65], [-.62, -2.75], [0, -3.35]
  ];
  cruiser.add(...hull.map(([x, y]) => [x, y, .42]));
  cruiser.add(...hull.map(([x, y]) => [x, y, 1.48]));
  for (let i = 0; i < hull.length - 1; i++) {
    const [x, y] = hull[i];
    cruiser.add([x, y, .42], [x, y, 1.48]);
  }
  // Broad angular wings and two block-built engine pods.
  cruiser.add([-.82, -.45, .72], [-3.6, .05, .72], [-3.25, 1.55, .72], [-.82, 1.05, .72], [-.82, -.45, .72]);
  cruiser.add([.82, -.45, .72], [3.6, .05, .72], [3.25, 1.55, .72], [.82, 1.05, .72], [.82, -.45, .72]);
  for (const side of [-1, 1]) {
    const x = side * 2.35;
    cruiser.add([x - .52, .35, .45], [x + .52, .35, .45], [x + .52, 2.35, .45], [x - .52, 2.35, .45], [x - .52, .35, .45]);
    cruiser.add([x - .52, .35, 1.05], [x + .52, .35, 1.05], [x + .52, 2.35, 1.05], [x - .52, 2.35, 1.05], [x - .52, .35, 1.05]);
    cruiser.add([x - .52, .35, .45], [x - .52, .35, 1.05]);
    cruiser.add([x + .52, .35, .45], [x + .52, .35, 1.05]);
    cruiser.add([x - .52, 2.35, .45], [x - .52, 2.35, 1.05]);
    cruiser.add([x + .52, 2.35, .45], [x + .52, 2.35, 1.05]);
  }
  // Raised stepped cockpit, a dorsal fin, and squared tail fins.
  cruiser.add([-.58, -1.85, 1.49], [.58, -1.85, 1.49], [.48, -.35, 1.49], [-.48, -.35, 1.49], [-.58, -1.85, 1.49]);
  cruiser.add([-.58, -1.85, 1.49], [-.42, -1.55, 2.02], [.42, -1.55, 2.02], [.58, -1.85, 1.49]);
  cruiser.add([-.42, -1.55, 2.02], [-.34, -.5, 2.02], [.34, -.5, 2.02], [.42, -1.55, 2.02]);
  cruiser.add([-.42, -.5, 2.02], [-.48, -.35, 1.49]);
  cruiser.add([.42, -.5, 2.02], [.48, -.35, 1.49]);
  cruiser.add([-.48, .95, 1.48], [-.42, 1.6, 2.15], [.42, 1.6, 2.15], [.48, .95, 1.48]);
  cruiser.add([-.42, 1.6, 2.15], [.42, 1.6, 2.15]);
  for (const side of [-1, 1]) {
    cruiser.add([side * .78, 1.35, 1.48], [side * 1.38, 2.12, 1.48], [side * 1.38, 2.12, 1.95], [side * .78, 1.35, 1.48]);
  }
  // LEGO-style raised studs along the top of the hull.
  for (const y of [-.05, .62, 1.28]) {
    for (const x of [-.52, 0, .52]) {
      cruiser.add([x - .13, y - .13, 1.5], [x + .13, y - .13, 1.5], [x + .13, y + .13, 1.5], [x - .13, y + .13, 1.5], [x - .13, y - .13, 1.5]);
      cruiser.add([x - .13, y - .13, 1.68], [x + .13, y - .13, 1.68], [x + .13, y + .13, 1.68], [x - .13, y + .13, 1.68], [x - .13, y - .13, 1.68]);
      for (const dx of [-.13, .13]) for (const dy of [-.13, .13]) cruiser.add([x + dx, y + dy, 1.5], [x + dx, y + dy, 1.68]);
    }
  }
  fixtures.push(cruiser);

  const cruiserAccents = fixture(cruiserX, cruiserY, '#ff6b62');
  cruiserAccents.add([-.94, .82, 1.49], [-.55, .82, 1.49], [-.55, 1.22, 1.49], [-.94, 1.22, 1.49], [-.94, .82, 1.49]);
  cruiserAccents.add([.55, .82, 1.49], [.94, .82, 1.49], [.94, 1.22, 1.49], [.55, 1.22, 1.49], [.55, .82, 1.49]);
  for (const side of [-1, 1]) {
    cruiserAccents.add([side * 2.35 - .3, 2.36, .66], [side * 2.35 + .3, 2.36, .66], [side * 2.35 + .3, 2.36, .9], [side * 2.35 - .3, 2.36, .9], [side * 2.35 - .3, 2.36, .66]);
  }
  fixtures.push(cruiserAccents);
  const cruiserCockpit = fixture(cruiserX, cruiserY, '#9cecff');
  cruiserCockpit.add([-.42, -1.56, 2.03], [.42, -1.56, 2.03], [.34, -.52, 2.03], [-.34, -.52, 2.03], [-.42, -1.56, 2.03]);
  fixtures.push(cruiserCockpit);
  const cruiserStuds = fixture(cruiserX, cruiserY, '#ffd85b');
  for (const y of [-.05, .62, 1.28]) {
    for (const x of [-.52, 0, .52]) {
      const stud = Array.from({ length: 9 }, (_, i) => {
        const angle = i * Math.PI * 2 / 8;
        return [x + Math.cos(angle) * .105, y + Math.sin(angle) * .105, 1.69];
      });
      cruiserStuds.add(...stud);
    }
  }
  fixtures.push(cruiserStuds);

  // A small LEGO-style spaceman in a helmet and life-support pack beside the ship.
  const spacemanX = rocket.x + 27.5;
  const spacemanY = rocket.y - 9;
  const spaceman = fixture(spacemanX, spacemanY, '#f1e8cf');
  spaceman.add([-.18, 0, .08], [-.18, 0, .58], [-.38, 0, .08], [-.18, 0, .08]);
  spaceman.add([.18, 0, .08], [.18, 0, .58], [.38, 0, .08], [.18, 0, .08]);
  spaceman.add([-.3, 0, .55], [-.3, 0, 1.02], [.3, 0, 1.02], [.3, 0, .55], [-.3, 0, .55]);
  spaceman.add([-.29, 0, .94], [-.55, 0, .72], [-.56, 0, .48]);
  spaceman.add([.29, 0, .94], [.55, 0, .72], [.56, 0, .48]);
  const helmet = Array.from({ length: 13 }, (_, i) => {
    const angle = i * Math.PI * 2 / 12;
    return [Math.cos(angle) * .31, 0, 1.28 + Math.sin(angle) * .31];
  });
  spaceman.add(...helmet);
  spaceman.add([-.28, 0, 1.18], [-.22, 0, 1.48], [0, 0, 1.6], [.22, 0, 1.48], [.28, 0, 1.18]);
  spaceman.add([-.34, 0, 1.17], [.34, 0, 1.17]);
  fixtures.push(spaceman);
  const spacemanColors = fixture(spacemanX, spacemanY, '#ffd85b');
  spacemanColors.add([-.23, -.035, 1.22], [.23, -.035, 1.22], [.2, -.035, 1.4], [-.2, -.035, 1.4], [-.23, -.035, 1.22]);
  fixtures.push(spacemanColors);
  const backpack = fixture(spacemanX, spacemanY, '#ff6b62');
  backpack.add([-.39, .02, .63], [-.39, .02, .98], [-.3, .02, 1.02], [-.3, .02, .59], [-.39, .02, .63]);
  backpack.add([.39, .02, .63], [.39, .02, .98], [.3, .02, 1.02], [.3, .02, .59], [.39, .02, .63]);
  backpack.add([-.39, .02, .98], [-.3, .02, 1.02]);
  backpack.add([.39, .02, .98], [.3, .02, 1.02]);
  fixtures.push(backpack);

  // Short side runway leading to the helicopter and the moon rocket beyond it.
  const sideRunwayX = rocket.x + 10;
  const sideRunwayY = rocket.y - 22;
  const sideRunway = fixture(sideRunwayX, sideRunwayY, '#c4d9df');
  sideRunway.add([-3, -10, z], [-3, 10, z]);
  sideRunway.add([3, -10, z], [3, 10, z]);
  for (const y of [-10, 10]) {
    for (let x = -2.5; x <= 1.5; x += 1) sideRunway.add([x, y, z], [x + .5, y, z]);
  }
  for (const y of [-7, -3, 1, 5]) sideRunway.add([0, y, z], [0, y + 1.4, z]);
  fixtures.push(sideRunway);

  const heliX = rocket.x + 19;
  const heliY = sideRunwayY;
  const helicopter = fixture(heliX, heliY, '#73d6b2');
  // Cabin, cockpit glazing outline, and a narrow tail boom.
  helicopter.add([-.58, -1.5, .82], [.58, -1.5, .82], [.78, -.72, .72], [.72, .92, .72], [.45, 1.45, .82], [-.45, 1.45, .82], [-.72, .92, .72], [-.78, -.72, .72], [-.58, -1.5, .82]);
  helicopter.add([-.58, -1.5, .82], [-.58, -1.5, 1.58], [.58, -1.5, 1.58], [.58, -1.5, .82]);
  helicopter.add([-.58, -1.5, 1.58], [-.78, -.72, 1.88], [.78, -.72, 1.88], [.58, -1.5, 1.58]);
  helicopter.add([-.78, -.72, 1.88], [-.72, .92, 1.58], [.72, .92, 1.58], [.78, -.72, 1.88]);
  helicopter.add([-.72, .92, 1.58], [-.45, 1.45, 1.45], [.45, 1.45, 1.45], [.72, .92, 1.58]);
  helicopter.add([-.58, -1.5, .82], [-.45, 1.45, .82]);
  helicopter.add([.58, -1.5, .82], [.45, 1.45, .82]);
  helicopter.add([0, 1.25, 1.12], [0, 4.15, 1.72], [.18, 4.15, 1.72], [.18, 1.25, 1.12]);
  // Landing skids and their supports.
  for (const side of [-1, 1]) {
    helicopter.add([side * .9, -1.3, .18], [side * .9, 1.55, .18]);
    helicopter.add([side * .6, -.72, .78], [side * .9, -.48, .18]);
    helicopter.add([side * .6, .88, .76], [side * .9, .48, .18]);
  }
  fixtures.push(helicopter);
  const helicopterRotor = fixture(heliX, heliY, '#ffd66f');
  const rotorRing = Array.from({ length: 17 }, (_, i) => {
    const angle = i * Math.PI * 2 / 16;
    return [Math.cos(angle) * 3.15, Math.sin(angle) * 3.15, 2.36];
  });
  helicopterRotor.add(...rotorRing);
  helicopterRotor.add([-3.05, -.22, 2.4], [3.05, .22, 2.4]);
  helicopterRotor.add([-3.05, .22, 2.4], [3.05, -.22, 2.4]);
  for (const side of [-1, 1]) helicopterRotor.add([side * .32, -.32, 2.32], [side * .32, .32, 2.32], [side * .32, .32, 2.56], [side * .32, -.32, 2.56], [side * .32, -.32, 2.32]);
  // Small tail rotor in a vertical plane.
  const tailRotor = Array.from({ length: 13 }, (_, i) => {
    const angle = i * Math.PI * 2 / 12;
    return [Math.cos(angle) * .62, 4.18, 1.72 + Math.sin(angle) * .62];
  });
  helicopterRotor.add(...tailRotor);
  helicopterRotor.add([-.5, 4.18, 1.72], [.5, 4.18, 1.72]);
  helicopterRotor.add([0, 4.18, 1.22], [0, 4.18, 2.22]);
  fixtures.push(helicopterRotor);

  // A white moon rocket on a launch pad, with fins, portholes and a service gantry.
  const moonX = rocket.x + 32;
  const moonY = sideRunwayY;
  const moonRocket = fixture(moonX, moonY, '#e5edf2');
  const rocketRings = [
    { z: .55, r: .62 }, { z: .95, r: .95 }, { z: 6.9, r: .95 }, { z: 7.55, r: .78 }, { z: 7.95, r: .56 }
  ];
  for (const ring of rocketRings) {
    const points = Array.from({ length: 9 }, (_, i) => {
      const angle = i * Math.PI * 2 / 8;
      return [Math.cos(angle) * ring.r, Math.sin(angle) * ring.r, ring.z];
    });
    moonRocket.add(...points);
  }
  for (let i = 0; i < rocketRings.length - 1; i++) {
    const lower = rocketRings[i], upper = rocketRings[i + 1];
    for (let j = 0; j < 8; j++) {
      const angle = j * Math.PI / 4;
      moonRocket.add(
        [Math.cos(angle) * lower.r, Math.sin(angle) * lower.r, lower.z],
        [Math.cos(angle) * upper.r, Math.sin(angle) * upper.r, upper.z]
      );
    }
  }
  for (let i = 0; i < 8; i++) {
    const angle = i * Math.PI / 4;
    moonRocket.add([Math.cos(angle) * .56, Math.sin(angle) * .56, 7.95], [0, 0, 10.1]);
  }
  // Broad fins at the base and a square launch pad.
  for (const side of [-1, 1]) {
    moonRocket.add([side * .75, -.48, 1.65], [side * 1.8, -.9, .2], [side * 1.8, .9, .2], [side * .75, .48, 1.65]);
    moonRocket.add([-.48, side * .75, 1.65], [-.9, side * 1.8, .2], [.9, side * 1.8, .2], [.48, side * .75, 1.65]);
  }
  moonRocket.add([-2.4, -2.4, .12], [2.4, -2.4, .12], [2.4, 2.4, .12], [-2.4, 2.4, .12], [-2.4, -2.4, .12]);
  // Service gantry with two decks and a boarding arm.
  moonRocket.add([1.65, -.8, .15], [1.65, -.8, 8.2], [1.65, .8, 8.2], [1.65, .8, .15]);
  moonRocket.add([1.65, -.8, .15], [1.65, -.8, 8.2]);
  moonRocket.add([1.65, .8, .15], [1.65, .8, 8.2]);
  for (const level of [2.4, 5.2, 7.7]) {
    moonRocket.add([1.65, -.8, level], [1.65, .8, level]);
    moonRocket.add([1.65, -.8, level], [.85, -.8, level]);
    moonRocket.add([1.65, .8, level], [.85, .8, level]);
  }
  for (let level = .5; level < 7.8; level += .7) moonRocket.add([1.65, -.8, level], [1.65, .8, level]);
  fixtures.push(moonRocket);
  const rocketDetails = fixture(moonX, moonY, '#58b9eb');
  for (const y of [-.44, .44]) {
    const window = Array.from({ length: 9 }, (_, i) => {
      const angle = i * Math.PI * 2 / 8;
      return [Math.cos(angle) * .27, y, 3.1 + Math.sin(angle) * .27];
    });
    rocketDetails.add(...window);
  }
  rocketDetails.add([-.94, -.12, 6.1], [.94, -.12, 6.1]);
  rocketDetails.add([-.94, .12, 6.1], [.94, .12, 6.1]);
  fixtures.push(rocketDetails);
  const ignition = fixture(moonX, moonY, '#ff9b48');
  ignition.add([-.48, -.34, .58], [-.22, -.34, .12], [0, -.34, .5], [.22, -.34, .12], [.48, -.34, .58]);
  ignition.add([-.2, .34, .58], [0, .34, .15], [.2, .34, .58]);
  fixtures.push(ignition);

  return fixtures;
}
