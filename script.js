const arrImg = [
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/home/defaultbanner/59e9ecd0-b91b-40d4-aef8-b1057be0_auto_x2.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/b1d2ed1e-ef80-4d7a-869f-a0394f0629be.jpg~tplv-zr7vqa5nfb-image.image",
  "https://p16-images-comn-sg.tokopedia-static.net/tos-alisg-i-zr7vqa5nfb-sg/img/NsjrJu/2020/9/25/ea701ee6-f36b-473d-b429-4d2a1da0713d.jpg~tplv-zr7vqa5nfb-image.image",
];

const slide = function () {
  const carousel = document.querySelector(".carousel");
  const sliders = [...carousel.querySelectorAll(".slider")];

  //   const slideTo = function () {
  //     sliders.forEach((slider) => {
  //       console.info(slider);
  //       if (slider.classList.contains("default")) {
  //         slider.classList.add("active");
  //         slider.classList.remove("default");
  //       }
  //     });
  //   };

  //   const slideToHidden = function () {
  //     sliders.forEach((slider) => {
  //       if (slider.classList.contains("active")) {
  //         slider.classList.add("hidden");
  //         slider.classList.remove("active");
  //       }
  //     });
  //   };

  //   const slideToNone = function () {
  //     sliders.forEach((slider) => {
  //       if (slider.classList.contains("hidden")) {
  //         slider.classList.add("none");
  //         slider.classList.remove("hidden");
  //       }
  //     });
  //   };

  //   const slideToDefault = function () {
  //     sliders.forEach((slider) => {
  //       if (slider.classList.contains("none")) {
  //         slider.classList.add("default");
  //         slider.classList.remove("none");
  //       }
  //     });
  //   };

  // setInterval(() => {
  //     slideTo();
  //     console.info(1);

  //     setTimeout(() => {
  //         slideToHidden();
  //         console.info(2);
  //     }, 3000);

  //     setTimeout(() => {
  //         slideToNone();
  //         console.info(3);
  //     }, 4000);

  //     setTimeout(() => {
  //         slideToDefault();
  //         console.info(4);
  //     }, 4300);

  // }, 5000);
  // };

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

      console.info((lebarContainer - posisiLeft) * 1, posisiLeft, posisiRight);
      if (slider.classList.contains("hidden") && hitungElment > posisiRight) {
        console.info(slider);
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

  //   setInterval(() => {
  //     slideTo();
  //     console.info(1);

  //     setTimeout(() => {
  //       slideToHidden();
  //       console.info(2);
  //     }, 3000);

  //     setTimeout(() => {
  //       slideToNone();
  //       console.info(3);
  //     }, 4000);

  //     setTimeout(() => {
  //       slideToDefault();
  //       console.info(4);
  //     }, 4300);
  //   }, 5000);
};

slide();
