// Tab Switching
const tabs = document.querySelectorAll('.tab');
const tools = document.querySelectorAll('.tool');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const target = tab.dataset.tool;
        tools.forEach(tool => {
            tool.classList.remove('active');
            if (tool.id === target) tool.classList.add('active');
        });
    });
});

// Basic Calculator
const display = document.getElementById('calcDisplay');
let expr = '';
document.querySelectorAll('#calc .grid-buttons button').forEach(btn => {
    btn.addEventListener('click', () => {
        const val = btn.textContent;
        if (val === 'C') {
            expr = '';
            display.value = '';
        } else if (val === '=') {
            try {
                display.value = eval(expr.replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-'));
                expr = display.value;
            } catch {
                display.value = 'Erreur';
                expr = '';
            }
        } else {
            expr += val;
            display.value = expr;
        }
    });
});

// Percentage Converter
document.getElementById('percentBtn').addEventListener('click', () => {
    const val = parseFloat(document.getElementById('percentInput').value);
    const result = document.getElementById('percentResult');
    if (isNaN(val)) result.textContent = 'Entrée invalide';
    else result.textContent = `${val} % = ${(val / 100).toFixed(2)}`;
});

// Time-to-Decimal Converter
document.getElementById('timeBtn').addEventListener('click', () => {
    const val = document.getElementById('timeInput').value;
    const result = document.getElementById('timeResult');
    const parts = val.split(':');
    if (parts.length !== 2) { result.textContent = 'Format invalide'; return; }
    const hours = parseInt(parts[0], 10);
    const minutes = parseInt(parts[1], 10);
    if (isNaN(hours) || isNaN(minutes)) { result.textContent = 'Format invalide'; return; }
    result.textContent = `≈ ${(hours + minutes / 60).toFixed(2)} heures`;
});