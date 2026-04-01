// const locomotiveScroll = new LocomotiveScroll();

const slide = document.querySelectorAll(".slide");
const title = document.querySelector("#title");
const p = document.querySelector("#para");
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const previous = document.querySelector(".previous");

const data = [
  {
    title: "Goa",
    para: "Golden beaches, vibrant nightlife, and relaxing sunsets make Goa a perfect escape for both fun and peace.",
  },
  {
    title: "Manali",
    para: "Surrounded by snow-capped peaks and lush valleys, Manali is ideal for adventure lovers and nature seekers.",
  },
  {
    title: "Jaipur",
    para: "Famous for its royal palaces, rich culture, and colorful markets, Jaipur offers a glimpse into India’s regal past.",
  },
];

// console.log(slide[1])

let current = 0;

function slideshow(el) {
  let prev = current;

  // first remove the class form current
  slide[current].classList.add("previous"); // add previous class to the current slide
  slide[current].classList.remove("active");

  setTimeout(function () {
    slide[prev].classList.remove("previous");
  }, 800);
  // now update the index
  current = current + el;
  // check for the edge case
  if (current >= slide.length) {
    current = 0;
  }
  if (current < 0) {
    current = slide.length - 1;
  }
  // add class to the current index
  slide[current].classList.add("active");
  // chnage the title and para
  title.textContent = data[current].title;
  p.textContent = data[current].para;
}

title.textContent = data[current].title;
p.textContent = data[current].para;

left.addEventListener("click", function () {
  slideshow(-1);
});
right.addEventListener("click", function () {
  slideshow(+1);
});
setInterval(function() {
  slideshow(+1)  // ← direction do
}, 3000)

// responsive sidebar

const hamburger = document.querySelector(".hamburgur");
const sidebar = document.querySelector("#sidebar");
const close = document.querySelector(".new");

hamburger.addEventListener("click", function () {
  sidebar.classList.toggle("open");
});

close.addEventListener("click", function () {
  sidebar.classList.remove("open");
});

// Destination cards

const traveldata = [
  {
    img: "/assets/svgs/bag.svg",
    title: "Backpack",
  },
  {
    img: "/assets/svgs/plane.svg",
    title: "International",
  },
  {
    img: "/assets/svgs/man.svg",
    title: "Adventure",
  },
  {
    img: "/assets/svgs/company.svg",
    title: "Corporate",
  },
  {
    img: "/assets/svgs/bus.svg",
    title: "Travel",
  },
];

const container = document.querySelector("#card-container");

traveldata.forEach(function (el) {
  // console.log(el)
  let card = document.createElement("div");
  card.classList.add("card");

  let upper = document.createElement("div");
  upper.classList.add("upper");

  let img = document.createElement("img");
  img.src = el.img;

  let h1 = document.createElement("h1");
  h1.classList.add("desc");

  h1.textContent = el.title;

  upper.appendChild(img);
  card.appendChild(upper);
  card.appendChild(h1);
  container.appendChild(card);
});

const bannerdata = [
  { img: "./assets/images/hero.jpg" },
  { img: "./assets/images/hero1.jpg" },
  { img: "./assets/images/hero3.avif" },
  {
    img: "https://images.pexels.com/photos/33682145/pexels-photo-33682145.jpeg",
  },
];

let index = 0;
const slider = document.querySelector("#slider");
const pagitation = document.querySelector("#pagitation");

function renderimages() {
  slider.style.width = `${bannerdata.length * 100}%`; // ← ye add karo!
  bannerdata.forEach(function (item) {
    let img = document.createElement("img");
    img.src = item.img;
    slider.appendChild(img);

    let dots = document.createElement("div");
    dots.classList.add("dot");
    pagitation.appendChild(dots);
  });
}

function newslide() {
  const bannerwidth = (100 / bannerdata.length) * index;
  slider.style.transform = `translateX(-${bannerwidth}%)`;
  updatedot();
}

function autoslide() {
  index++;
  if (index >= bannerdata.length) {
    index = 0;
  }
  newslide();
}

function updatedot() {
  const dot = document.querySelectorAll(".dot");
  dot.forEach(function (el, i) {
    if (i === index) {
      el.style.width = "30px";
      el.style.backgroundColor = "orange";
    } else {
      el.style.width = "10px";
      el.style.backgroundColor = "grey";
    }
  });
}
renderimages();
setInterval(autoslide, 3000);


// Section 4 

const destination = document.querySelector('#destination-container')

const destinationcard = [
  {
    url: "https://i.pinimg.com/736x/1e/05/f1/1e05f1ca5098ae183395310597e7eb8f.jpg",
    title: "Bali, Indonesia"
  },
  {
    url: "https://i.pinimg.com/1200x/cd/e5/6a/cde56ae64e6af536d01f516ecc53cef3.jpg",
    title: "Manli, France"
  },
  {
    url: "https://i.pinimg.com/736x/22/9b/05/229b055491ab1fa3f2fe58a066e96e82.jpg",
    title: "Santorini, Greece"
  },
  {
    url: "https://i.pinimg.com/1200x/47/55/ca/4755ca0523caf299505ae160c2a2ca8b.jpg",
    title: "Tokyo, Japan"
  },
  {
    url: "https://i.pinimg.com/736x/44/ed/de/44eddee7d9c64a604001b929c025216f.jpg",
    title: "Tbsilli , Georgia"
  },
  {
    url: "https://i.pinimg.com/1200x/36/57/c3/3657c342b4b345067f2fe381e3e1f65b.jpg",
    title: "Dubai, UAE"
  },
]


destinationcard.forEach(function(el){
  let card = document.createElement('div')
card.classList.add('card')

let overlay = document.createElement('div')
overlay.classList.add('overlay')

let triptitle = document.createElement('div')
triptitle.classList.add('title')

let h3 = document.createElement('h3')
h3.textContent = el.title
let i = document.createElement('i')
i.classList.add('ph','ph-arrow-circle-up-right')

let img = document.createElement('img')
img.src = el.url



triptitle.appendChild(h3)
triptitle.appendChild(i)
card.appendChild(overlay)
card.appendChild(img)
card.appendChild(triptitle)


destination.appendChild(card)
})


