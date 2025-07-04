let board = JXG.JSXGraph.initBoard('jxgbox', {
  boundingbox: [-10, 10, 10, -10],
  axis: true,
  showCopyright: false,
  showNavigation: false,
  pan: { enabled: true },
  zoom: { enabled: true }
});

// --- Points
let A = board.create('point', [-4, 0], { name: 'A', size: 4 });
let B = board.create('point', [4, 0], { name: 'B', size: 4 });
let C = board.create('point', [0, 5], { name: 'C', size: 4 });
let D = board.create('point', [2, 2], { name: 'D', size: 4 });

// --- Triangle
let triangle = board.create('polygon', [A, B, C], {
  borders: { strokeColor: '#007bff' },
  vertices: { visible: false }
});

// --- Angle (∠CAB)
let angle = board.create('angle', [C, A, B], {
  name: '∠CAB',
  type: 'sector',
  radius: 1,
  strokeColor: 'green'
});

// --- Circle passing through A and centered at D
let circle = board.create('circle', [D, A], {
  strokeColor: '#dd1144'
});

// --- Midpoint of AB
let M = board.create('midpoint', [A, B], {
  name: 'M',
  size: 3,
  color: 'purple'
});

// --- Perpendicular bisector of AB
let perpBisector = board.create('perpendicularBisector', [A, B], {
  dash: 2,
  strokeColor: '#888'
});

// --- Line parallel to AB passing through C
let parallelLine = board.create('parallel', [A, B, C], {
  strokeColor: 'orange'
});

// --- Perpendicular to AB from C
let perpendicularLine = board.create('perpendicular', [A, B, C], {
  dash: 1,
  strokeColor: '#44cc00'
});

// --- Distance label AB
let distanceAB = board.create('text', [1, -2, () => {
  return `|AB| = ${A.Dist(B).toFixed(2)}`;
}], { anchorX: 'middle', anchorY: 'middle' });

// --- Area of triangle
let triangleAreaLabel = board.create('text', [-8, 8, () => {
  return `Area(△ABC) = ${triangle.Area().toFixed(2)}`;
}], { fixed: true });

// --- Reset function
function resetBoard() {
  board = JXG.JSXGraph.freeBoard(board);
  location.reload(); // reload to restore everything
}
