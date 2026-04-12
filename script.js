// Import data products
import {dataProduct  } from "./products.js";

// Menangkep container card
const containerCard = document.querySelector(".container-card");

// function untuk hltml fragment
const cardLogic = function (dataProduct) {
  const html = `<div class="container">
        <div class="wrapper">
          <div class="badge">${dataProduct.discount}%</div>
        </div>
        <div class="card">
          <div class="img-card">
            <img
              src= ${dataProduct.img}
              alt=""
            />
          </div>
          <div class="text-card">
            <p class="merek">${dataProduct.merek}</p>
            <h4 class="harga">Rp441.801</h4>
            <p class="rating opacity">
              <i class="bi bi-star-fill" style="color: gold"></i> ${dataProduct.rating} • ${dataProduct.terjual}+
            </p>
            <p class="kota opacity">${dataProduct.daerah}</p>
          </div>
        </div>
      </div>`;

  return html;
};

// Looping untuk menampilkan data dari setiap product di object dataProduct
dataProduct.forEach((product) => {
  const html = cardLogic(product);
  console.info(product);

  // menaro html di dalam containerCard setelah anak terakhir
  containerCard.insertAdjacentHTML("beforeend", html);
});
