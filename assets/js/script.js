const menuButton = document.querySelectorAll('.menu-button');
const screenOverlay = document.querySelector('.screen-overlay');
const themeButton = document.querySelector('.theme-button i');

// Toogle the navigation menu on screen overlay click
screenOverlay.addEventListener('click', () => {
  document.body.classList.toggle('sidebar-hidden');
});

// Toogle the navigation menu on menu button click
menuButton.forEach(button => {
  button.addEventListener('click', () => {
    document.body.classList.toggle('sidebar-hidden');
  });
});

// Toogle between light and dark themes
themeButton.addEventListener('click', () => {
  const isDarkTheme = document.body.classList.toggle('dark-theme');
  themeButton.classList.toggle('uil-sun', isDarkTheme);
  themeButton.classList.toggle('uil-moon', !isDarkTheme);
});

// Set the initial theme based on user preference
if (localStorage.getItem('dark-theme') === 'enabled') {
  document.body.classList.add('dark-theme');
  themeButton.classList.replace('uil-moon', 'uil-sun');
} else {
  themeButton.classList.replace('uil-sun', 'uil-moon');
}