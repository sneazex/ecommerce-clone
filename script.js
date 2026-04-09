const arrImg = [
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/home/defaultbanner/59e9ecd0-b91b-40d4-aef8-b1057be0_auto_x2.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/b1d2ed1e-ef80-4d7a-869f-a0394f0629be.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/ea701ee6-f36b-473d-b429-4d2a1da0713d.jpg~tplv-zr7vqa5nfb-image.image",
];

document.addEventListener("mousedown", function (e) {
  console.info(e);
});

const slide = function () {
  const carousel = document.querySelector(".carousel");
  const sliders = [...carousel.querySelectorAll(".slider")];

  const slideTo = function () {
    console.info(sliders);
    sliders.forEach((slider) => {
      console.info(slider);
      if (slider.classList.contains("active")) {
        slider.classList.remove("active");
        slider.classList.add("hidden");
      } else {
        slider.classList.add("active");
        slider.classList.remove("hidden");
      }

      slider.classList.remove("hidden");
    });
  };

  const removeHiddenSlide = function () {
    sliders.forEach((slider) => {
      slider.classList.remove("hidden");
    });
  };
  setInterval(() => {
    slideTo();
    removeHiddenSlide()
  }, 3000);
};

slide();
