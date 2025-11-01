
const cars = [
  {
    nomi: "Elektr Sportkar",
    yil: 2025,
    rang: "MATTE",
    narx: "$250,000🤑",
    rasm: "https://i.pinimg.com/736x/5e/62/1b/5e621b67dac9b07531a63e815cf3f0cb.jpg"
  },
  {
    nomi: "Rolce Roice😱",
    yil: 2024,
    rang: "MATTE",
    narx: "$350,000",
    rasm: "https://i.pinimg.com/1200x/a6/d5/79/a6d579a0630d741837a7aeec32928a0e.jpg"
  },
  {
    nomi: "Fereri",
    yil: 2025,
    rang: "QIZIL",
    narx: "$58,000",
    rasm: "https://i.pinimg.com/736x/70/f0/45/70f0455692470bc89e9b042705f895bd.jpg"
  },
  {
    nomi: "BMW M8",
    rang: "QORA",
    narx: "$72,000",
    rasm: "https://i.pinimg.com/736x/c0/51/27/c05127fcaefabf2bc7ff8fd2d47d2738.jpg"
  },
  {
    nomi: "Mersedes AMG G63",
    rang: "QORA",
    narx: "$70,000",
    rasm: "https://i.pinimg.com/736x/6a/b8/1c/6ab81c449e1b4c129e958cd48366f87a.jpg"
  },
  {
    nomi: "Lamborghini Revuelto - Black Bird Concept",
    rang: "QORA",
    narx: "$110,000",
    rasm: "https://i.pinimg.com/736x/ad/d1/17/add117f3343e2b54c56a217f1fa6f9ed.jpg"
  }
];




const carGallery = document.querySelector(".car-gallery");




cars.forEach(car => {
  const card = document.createElement("div");
  card.classList.add("car-card");
  card.innerHTML = `
    <img src="${car.rasm}" alt="${car.nomi}">
    <div class="car-info">
      <h3>${car.nomi}</h3>
      <p><strong>Yili:</strong> ${car.yil}</p>
      <p><strong>Dvigatel:</strong> ${car.dvigatel}</p>
      <p><strong>Rangi:</strong> ${car.rang}</p>
      <p class="price">${car.narx}</p>
    </div>
  `;
  carGallery.appendChild(card);
});




// === Mavzuni o‘zgartirish ===
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});
