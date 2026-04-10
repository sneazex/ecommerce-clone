const dataProduct = [
  {
    discount: 10,
    img: "https://tse1.mm.bing.net/th/id/OIP.Ogy49LDI7r_ljCTkeCT3qgHaHa?pid=Api&P=0&h=180",
    merek: "Adidas",
    harga: 441801,
    rating: 4.9,
    terjual: "2 rb",
    daerah: "Kab.Tangerang",
  },
  {
    discount: 20,
    img: "https://tse3.mm.bing.net/th/id/OIP.Y12W2P7S2TjUvkMUxUcw8AHaGI?pid=Api&P=0&h=180",
    merek: "Nike",
    harga: 750000,
    rating: 4.8,
    terjual: "5 rb",
    daerah: "Jakarta Selatan",
  },
  {
    discount: 15,
    img: "https://tse2.mm.bing.net/th/id/OIP.j85l23wAXop_sYzG1cHaxwHaE8?pid=Api&P=0&h=180",
    merek: "Puma",
    harga: 520000,
    rating: 4.7,
    terjual: "1.2 rb",
    daerah: "Bandung",
  },
  {
    discount: 5,
    img: "https://tse2.mm.bing.net/th/id/OIP.TmzeH-tbkl6PetaGAfikJwHaFM?pid=Api&P=0&h=180",
    merek: "Vans",
    harga: 680000,
    rating: 4.6,
    terjual: "800",
    daerah: "Surabaya",
  },
  {
    discount: 25,
    img: "https://tse1.mm.bing.net/th/id/OIP.q1eP1U6SR_G7SUln3TEtBgHaHa?pid=Api&P=0&h=180",
    merek: "Converse",
    harga: 590000,
    rating: 4.8,
    terjual: "3.5 rb",
    daerah: "Jakarta Utara",
  },
  {
    discount: 30,
    img: "https://tse1.mm.bing.net/th/id/OIP.WigdoHiOkvwmoHt0QWlMewHaFP?pid=Api&P=0&h=180",
    merek: "New Balance",
    harga: 890000,
    rating: 4.9,
    terjual: "1 rb",
    daerah: "Tangerang Selatan",
  },
  {
    discount: 12,
    img: "https://tse2.mm.bing.net/th/id/OIP.7vyTcD_DYNqBny5sw0zcYwHaHa?pid=Api&P=0&h=180",
    merek: "Reebok",
    harga: 650000,
    rating: 4.5,
    terjual: "600",
    daerah: "Depok",
  },
  {
    discount: 18,
    img: "https://tse1.mm.bing.net/th/id/OIP.GHKeB3AmlTz6cvFK1_YEyQHaHa?pid=Api&P=0&h=180",
    merek: "Skechers",
    harga: 950000,
    rating: 4.8,
    terjual: "2.5 rb",
    daerah: "Bekasi",
  },
  {
    discount: 8,
    img: "https://tse4.mm.bing.net/th/id/OIP.755wHfeyckaiEYoAHkdkvgHaEd?pid=Api&P=0&h=180",
    merek: "Under Armour",
    harga: 780000,
    rating: 4.7,
    terjual: "400",
    daerah: "Jakarta Pusat",
  },
  {
    discount: 22,
    img: "https://www.highsnobiety.com/static-assets/dato/1689857804-best-asics-sneakers.jpg",
    merek: "Asics",
    harga: 820000,
    rating: 4.9,
    terjual: "900",
    daerah: "Jakarta Timur",
  },
  {
    discount: 7,
    img: "https://tse2.mm.bing.net/th/id/OIP.GDOOsM-AQooxnap-68_tRQHaFP?pid=Api&P=0&h=180",
    merek: "Crocs",
    harga: 350000,
    rating: 4.4,
    terjual: "7 rb",
    daerah: "Bogor",
  },
  {
    discount: 35,
    img: "https://tse4.mm.bing.net/th/id/OIP.6TPKONQItr3NLHR94_B-kgHaGA?pid=Api&P=0&h=180",
    merek: "Hoka",
    harga: 1200000,
    rating: 4.9,
    terjual: "300",
    daerah: "Jakarta Barat",
  },
  {
    discount: 14,
    img: "https://tse1.mm.bing.net/th/id/OIP.-w4CcS0PFwqdsGKPOjni9wHaHa?pid=Api&P=0&h=180",
    merek: "Salomon",
    harga: 1100000,
    rating: 4.8,
    terjual: "200",
    daerah: "Tangerang",
  },
  {
    discount: 9,
    img: "https://tse3.mm.bing.net/th/id/OIP.CdnjkEFvsKCvFqoUly3PdAHaHa?pid=Api&P=0&h=180",
    merek: "Fila",
    harga: 480000,
    rating: 4.6,
    terjual: "1.8 rb",
    daerah: "Bekasi",
  },
  {
    discount: 40,
    img: "https://tse3.mm.bing.net/th/id/OIP.XO5iuMoRn2guRmxwOTNe6wHaFB?pid=Api&P=0&h=180",
    merek: "Diadora",
    harga: 550000,
    rating: 4.5,
    terjual: "150",
    daerah: "Depok",
  },
  {
    discount: 11,
    img: "https://tse3.mm.bing.net/th/id/OIP.S1qlgikLZKEDzvaFNb7otQHaHa?pid=Api&P=0&h=180",
    merek: "Mizuno",
    harga: 720000,
    rating: 4.7,
    terjual: "500",
    daerah: "Bandung",
  },
  {
    discount: 6,
    img: "https://tse4.mm.bing.net/th/id/OIP.B95IWPfXhLq1x1dz56ncWwHaHa?pid=Api&P=0&h=180",
    merek: "Kappa",
    harga: 420000,
    rating: 4.4,
    terjual: "750",
    daerah: "Surabaya",
  },
  {
    discount: 28,
    img: "https://tse3.mm.bing.net/th/id/OIP.KHpILkLXEdtn4FDw2b2-MwHaD3?pid=Api&P=0&h=180",
    merek: "Umbro",
    harga: 460000,
    rating: 4.6,
    terjual: "620",
    daerah: "Jakarta Selatan",
  },
  {
    discount: 16,
    img: "https://tse3.mm.bing.net/th/id/OIP.zlkCGNilnfF0sULBgQPaEQHaFj?pid=Api&P=0&h=180",
    merek: 'Salomon',
    harga: 390000,
    rating: 4.3,
    terjual: "430",
    daerah: "Tangerang",
  },
  {
    discount: 19,
    img: "https://tse4.mm.bing.net/th/id/OIP.Yn1zjkEyyibWCmihxGLhFAHaHa?pid=Api&P=0&h=180",
    merek: "Joma",
    harga: 510000,
    rating: 4.5,
    terjual: "280",
    daerah: "Bogor",
  },
];

const containerCard = document.querySelector(".container-card");
console.info(containerCard);

const cardLogic = function (dataProduct) {
  console.info(dataProduct.discount);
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

dataProduct.forEach((product) => {
  const html = cardLogic(product);
  console.info(product);
  containerCard.insertAdjacentHTML("beforeend", html);
});
