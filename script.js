// Pernt di setiap tiap slide
const carousel = document.querySelector(".carousel");

// variabel menyimpan img
const imgs = [
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/home/defaultbanner/59e9ecd0-b91b-40d4-aef8-b1057be0_auto_x2.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/b1d2ed1e-ef80-4d7a-869f-a0394f0629be.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/ea701ee6-f36b-473d-b429-4d2a1da0713d.jpg~tplv-zr7vqa5nfb-image.image",
];

// variabel menyimapan Efek
const efekSlide = ["default", "active", "none"];

// function untuk Html fragment Img
const fragmentHtmlImg = function (img, efek) {
  const html = `
      <div class="slider ${efek}">
          <img
            src="${img}"
            alt=""
            class="slide-img slide-1"
          />
        </div>
      `;

  return html;
};

// Menampilkan gambar di setiap img, tapi di looping menggunakan forEach
imgs.forEach((img, i) => {
  const html = fragmentHtmlImg(img, efekSlide[i]);
  carousel.insertAdjacentHTML("beforeend", html);
});

// function untuk Html fragment Indicator
const fregmentHtmlIndicator = function () {
  const html = `
    <div class="container-indicator">
          <div class="slide-indicators slide-indicators-1 "></div>
          <div class="slide-indicators slide-indicators-2 active-indicator"></div>
          <div class="slide-indicators slide-indicators-3"></div>
        </div>`;

  carousel.insertAdjacentHTML("beforeend", html);
};
fregmentHtmlIndicator();

// Function slide
const slide = function () {
  // Menaro semua slide ke variable slider
  const sliders = [...carousel.querySelectorAll(".slider")];

  // Indicator slide
  const indicatorSlide = function () {
    // menaro semua indicator ke variabel Indicators
    const indicators = [...carousel.querySelectorAll(".slide-indicators")];
    // Menaro setiap img ke variabel slide no
    const slideNo = [...carousel.querySelectorAll(".slide-img")];

    // Cari slide mana yang aktif (memiliki class active)
    const activeSlideIndex = slideNo.findIndex((slide) =>
      slide.parentElement.classList.contains("active"),
    );

    if (activeSlideIndex !== -1 && indicators[activeSlideIndex]) {
      // Hapus semua active-indicator
      indicators.forEach((ind) => ind.classList.remove("active-indicator"));
      // Aktifkan indicator yang sesuai
      indicators[activeSlideIndex].classList.add("active-indicator");
    }
  };

  // Memberi animasi di setiap posisi
  const slideTo = function () {
    sliders.forEach((slider) => {
      if (slider.classList.contains("default")) {
        slider.classList.add("active");
        slider.classList.remove("default");
      } else if (slider.classList.contains("active")) {
        slider.classList.add("hidden");
        slider.classList.remove("active");
      } else if (slider.classList.contains("hidden")) {
        slider.classList.add("none");
        slider.classList.remove("hidden");
      } else if (slider.classList.contains("none")) {
        slider.classList.add("default");
        slider.classList.remove("none");
      }

      // Untuk indicator slide
      if (slider.classList.contains("active")) {
        indicatorSlide();
      }
    });
  };

  // Function untuk mendapatkan posisinya
  const posisi = function () {
    sliders.forEach((slider) => {
      const rectSlider = slider.getBoundingClientRect();
      const posisiLeft = Math.floor(rectSlider.left);
      const posisiRight = Math.floor(rectSlider.right);
      const lebarContainer = innerWidth;

      const hitungElment = (lebarContainer - posisiLeft) * 1;

      if (slider.classList.contains("hidden") && hitungElment > posisiRight) {
        slider.classList.add("none");
        slider.classList.remove("hidden");
      }
    });
  };

  // Untuk mengulang gambar terus menerus
  setInterval(() => {
    slideTo();

    // Memberi efek,agar ketika gambar sudah mendapatkan class none tidak langsung hilang
    setTimeout(() => {
      posisi();
    }, 1000);
  }, 1500);
};

slide();
