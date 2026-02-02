// DOM Elements
const preview = document.getElementById('preview');
const color1 = document.getElementById('color1');
const color2 = document.getElementById('color2');
const color1Text = document.getElementById('color1Text');
const color2Text = document.getElementById('color2Text');
const direction = document.getElementById('direction');
const radialShape = document.getElementById('radialShape');
const cssCode = document.getElementById('cssCode');
const copyBtn = document.getElementById('copyBtn');
const randomBtn = document.getElementById('randomBtn');
const gradientTypeRadios = document.querySelectorAll('input[name="gradientType"]');
const directionGroup = document.getElementById('directionGroup');
const radialShapeGroup = document.getElementById('radialShapeGroup');

// State
let currentGradientType = 'linear';

// Initialize
function init() {
    updateGradient();
    attachEventListeners();
}

// Event Listeners
function attachEventListeners() {
    color1.addEventListener('input', handleColorChange);
    color2.addEventListener('input', handleColorChange);
    direction.addEventListener('change', updateGradient);
    radialShape.addEventListener('change', updateGradient);

    gradientTypeRadios.forEach(radio => {
        radio.addEventListener('change', handleGradientTypeChange);
    });

    copyBtn.addEventListener('click', copyToClipboard);
    randomBtn.addEventListener('click', generateRandomGradient);
}

// Handle color changes
function handleColorChange(e) {
    const colorValue = e.target.value;
    const textInput = e.target.id === 'color1' ? color1Text : color2Text;
    textInput.value = colorValue;
    updateGradient();
}

// Handle gradient type change
function handleGradientTypeChange(e) {
    currentGradientType = e.target.value;

    if (currentGradientType === 'linear') {
        directionGroup.style.display = 'flex';
        radialShapeGroup.style.display = 'none';
    } else {
        directionGroup.style.display = 'none';
        radialShapeGroup.style.display = 'flex';
    }

    updateGradient();
}

// Update gradient preview and CSS code
function updateGradient() {
    const color1Value = color1.value;
    const color2Value = color2.value;
    let gradientCSS;

    if (currentGradientType === 'linear') {
        const directionValue = direction.value;
        gradientCSS = `linear-gradient(${directionValue}, ${color1Value}, ${color2Value})`;
    } else {
        const shapeValue = radialShape.value;
        gradientCSS = `radial-gradient(${shapeValue}, ${color1Value}, ${color2Value})`;
    }

    preview.style.background = gradientCSS;

    // Update CSS code display
    const formattedCSS = `background: ${gradientCSS};`;
    cssCode.textContent = formattedCSS;
}

// Copy CSS to clipboard
async function copyToClipboard() {
    const textToCopy = cssCode.textContent;

    try {
        await navigator.clipboard.writeText(textToCopy);
        showCopyNotification();
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();

        try {
            document.execCommand('copy');
            showCopyNotification();
        } catch (err) {
            alert('Failed to copy CSS code');
        }

        document.body.removeChild(textArea);
    }
}

// Show copy notification
function showCopyNotification() {
    const notification = document.createElement('div');
    notification.className = 'copied-notification';
    notification.textContent = 'CSS code copied to clipboard!';
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Generate random gradient
function generateRandomGradient() {
    const randomColor1 = getRandomColor();
    const randomColor2 = getRandomColor();

    color1.value = randomColor1;
    color2.value = randomColor2;
    color1Text.value = randomColor1;
    color2Text.value = randomColor2;

    // Random gradient type
    const randomType = Math.random() > 0.5 ? 'linear' : 'radial';
    document.querySelector(`input[value="${randomType}"]`).checked = true;
    currentGradientType = randomType;

    if (randomType === 'linear') {
        // Random direction
        const directions = Array.from(direction.options).map(opt => opt.value);
        const randomDirection = directions[Math.floor(Math.random() * directions.length)];
        direction.value = randomDirection;
        directionGroup.style.display = 'flex';
        radialShapeGroup.style.display = 'none';
    } else {
        // Random shape
        const shapes = ['circle', 'ellipse'];
        radialShape.value = shapes[Math.floor(Math.random() * shapes.length)];
        directionGroup.style.display = 'none';
        radialShapeGroup.style.display = 'flex';
    }

    updateGradient();
}

// Generate random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// Initialize app
init();
