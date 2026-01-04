function openMenu() {
  document.getElementById('menu').style.display = 'flex';
}

function closeMenu() {
  document.getElementById('menu').style.display = 'none';
}

document.addEventListener('DOMContentLoaded', () => {
  const listItems = document.querySelectorAll('.list-item');
  const detailBoxes = document.querySelectorAll('.bouquet-detail');

  listItems.forEach(item => {
    item.addEventListener('click', () => {
      console.log("Tombol diklik!"); // Cek di console F12
      const targetId = item.getAttribute('data-target');

      detailBoxes.forEach(box => {
        box.style.display = 'none';
      });

      const selectedDetail = document.getElementById(targetId);
      if (selectedDetail) {
        selectedDetail.style.display = 'block';
        selectedDetail.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
});