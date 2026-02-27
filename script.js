// ===== TABS =====
const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {

    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));

    tab.classList.add('active');

    const target = document.getElementById(
      tab.getAttribute('data-tab')
    );

    target.classList.add('active');
  });
});


// ===== MODAL =====
const openModal = document.getElementById('openModal');
const modalOverlay = document.getElementById('modalOverlay');
const closeModal = document.getElementById('closeModal');

openModal.addEventListener('click', () => {
  modalOverlay.classList.add('active');
});

closeModal.addEventListener('click', () => {
  modalOverlay.classList.remove('active');
});

modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove('active');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modalOverlay.classList.remove('active');
  }
});


// ===== COPIAR CONTATO =====
const copyButtons = document.querySelectorAll('.copy-btn');

copyButtons.forEach(button => {
  button.addEventListener('click', async () => {

    const targetId = button.getAttribute('data-copy');
    const text = document.getElementById(targetId).textContent;

    try {
      await navigator.clipboard.writeText(text);

      button.textContent = "Copiado!";
      button.classList.add('copied');

      setTimeout(() => {
        button.textContent = "Copiar";
        button.classList.remove('copied');
      }, 2000);

    } catch (err) {
      console.error("Erro ao copiar:", err);
    }
  });
});

