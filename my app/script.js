const fileInput = document.getElementById('fileInput');
const img = document.getElementById('userPhoto');
const placeholder = document.getElementById('placeholder');

const saved = localStorage.getItem('userPhoto');
if (saved) {
  img.src = saved;
  img.style.display = 'block';
  placeholder.style.display = 'none';
}

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    img.style.display = 'block';
    placeholder.style.display = 'none';
    localStorage.setItem('userPhoto', reader.result);
  };
  reader.readAsDataURL(file);
});
