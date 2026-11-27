const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const drawBtn = document.getElementById('draw-btn');
const eraseBtn = document.getElementById('erase-btn');
const stampBtn = document.getElementById('stamp-btn');
const undoBtn = document.getElementById('undo-btn');
const cleanBtn = document.getElementById('clean-btn');
const sizeSlider = document.getElementById('size-slider');
const colorPicker = document.getElementById('color-picker');

let tool = "draw"
let isDrawing = false;
let history = [];

ctx.fillStyle = '#ffffff';
ctx.fillRect(0, 0, canvas.width, canvas.height);
saveState();

function saveState() {
    history.push(ctx.getImageData(0,0, canvas.width, canvas.height));
}

undoBtn.onclick = function() {
    if (history.length > 1) {
        history.pop();
        ctx.putImageData(history[history.length - 1], 0, 0);
    }
}

cleanBtn.onclick = function() {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveState();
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
    ctx.fillStyle = colorPicker.value
    ctx.font = '20px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText("*", x, y);
}

canvas.onmousedown = function (e) {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === 'stamp') {
        drawStar(x, y);
        saveState();
        return;
    }
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
};

canvas.onmousemove = function (e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineWidth = sizeSlider.value;
    ctx.lineCap = 'round';
    ctx.strokeStyle = tool === 'erase' ? '#ffffff' : colorPicker.value;

    ctx.lineTo(x, y);
    ctx.stroke();
};

canvas.onmouseup = function () {
    if (!isDrawing) return;
    isDrawing = false;
    saveState();
};