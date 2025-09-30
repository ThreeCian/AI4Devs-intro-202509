// script.js
// Lógica para invertir texto en tiempo real y copiar al portapapeles.

function reverseString(str) {
  return Array.from(str).reverse().join('');
}

const form = document.getElementById('reverse-form');
const input = document.getElementById('source');
const resultEl = document.getElementById('result');
const copyBtn = document.getElementById('btn-copy');
const reverseBtn = document.getElementById('btn-reverse');

// Evitar envíos del formulario (no es necesario)
form.addEventListener('submit', (e) => e.preventDefault());

function updateUI() {
  const value = input.value ?? '';
  const reversed = reverseString(value);
  resultEl.textContent = reversed;

  // Mostrar/ocultar botón Reverse solo si hay más de 3 letras (caracteres no espaciales)
  const count = (value.replace(/\s/g, '')).length;
  if (count > 3) {
    reverseBtn.classList.remove('hidden');
  } else {
    reverseBtn.classList.add('hidden');
  }
}

// Actualizar en tiempo real mientras escribe
input.addEventListener('input', updateUI);

// El botón Reverse existe pero no es requerido; al pulsarlo, forzamos una actualización manual
reverseBtn.addEventListener('click', updateUI);

// Inicializar estado al cargar
updateUI();

copyBtn.addEventListener('click', async () => {
  const text = resultEl.textContent || '';
  if (!text) {
    copyBtn.textContent = 'Nada para copiar';
    setTimeout(() => (copyBtn.textContent = 'Copy 📋'), 1200);
    return;
  }
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    copyBtn.textContent = 'Copiado ✓';
    setTimeout(() => (copyBtn.textContent = 'Copy 📋'), 1200);
  } catch (err) {
    console.error('No se pudo copiar:', err);
    copyBtn.textContent = 'Error al copiar';
    setTimeout(() => (copyBtn.textContent = 'Copy 📋'), 1500);
  }
});
