/* Классы .like-icon, .card__like-button, .card__icon-button и
   .button__text связывают скрипт с разметкой и анимациями. */
const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');
const textTimers = new WeakMap();

iconButtonArray.forEach((iconButton, index) => {
  iconButton.onclick = () =>
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index], iconButton);
});

likeButtonArray.forEach((button, index) => {
  button.onclick = () =>
    toggleIsLiked(likeHeartArray[index], button, iconButtonArray[index]);
});

function toggleIsLiked(heart, button, iconButton) {
  const isLiked = heart.classList.toggle('is-liked');
  iconButton.setAttribute('aria-pressed', String(isLiked));
  button.setAttribute('aria-pressed', String(isLiked));
  setButtonText(heart, button);
}

function setButtonText(heart, button) {
  clearTimeout(textTimers.get(button));
  textTimers.set(button, setTimeout(() => {
    button.querySelector('.button__text').textContent =
      heart.classList.contains('is-liked') ? 'Unlike' : 'Like';
  }, 500));
}
