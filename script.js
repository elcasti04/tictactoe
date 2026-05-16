const game = document.getElementById('game');
let start = document.getElementById('startBtn');
let player1 = true;
let inicio = false;

let map = [
	[0, 0, 0],
	[0, 0, 0],
	[0, 0, 0],
];

const alertOverlay = document.getElementById('customAlert');
const alertMessage = document.getElementById('alertMessage');
const alertCloseBtn = document.getElementById('alertCloseBtn');

function showAlert(message) {
	alertMessage.textContent = message;
	alertOverlay.classList.add('show');
}

function hideAlert() {
	alertOverlay.classList.remove('show');
	resetGame();
}

alertCloseBtn.addEventListener('click', hideAlert);
alertOverlay.addEventListener('click', (event) => {
	if (event.target === alertOverlay) {
		hideAlert();
	}
});

start.addEventListener('click', () => {
	inicio = true;
	if (inicio) {
		game.innerHTML = '';
		map.forEach((row, y) => {
			row.forEach((cell, x) => {
				const cellElement = document.createElement('div');
				cellElement.classList.add('cell');
				cellElement.dataset.x = x;
				cellElement.dataset.y = y;
				game.appendChild(cellElement);
				cellElement.addEventListener('click', () => {
					if (cellElement.textContent !== '') return;
					if (player1) {
						cellElement.textContent = 'X';
						map[y][x] = 1;
						cellElement.style.color = 'red';
					} else {
						cellElement.textContent = 'O';
						map[y][x] = 2;
					}
					checkWinner();
					player1 = !player1;
				});
			});
		});
	} else {
		game.innerHTML =
			'<h1>Tricki</h1><p>Presiona "START" para iniciar</p><button id="startBtn">START</button> <br>';
	}
});

function resetGame() {
	game.innerHTML = '';

	map = [
		[0, 0, 0],
		[0, 0, 0],
		[0, 0, 0],
	];
	player1 = true;
}
function checkWinner() {
	let winner = null;

	for (let i = 0; i < 3; i++) {
		if (map[i][0] !== 0 && map[i][0] === map[i][1] && map[i][1] === map[i][2]) {
			winner = map[i][0];
			break;
		}
		if (map[0][i] !== 0 && map[0][i] === map[1][i] && map[1][i] === map[2][i]) {
			winner = map[0][i];
			break;
		}
	}

	if (!winner) {
		if (map[0][0] !== 0 && map[0][0] === map[1][1] && map[1][1] === map[2][2]) {
			winner = map[0][0];
		}
		if (
			!winner &&
			map[0][2] !== 0 &&
			map[0][2] === map[1][1] &&
			map[1][1] === map[2][0]
		) {
			winner = map[0][2];
		}
	}

	if (winner) {
		showAlert('Ganó ' + (winner === 1 ? 'X' : 'O'));
		return;
	}

	const hasEmptyCell = map.some((row) => row.some((cell) => cell === 0));
	if (!hasEmptyCell) {
		showAlert('Empate');
	}
}
