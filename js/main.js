// Aos - the right initialisation
jQuery(document).ready(function () {
  (function () {
    // your page initialization code here
    // the DOM will be available here
    AOS.init({
      duration: 750,
      offset: 0, // offset (in px) from the original trigger point
      anchorPlacement: "top-bottom", // define where the AOS animations will be triggered
    });
  })();
});
// //

function initTubs() {
  document.querySelectorAll(".tub[data-tubs]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const group = tab.dataset.tubs;

      const tabs = Array.from(
        document.querySelectorAll(`.tub[data-tubs="${group}"]`),
      );
      const contents = Array.from(
        document.querySelectorAll(`.tub-element[data-tubs="${group}"]`),
      );

      const tabIndex = tabs.indexOf(tab);

      tabs.forEach((item) => item.classList.remove("tub--active"));
      tab.classList.add("tub--active");

      contents.forEach((element) =>
        element.classList.remove("tub-element--active"),
      );

      if (contents[tabIndex]) {
        contents[tabIndex].classList.add("tub-element--active");
      }
    });
  });
}

$(function () {
  initTubs();

  $(".header__burger").on("click", function (event) {
    $("body").toggleClass("body--active");
  });

  $(".menu__link").on("click", function (event) {
    $("body").toggleClass("body--active");
  });
  // $('.header-top-lang').on('click', function (event) {
  //     $('.header-top-lang-content').toggleClass('header-top-lang-content--active');
  //     $(this).toggleClass('header-top-lang--active');
  // });

  // Делаем попап и скрываем по клику вне его
  // $(document).ready(function () {
  //     var $popup = $('.popup');
  //     var $popups = {
  //         call: $('.popup--call'),
  //         application: $('.popup--application'),
  //     };

  //     // Функция для показа попапа
  //     function showPopup($popupToShow) {
  //         $popupToShow.addClass('popup--active').fadeIn(250, function () {
  //             $(this).animate({ opacity: 1 }, 250);
  //         });
  //         $('body').addClass('body--popup');
  //     }

  //     // Функция для скрытия попапа
  //     function hidePopup($popupToHide) {
  //         $popupToHide.removeClass('popup--active').fadeOut(250, function () {
  //             $(this).animate({ opacity: 1 }, 250);
  //         });
  //         $('body').removeClass('body--popup');
  //     }

  //     // Обработчики кликов для показа попапов
  //     $('.heading-body__link').click(function (event) {
  //         event.stopPropagation();
  //         event.preventDefault();
  //         showPopup($popups.application);
  //     });

  //     // Обработчик кликов для скрытия попапов
  //     $('.cls').click(function (event) {
  //         event.stopPropagation();
  //         event.preventDefault();
  //         hidePopup($popup);
  //     });

  //     // Скрываем попап при клике вне его области
  //     $(document).click(function (event) {
  //         $.each($popups, function (key, $popupToCheck) {
  //             if ($popupToCheck.hasClass('popup--active')) {
  //                 var $popupInner = $popupToCheck.find('.popup__inner');
  //                 if (!$popupInner.is(event.target) && $popupInner.has(event.target).length === 0) {
  //                     hidePopup($popupToCheck);
  //                 }
  //             }
  //         });
  //     });
  // });
  //

  // Копировать значение с инпута
  // if (document.querySelector('.transfer-body__wallet-copy')) {
  //     document.querySelector('.transfer-body__wallet-copy').addEventListener('click', function () {
  //         // Находим элемент <input> по его id
  //         var inputElement = document.querySelector('.transfer-body__wallet-input');

  //         // Вызываем метод select() для выбора текста внутри элемента <input>
  //         inputElement.select();

  //         // Выполняем команду копирования выбранного текста в буфер обмена
  //         document.execCommand('copy');

  //         // Снимаем фокус с элемента, чтобы выделение текста не оставалось
  //         inputElement.blur();

  //         // Подсветка кнопки для обратной связи
  //         this.classList.add('copied');

  //         // Через какое-то время убираем подсветку кнопки
  //         setTimeout(function () {
  //             document.querySelector('.transfer-body__wallet-copy').classList.remove('copied');
  //         }, 500);
  //     });
  // }
});

new Swiper(".services-swiper", {
  slidesPerView: 4.5,
  loop: true,
  spaceBetween: 30,
  speed: 750,
  navigation: {
    prevEl: ".arrow--services-prev",
    nextEl: ".arrow--services-next",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      loop: true,
      spaceBetween: 15,
      speed: 750,
    },
    769: {
      slidesPerView: 2,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    993: {
      slidesPerView: 3,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    1201: {
      slidesPerView: 4.5,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
  },
});

new Swiper(".recalls-swiper", {
  slidesPerView: 4,
  loop: true,
  spaceBetween: 30,
  speed: 750,
  navigation: {
    prevEl: ".arrow--recalls-prev",
    nextEl: ".arrow--recalls-next",
  },
  pagination: {
    el: ".pagination--recalls",
    type: "bullets",
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      loop: true,
      spaceBetween: 15,
      speed: 750,
    },
    769: {
      slidesPerView: 2,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    993: {
      slidesPerView: 3,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    1201: {
      slidesPerView: 4,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
  },
});

new Swiper(".news-swiper", {
  slidesPerView: 3,
  loop: true,
  spaceBetween: 30,
  speed: 750,
  navigation: {
    prevEl: ".arrow--news-prev",
    nextEl: ".arrow--news-next",
  },
  pagination: {
    el: ".pagination--news",
    type: "bullets",
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      loop: true,
      spaceBetween: 15,
      speed: 750,
    },
    769: {
      slidesPerView: 2,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    1201: {
      slidesPerView: 3,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
  },
});

new Swiper(".team-swiper", {
  slidesPerView: 6,
  loop: true,
  spaceBetween: 30,
  speed: 750,
  navigation: {
    prevEl: ".arrow--team-prev",
    nextEl: ".arrow--team-next",
  },
  pagination: {
    el: ".pagination--team",
    type: "bullets",
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      loop: true,
      spaceBetween: 15,
      speed: 750,
    },
    577: {
      slidesPerView: 2,
      loop: true,
      spaceBetween: 15,
      speed: 750,
    },
    769: {
      slidesPerView: 3,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    993: {
      slidesPerView: 4,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    1201: {
      slidesPerView: 6,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
  },
});

new Swiper(".partners-swiper", {
  slidesPerView: 8,
  grid: {
    rows: 2,
    fill: "row", // или "column"
  },
  loop: true,
  spaceBetween: 10,
  speed: 750,
  navigation: {
    prevEl: ".arrow--partners-prev",
    nextEl: ".arrow--partners-next",
  },
  pagination: {
    el: ".pagination--partners",
    type: "bullets",
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 2,
      grid: {
        rows: 2,
        fill: "row", // или "column"
      },
      loop: true,
      spaceBetween: 10,
      speed: 750,
    },
    769: {
      slidesPerView: 4,
      grid: {
        rows: 2,
        fill: "row", // или "column"
      },
      loop: true,
      spaceBetween: 10,
      speed: 750,
    },
    993: {
      slidesPerView: 6,
      grid: {
        rows: 2,
        fill: "row", // или "column"
      },
      loop: true,
      spaceBetween: 10,
      speed: 750,
    },
    1201: {
      slidesPerView: 8,
      grid: {
        rows: 2,
        fill: "row", // или "column"
      },
      loop: true,
      spaceBetween: 10,
      speed: 750,
    },
  },
});

new Swiper(".resources-swiper", {
  slidesPerView: 6,
  loop: true,
  spaceBetween: 30,
  speed: 750,
  navigation: {
    prevEl: ".arrow--resources-prev",
    nextEl: ".arrow--resources-next",
  },
  pagination: {
    el: ".pagination--resources",
    type: "bullets",
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 2,
      loop: true,
      spaceBetween: 15,
      speed: 750,
    },
    769: {
      slidesPerView: 3,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    993: {
      slidesPerView: 4,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
    1201: {
      slidesPerView: 6,
      loop: true,
      spaceBetween: 30,
      speed: 750,
    },
  },
});

$(document).ready(function () {
  var $popup = $(".popup");
  var $popups = {
    contact: $(".popup--contact"),
    message: $(".popup--message"),
  };

  // Функция для показа попапа
  function showPopup($popupToShow) {
    $popupToShow.addClass("popup--active").fadeIn(250, function () {
      $(this).animate({ opacity: 1 }, 250);
    });
    $("body").addClass("body--popup");
  }

  // Функция для скрытия попапа
  function hidePopup($popupToHide) {
    $popupToHide.removeClass("popup--active").fadeOut(250, function () {
      $(this).animate({ opacity: 1 }, 250);
    });
    $("body").removeClass("body--popup");
  }

  $(".heading__links-link").click(function (event) {
    event.stopPropagation();
    event.preventDefault();
    showPopup($popups.contact);
  });

  $(".contact-form__btn").click(function (event) {
    event.stopPropagation();
    event.preventDefault();
    showPopup($popups.message);
  });

  // Обработчик кликов для скрытия попапов
  $(".cls").click(function (event) {
    event.stopPropagation();
    event.preventDefault();
    hidePopup($popup);
  });

  // Скрываем попап при клике вне его области
  $(document).click(function (event) {
    $.each($popups, function (key, $popupToCheck) {
      if ($popupToCheck.hasClass("popup--active")) {
        var $popupInner = $popupToCheck.find(".popup__inner");
        if (
          !$popupInner.is(event.target) &&
          $popupInner.has(event.target).length === 0
        ) {
          hidePopup($popupToCheck);
        }
      }
    });
  });
});
