const carousel = document.querySelector(".carousel");

const imgs = [
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/home/defaultbanner/59e9ecd0-b91b-40d4-aef8-b1057be0_auto_x2.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/b1d2ed1e-ef80-4d7a-869f-a0394f0629be.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/ea701ee6-f36b-473d-b429-4d2a1da0713d.jpg~tplv-zr7vqa5nfb-image.image",
];

const efekSlide = ["default", "active", "none"];

const fragmentHtml = function (img, efek) {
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

imgs.forEach((img, i) => {
  const html = fragmentHtml(img, efekSlide[i]);
  carousel.insertAdjacentHTML("beforeend", html);
});

const slide = function (img) {
  const sliders = [...carousel.querySelectorAll(".slider")];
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
    });
  };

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

  setInterval(() => {
    slideTo();
    setTimeout(() => {
      posisi();
    }, 1000);
  }, 1500);
};

slide();
