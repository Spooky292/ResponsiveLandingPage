// Форма входа
const button = document.querySelector('.button-entrance');
const form = document.querySelector('#popup__closed');
const popup = document.querySelector('.popup');

if (button && form && popup) {
  button.addEventListener('click', () => {
    form.classList.add('open');
    popup.classList.add('popup_open');
  });
}

// Play, Pause
document.querySelector('.block-eliment__play_button_earlier').addEventListener('click', function (e) {
  e.target.closest('.block-eliment__play_button_earlier').classList.toggle('block-eliment__play_button_earlier--toggle');
})

document.querySelector('.block-eliment__play_button_now').addEventListener('click', function (e) {
  e.target.closest('.block-eliment__play_button_now').classList.toggle('block-eliment__play_button_now--toggle');
})

document.querySelectorAll('.podcast-enable_common').forEach(function (btn) {
  btn.addEventListener('click', function (e) {
    e.currentTarget.classList.toggle('podcast-enable_common--toggle');
  });
});

document.querySelector('.button-individual1').addEventListener('click', function (e) {
  e.target.closest('.button-individual1').classList.toggle('button-individual1--toggle');
})

document.querySelector('.button-individual2').addEventListener('click', function (e) {
  e.target.closest('.button-individual2').classList.toggle('button-individual2--toggle');
})

document.querySelector('.button-individual3').addEventListener('click', function (e) {
  e.target.closest('.button-individual3').classList.toggle('button-individual3--toggle');
})

document.querySelector('.button-individual4').addEventListener('click', function (e) {
  e.target.closest('.button-individual4').classList.toggle('button-individual4--toggle');
})

document.querySelector('.button-individual5').addEventListener('click', function (e) {
  e.target.closest('.button-individual5').classList.toggle('button-individual5--toggle');
})

document.querySelector('.button-individual6').addEventListener('click', function (e) {
  e.target.closest('.button-individual6').classList.toggle('button-individual6--toggle');
})

document.querySelector('.button-individual7').addEventListener('click', function (e) {
  e.target.closest('.button-individual7').classList.toggle('button-individual7--toggle');
})

document.querySelector('.button-individual8').addEventListener('click', function (e) {
  e.target.closest('.button-individual8').classList.toggle('button-individual8--toggle');
})

document.querySelector('.button-individual9').addEventListener('click', function (e) {
  e.target.closest('.button-individual9').classList.toggle('button-individual9--toggle');
})

document.querySelector('.button-individual10').addEventListener('click', function (e) {
  e.target.closest('.button-individual10').classList.toggle('button-individual10--toggle');
})

document.querySelector('.button-individual11').addEventListener('click', function (e) {
  e.target.closest('.button-individual11').classList.toggle('button-individual11--toggle');
})

// Бургер меню
$(document).ready(function () {
  $('.menu-burger').click(function () {
    $('.menu-burger').toggleClass('open-menu');
    $('.nav').toggleClass('open-menu');
    $('body').toggleClass('fixed-page');
  });
});

// Бургер меню №2
$(document).ready(function () {
  $('.menu-burger-two').click(function () {
    $('.menu-burger-two').toggleClass('open-menu__two');
    $('.header-two__nav-two').toggleClass('open-menu__two');
    $('body').toggleClass('fixed-page');
    const spoilerInput = document.querySelector('.spoiler__input');
    const spoilerBtn = document.querySelector('.spoiler__label__open__closed__button');
    if (spoilerInput && spoilerInput.checked) {
      spoilerInput.checked = false;
      if (spoilerBtn) spoilerBtn.classList.remove('spoiler__label__open__closed__button--toggle');
    }
  });
});

// Closed, Open
document.querySelector('.spoiler__label__open__closed__button').addEventListener('click', function (e) {
  e.target.closest('.spoiler__label__open__closed__button').classList.toggle('spoiler__label__open__closed__button--toggle');
})

// Показать ещё карточки
$(function () {
  var $cards = $('#podcasts-cards').find('.podcasts-item_card'),
    cardsRange = 8;
  $cards.slice(cardsRange).addClass('podcasts-item_card--hidden');

  $('#podcasts__show-cards__button').click(function () {
    $cards.slice(cardsRange).toggleClass('podcasts-item_card--hidden');
  });
});

// Селект
const element = document.querySelector('select');
const choices = new Choices(element, {
  searchEnabled: false,
  shouldSort: false,
  placeholderValue: '',
  itemSelectText: '',
});

// Accordion
document.querySelectorAll('#guests [tabindex]').forEach(function (el) {
  el.removeAttribute('tabindex');
});
document.querySelectorAll('#guests .guests-name').forEach(function (el) {
  el.setAttribute('tabindex', '0');
})

new Accordion('.accordion', {
  openOnInit: [0],
  duration: 300
});

$(document).ready(function () {
  var $defaultGuest = $('#link6').prev('.guests-name');
  $defaultGuest.addClass('guests-name--active');
  $('#link6').show();

  $('.guests-name').click(function (e) {
    e.preventDefault();
    $('.guests-name').removeClass('guests-name--active');
    $(this).addClass('guests-name--active');
    $('.guest-card').not($(this).next('div')).hide();
    $(this).next('div').stop(true, true).fadeIn(200);
  });

  $('#f-option1').prop('checked', true);
  $('.playlists-radio').removeAttr('tabindex');
  $('.playlists-item, .guests-button_card').attr('tabindex', '0');
});

// Swiper
const swiper = new Swiper('.swiper-mobile', {
  slidesPerView: 'auto',
  spaceBetween: 15,
  loop: false,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
});

const swiper2 = new Swiper('.swiper-container_about_us', {
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints: {
    320: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    460: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    577: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1025: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
});

// Форма обратной связи
(function () {
  var input = document.getElementById('username');
  var box = input.parentElement;
  var elem = document.createElement('div');
  elem.id = 'notify';
  elem.style.display = 'none';
  box.appendChild(elem);

  input.addEventListener('invalid', function (event) {
    event.preventDefault();
    if (!event.target.validity.valid) {
      input.classList.add('invalid');
      elem.textContent = 'Ошибка';
      elem.className = 'error';
      elem.style.display = 'block';
    }
  });

  input.addEventListener('input', function () {
    if (elem.style.display === 'block') {
      input.classList.remove('invalid');
      elem.style.display = 'none';
    }
  });
})();