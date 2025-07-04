let board = JXG.JSXGraph.initBoard('jxgbox', {
  boundingbox: [-5, 5, 5, -5],
  axis: true,
  showCopyright: false,
  showNavigation: false,
  pan: { enabled: true },
  zoom: { enabled: true }
});

// Example: Interactive triangle
let A = board.create('point', [-2, 0], { name: 'A', size: 4 });
let B = board.create('point', [2, 0], { name: 'B', size: 4 });
let C = board.create('point', [0, 3], { name: 'C', size: 4 });
let triangle = board.create('polygon', [A, B, C], { borders: { strokeColor: '#007bff' } });

function resetBoard() {
  board.removeObject(triangle);
  board.removeObject(A);
  board.removeObject(B);
  board.removeObject(C);
  board = JXG.JSXGraph.freeBoard(board);
  location.reload(); // reload to reinitialize
}
