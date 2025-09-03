document.querySelector('.theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDarkMode = document.body.classList.contains('dark-mode');
  document.querySelector('.fa-sun').style.display = isDarkMode ? 'none' : 'inline';
  document.querySelector('.fa-moon').style.display = isDarkMode ? 'inline' : 'none';
});