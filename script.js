let board;
let moveCount = 0;
let angleObj, A, B, C, triangle;

function initBoard() {
  board = JXG.JSXGraph.initBoard('studentBoard', {
    boundingbox: [-10, 10, 10, -10],
    axis: true,
    showCopyright: false,
    showNavigation: false,
    pan: { enabled: true },
    zoom: { enabled: true }
  });

  // Points
  A = board.create('point', [-4, 0], { name: 'A', size: 4 });
  B = board.create('point', [4, 0], { name: 'B', size: 4 });
  C = board.create('point', [0, 5], { name: 'C', size: 4 });

  triangle = board.create('polygon', [A, B, C], {
    borders: { strokeColor: '#007bff' },
    vertices: { visible: false }
  });

  angleObj = board.create('angle', [C, A, B], {
    name: '∠CAB',
    type: 'sector',
    radius: 1,
    strokeColor: 'green'
  });

  // Update dashboard whenever points move
  [A, B, C].forEach(p => {
    p.on('drag', () => {
      moveCount++;
      updateDashboard();
      saveState();
    });
  });

  // Load from saved state
  loadState();
  updateDashboard();
}

function updateDashboard() {
  if (document.getElementById("userRole").value === "teacher") {
    const angleDeg = angleObj.Value() * (180 / Math.PI);
    const distAB = A.Dist(B);
    const area = triangle.Area();

    document.getElementById("angleInfo").innerText = `Angle ∠CAB: ${angleDeg.toFixed(2)}°`;
    document.getElementById("distanceInfo").innerText = `Distance AB: ${distAB.toFixed(2)}`;
    document.getElementById("areaInfo").innerText = `Area △ABC: ${area.toFixed(2)}`;
    document.getElementById("moveCounter").innerText = `Moves: ${moveCount}`;
  }
}

function switchUser() {
  const role = document.getElementById("userRole").value;
  document.getElementById("teacherDashboard").style.display = role === "teacher" ? "block" : "none";
  updateDashboard();
}

function resetBoard() {
  localStorage.removeItem('geometryState');
  moveCount = 0;
  JXG.JSXGraph.freeBoard(board);
  initBoard();
}

function saveState() {
  const state = {
    A: A.coords.usrCoords,
    B: B.coords.usrCoords,
    C: C.coords.usrCoords,
    moves: moveCount
  };
  localStorage.setItem('geometryState', JSON.stringify(state));
}

function loadState() {
  const state = JSON.parse(localStorage.getItem('geometryState'));
  if (state) {
    A.moveTo([state.A[1], state.A[2]]);
    B.moveTo([state.B[1], state.B[2]]);
    C.moveTo([state.C[1], state.C[2]]);
    moveCount = state.moves || 0;
  }
}

// Initialize app
initBoard();
