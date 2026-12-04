// Simplified accurate continental polygons [lng, lat] for 3D dotted Earth globe rendering
// Includes dedicated high-resolution India coastline polygon for crisp national highlight.

export const CONTINENT_POLYGONS: [number, number][][] = [
  // North America
  [
    [-168, 65], [-160, 71], [-140, 70], [-125, 71], [-100, 72], [-82, 68],
    [-64, 60], [-55, 52], [-66, 44], [-74, 40], [-81, 30], [-82, 25],
    [-90, 29], [-97, 26], [-96, 19], [-88, 21], [-83, 10], [-78, 8],
    [-86, 11], [-93, 15], [-105, 20], [-110, 24], [-117, 32], [-124, 41],
    [-125, 49], [-136, 58], [-152, 60], [-165, 55], [-168, 65],
  ],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -14],
    [-40, -22], [-48, -28], [-54, -34], [-63, -40], [-67, -50], [-70, -55],
    [-75, -52], [-73, -40], [-71, -30], [-70, -18], [-77, -12], [-81, -5],
    [-79, 2], [-78, 9],
  ],
  // Europe
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 58],
    [5, 61], [15, 69], [28, 71], [42, 67], [58, 68], [60, 56], [48, 46],
    [40, 44], [29, 41], [23, 38], [18, 40], [12, 44], [9, 40], [3, 42],
    [-5, 36], [-9, 37],
  ],
  // Africa
  [
    [-17, 15], [-13, 28], [-6, 36], [10, 37], [15, 32], [25, 32], [32, 31],
    [38, 22], [43, 12], [51, 12], [48, 4], [41, -2], [40, -11], [35, -20],
    [32, -28], [26, -34], [18, -34], [14, -22], [12, -12], [9, -2], [9, 4],
    [2, 6], [-8, 5], [-15, 11], [-17, 15],
  ],
  // Asia (Mainland excluding India detail, plus SE Asia & Japan)
  [
    [28, 41], [40, 43], [50, 40], [56, 26], [60, 25], [68, 23], [77, 8],
    [82, 16], [89, 22], [96, 16], [100, 13], [103, 2], [104, 10], [109, 13],
    [108, 21], [118, 25], [122, 31], [120, 39], [129, 35], [131, 43],
    [141, 52], [160, 60], [176, 66], [160, 70], [130, 72], [100, 76],
    [70, 72], [60, 68], [58, 55], [48, 46], [38, 44], [28, 41],
  ],
  // Japan
  [
    [130, 31], [136, 34], [141, 38], [145, 44], [140, 42], [135, 36], [130, 31],
  ],
  // Indonesia / Maritime SE Asia
  [
    [96, 5], [105, -6], [114, -8], [118, -3], [116, 4], [105, 0], [96, 5],
  ],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [137, -15], [142, -11], [146, -18],
    [153, -26], [150, -37], [141, -38], [135, -34], [125, -34], [115, -34],
    [113, -26], [114, -22],
  ],
];

// High-precision India boundary polygon [lng, lat]
export const INDIA_POLYGON: [number, number][] = [
  [68.2, 23.7], [70.5, 24.5], [71.0, 27.0], [74.0, 31.2], [74.8, 34.0],
  [77.5, 35.4], [79.5, 32.5], [81.0, 30.2], [84.5, 27.6], [88.2, 27.8],
  [92.0, 27.8], [96.5, 28.2], [95.2, 25.2], [93.2, 22.8], [91.5, 24.0],
  [89.0, 22.0], [87.5, 21.5], [84.8, 19.2], [82.2, 16.8], [80.2, 13.0],
  [79.8, 10.2], [77.5, 8.1], [76.2, 9.8], [74.8, 14.2], [72.8, 19.0],
  [72.2, 21.6], [69.2, 22.4], [68.2, 23.7],
];

export function pointInPolygon(lng: number, lat: number, polygon: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0];
    const yi = polygon[i][1];
    const xj = polygon[j][0];
    const yj = polygon[j][1];
    const intersect =
      yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export function latLngToVec3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  return [x, y, z];
}
