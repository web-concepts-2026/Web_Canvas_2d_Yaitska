const drawBtn = document.getElementById('draw-btn');
const eraseBtn = document.getElementById('erase-btn');
const stampBtn = document.getElementById('stamp-btn');
const undoBtn = document.getElementById('undo-btn');
const cleanBtn = document.getElementById('clean-btn');
const sizeSlider = document.getElementById('size-slider');
const colorPicker = document.getElementById('color-picker');
const canvas = document.getElementById('canvas');
const pen = canvas.getContext('2d');

let tool = "draw"
let isDrawing = false;
let history = [];

pen.fillStyle = '#ffffff';
pen.fillRect(0, 0, canvas.width, canvas.height);
Save();

function Save() {
    history.push(pen.getImageData(0,0, canvas.width, canvas.height));
}

undoBtn.onclick = function() {
    if (history.length > 1) {
        history.pop();
        pen.putImageData(history[history.length - 1], 0, 0);
    }
}

cleanBtn.onclick = function() {
    pen.fillStyle = '#ffffff';
    pen.fillRect(0, 0, canvas.width, canvas.height);
    Save();
}

function selectTool(newTool, btn) {
    tool = newTool;
    drawBtn.classList.remove('active');
    eraseBtn.classList.remove('active');
    stampBtn.classList.remove('active');
    btn.classList.add('active');
}

drawBtn.onclick = function() {selectTool('draw', drawBtn)};
eraseBtn.onclick = function() {selectTool('erase', eraseBtn)};
stampBtn.onclick = function() {selectTool('stamp', stampBtn)};

function drawStar(x,y){
    pen.fillStyle = colorPicker.value
    pen.font = '20px Arial';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText("*", x, y);
}

canvas.onmousedown = function (e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === 'stamp') {
        drawStar(x, y);
        Save();
        return;
    }
    isDrawing = true;
    pen.beginPath();
    pen.moveTo(x, y);
};

canvas.onmousemove = function (e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    pen.lineWidth = sizeSlider.value;
    pen.lineCap = 'round';
    pen.strokeStyle = tool === 'erase' ? '#ffffff' : colorPicker.value;

    pen.lineTo(x, y);
    pen.stroke();
};

canvas.onmouseup = function () {
    if (!isDrawing) return;
    isDrawing = false;
    Save();
};

// використовувала ші для багів та якщо щось не працювало