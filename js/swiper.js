const bannerSwiper = new Swiper(".banner .banner-swiper", {
  autoHeight: true,
  loop: true,
  navigation: {
    nextEl: ".banner .swiper-button-next",
    prevEl: ".banner .swiper-button-prev",
  },
  pagination: {
    el: ".banner .swiper-pagination",
    clickable: true,
  },
});

const albumSwiper = new Swiper(".album-swiper", {
  loop: true,
  centeredSlides: true,
  spaceBetween: 20,
  slidesPerView: 3,
  navigation: {
    nextEl: ".album .swiper-button-next",
    prevEl: ".album .swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 0,
    },
    640: {
      slidesPerView: 1,
      spaceBetween: 0,
    },
    996: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
    1400: {
      slidesPerView: 3,
      spaceBetween: 56,
    },
  },
});

const eventSwiper = new Swiper(".event-swiper", {
  loop: true,
  navigation: {
    nextEl: ".event-notice .swiper-button-next",
    prevEl: ".event-notice .swiper-button-prev",
  },
  pagination: {
    el: ".event-notice .swiper-pagination",
    clickable: true,
  },
  slidesPerView: 4,
  spaceBetween: 16,
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 8,
    },
    996: {
      slidesPerView: 2,
      spaceBetween: 16,
    },
    1600: {
      slidesPerView: 3,
      spaceBetween: 16,
    },
    1700: {
      slidesPerView: 3,
      spaceBetween: 16,
    },
    1800: {
      slidesPerView: 4,
      spaceBetween: 16,
    },
  },
});

// 商品內頁
//小圖
const productsSwiper = new Swiper(".productsSwiper", {
  loop: true,
  spaceBetween: 10,
  slidesPerView: 4,
  freeMode: true,
  watchSlidesProgress: true,
});

// 大圖
const productsSwiper2 = new Swiper(".productsSwiper2", {
  loop: true,
  spaceBetween: 10,
  thumbs: {
    swiper: productsSwiper,
  },
});

// 商品推薦
const relatedProductsSwiper = new Swiper(".recommendation-products-swiper", {
  loop: true,
  slidesPerView: 3,
  spaceBetween: 16,
  pagination: {
    el: ".recommendation .swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".recommendation .swiper-button-next",
    prevEl: ".recommendation .swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 16,
    },
    640: {
      slidesPerView: 1,
      spaceBetween: 8,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 8,
    },
    1200: {
      slidesPerView: 3,
      spaceBetween: 16,
    },
    1400: {
      slidesPerView: 3,
      spaceBetween: 16,
    },
  },
});
