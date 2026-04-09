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
    sliders.forEach((slider) => {
      console.info(slider);
      if (slider.classList.contains("default")) {
        slider.classList.add("active");
        slider.classList.remove("default");
      }
    });
  };

  const slideToHidden = function () {
    sliders.forEach((slider) => {
      if (slider.classList.contains("active")) {
        slider.classList.add("hidden");
        slider.classList.remove("active");
      }
    });
  };

  const slideToDefault = function () {
    sliders.forEach((slider) => {
      if (slider.classList.contains("hidden")) {
        slider.classList.add("default");
        slider.classList.remove("hidden");
      }
    });
  };
  setInterval(() => {
    slideTo();
    console.info(1);
    setTimeout(() => {
      slideToHidden();
      console.info(2);
    }, 3000);

    setTimeout(() => {
      slideToDefault();
      console.info(3);
    }, 6000);
  }, 9000);
};
slide();
//
