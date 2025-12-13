const items = document.querySelectorAll(".text");
const containers = document.querySelectorAll(".dropdown-container");

items.forEach(item => {
    item.addEventListener("click", function () {
        let target = this.getAttribute("link");   
        let box = document.getElementById(target);

       if (this.classList.contains("active")) {
            this.classList.remove("active");
            box.classList.remove("active");
            return;
        }

        items.forEach(i => i.classList.remove("active"));
        containers.forEach(c => c.classList.remove("active"));

        this.classList.add("active");
        box.classList.add("active");
    });
});



// *************************************caroseljs***************************

let carouselWrapper = document.getElementById("carouselWrapper");
let carouselSlides = document.querySelectorAll(".carousel-slide");
const dotContainer = document.querySelector(".dot-container");
let currentIndex = 0;
let totalSlides = carouselSlides.length;
let currentInterval;
let isTransitioning = false;


const firstClone = carouselSlides[0].cloneNode(true);
const lastClone = carouselSlides[totalSlides - 1].cloneNode(true);


carouselWrapper.appendChild(firstClone);
carouselWrapper.insertBefore(lastClone, carouselSlides[0]);

carouselSlides = document.querySelectorAll(".carousel-slide");

carouselWrapper.style.transform = `translateX(-100%)`;


dotContainer.innerHTML = "";
for (let i = 0; i < totalSlides; i++) {
  const dot = document.createElement("button");
  dot.classList.add("carousel-dot");

    const bar = document.createElement("span");
  dot.appendChild(bar);

  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => {
    goToSlide(i);
    stopAutoPlay();});
  dotContainer.appendChild(dot);
}

function updateCarousel(transition = true) {
  carouselWrapper.style.transition = transition ? "transform 0.5s ease" : "none";
  carouselWrapper.style.transform = `translateX(-${(currentIndex + 1) * 100}%)`;

  
  const dots = document.querySelectorAll(".carousel-dot");
  const dotIndex = ((currentIndex % totalSlides) + totalSlides) % totalSlides;

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === dotIndex);
  });
}

function handleLastTransition() {
  isTransitioning = false;

  if (currentIndex >= totalSlides) {
    currentIndex = 0;
    updateCarousel(false);
  } else if (currentIndex < 0) {
    currentIndex = totalSlides - 1;
    updateCarousel(false);
  }
}

function goToSlide(index) {
  if (isTransitioning) return;
  isTransitioning = true;
  currentIndex = index;
  updateCarousel();
}

function nextSlide() {
  if (isTransitioning) return;
  isTransitioning = true;
  currentIndex++;
  updateCarousel();
}

function prevSlide() {
  if (isTransitioning) return;
  isTransitioning = true;
  currentIndex--;
  updateCarousel();
}

function autoPlay() {
  currentInterval = setInterval(nextSlide, 3000);
}

function stopAutoPlay() {
  clearInterval(currentInterval);
}

function resetAutoPlay() {
  stopAutoPlay();
  autoPlay();
}

carouselWrapper.addEventListener("transitionend", handleLastTransition);
autoPlay();


// ********************************************************
// headlightsectionjs

let cardCarouselWrapper = document.getElementById("card-carouselWrapper");
let prevCardButton = document.getElementById("prevCardBtn");
let nextCardButton = document.getElementById("nextCardBtn");

let cardCarouselSlides = document.querySelectorAll(".card-carousel-slide");




let cardCurrentIndex = 0;
let totalCardSlides = cardCarouselSlides.length;
let currentCardInterval;
let isCardTransitioning = false;


const firstCardClone = cardCarouselSlides[0].cloneNode(true);
const lastCardClone = cardCarouselSlides[totalCardSlides - 1].cloneNode(true);


cardCarouselWrapper.appendChild(firstCardClone);
cardCarouselWrapper.insertBefore(lastCardClone, cardCarouselSlides[0]);


cardCarouselSlides = document.querySelectorAll(".card-carousel-slide");


cardCarouselWrapper.style.transform = `translateX(-100%)`;



function updateCardCarousel(transition = true) {
  cardCarouselWrapper.style.transition = transition ? "transform 0.5s ease" : "none";
  cardCarouselWrapper.style.transform = `translateX(-${(cardCurrentIndex + 1) * 100}%)`;

  
  
}

function handleCardLastTransition() {
  isCardTransitioning = false;

  if (cardCurrentIndex >= totalCardSlides) {
    cardCurrentIndex = 0;
    updateCardCarousel(false);
  } else if (cardCurrentIndex < 0) {
    cardCurrentIndex = totalCardSlides - 1;
    updateCardCarousel(false);
  }
}



function nextCardSlide() {
 
  cardCurrentIndex++;
  updateCardCarousel();
}

function prevCardSlide() {
  
  cardCurrentIndex--;
  updateCardCarousel();
}


prevCardButton.addEventListener("click", () => {
  prevCardSlide();
  
});

nextCardButton.addEventListener("click", () => {
  nextCardSlide();
  
});

cardCarouselWrapper.addEventListener("transitionend", handleCardLastTransition);
// **********************************************************************************

// sliderjs


let prevSliderButton = document.getElementById("prevSliderBtn");
let nextSliderButton = document.getElementById("nextSliderBtn");


let bikeImageWrapper = document.getElementById("bike-image-wrapper");
const bikeImageSlides = document.querySelectorAll(".motorcycle-carousel-bike-images");


let bikeNameWrapper = document.getElementById('bike-name-wrapper');
const bikeNameSlides = document.querySelectorAll(".motorcycle-carousel-bike-names");

let currentSliderIndex = 0;
let totalSliderSlides = bikeImageSlides.length;



const firstBikeImageClone = bikeImageSlides[0].cloneNode(true);
const lastBikeImageClone = bikeImageSlides[totalSliderSlides - 1].cloneNode(true);
bikeImageWrapper.appendChild(firstBikeImageClone);
bikeImageWrapper.insertBefore(lastBikeImageClone, bikeImageSlides[0]);

bikeImageWrapper.style.transform = `translateX(-100%)`;



const firstBikeNameClone = bikeNameSlides[0].cloneNode(true);
const lastBikeNameClone = bikeNameSlides[totalSliderSlides - 1].cloneNode(true);
bikeNameWrapper.appendChild(firstBikeNameClone);
bikeNameWrapper.insertBefore(lastBikeNameClone, bikeNameSlides[0]);

bikeNameWrapper.style.transform = `translateX(-100%)`;




function updateSliderCarousel(transition = true) {

  if (transition) {
    bikeImageWrapper.style.transition = "transform 0.5s ease-in-out";
    bikeNameWrapper.style.transition = "transform 0.5s ease-in-out";
  } else {
    bikeImageWrapper.style.transition = "none";
    bikeNameWrapper.style.transition = "none";
  }


  bikeImageWrapper.style.transform = `translateX(-${(currentSliderIndex + 1) * 100}%)`;
  bikeNameWrapper.style.transform = `translateX(-${(currentSliderIndex + 1) * 100}%)`;

 
  let oldIndex = (currentSliderIndex - 1 + totalSliderSlides) % totalSliderSlides;

  let prevCategory = bikeNameSlides[oldIndex].getAttribute("bike-category");
  let newCategory = bikeNameSlides[currentSliderIndex].getAttribute("bike-category");

 
  if (prevCategory !== newCategory) {
    moveCategorySlider(newCategory);
  }
}




function handleSliderLastTransition() {
  if (currentSliderIndex >= totalSliderSlides) {
    currentSliderIndex = 0;
    updateSliderCarousel(false);
  } 
  else if (currentSliderIndex < 0) {
    currentSliderIndex = totalSliderSlides - 1;
    updateSliderCarousel(false);
  }
}




function nextSliderSlide() {
  currentSliderIndex++;
  updateSliderCarousel();
}

function prevSliderSlide() {
  currentSliderIndex--;
  updateSliderCarousel();
}

prevSliderButton.addEventListener("click", prevSliderSlide);
nextSliderButton.addEventListener("click", nextSliderSlide);

bikeImageWrapper.addEventListener("transitionend", handleSliderLastTransition);
bikeNameWrapper.addEventListener("transitionend", handleSliderLastTransition);








let bikeCategoryWrapper = document.getElementById('bike-category-wrapper');
let bikeCategorySlides = Array.from(document.querySelectorAll(".motorcycle-carousel-bike-category"));

let currentCategoryIndex = 0;            
// let currentCategoryTrackIndex = 1;       
let totalCategorySlides = bikeCategorySlides.length;


const catFirst = bikeCategorySlides[0].cloneNode(true);
const catLast = bikeCategorySlides[totalCategorySlides - 1].cloneNode(true);

bikeCategoryWrapper.appendChild(catFirst);
bikeCategoryWrapper.insertBefore(catLast, bikeCategorySlides[0]);

bikeCategoryWrapper.style.transform = `translateX(-100%)`;



function moveCategorySlider(category) {
    let newIndex = bikeCategorySlides.findIndex(
        slide => slide.getAttribute("bike-category") === category
    );

    if (newIndex === -1) return;

    currentCategoryIndex = newIndex;
    // currentCategoryTrackIndex = newIndex + 1;   

    bikeCategoryWrapper.style.transition = "transform 0.5s ease";
    bikeCategoryWrapper.style.transform =
        `translateX(-${(currentCategoryIndex+1) * 100}%)`;
}



bikeCategoryWrapper.addEventListener("transitionend", () => {

    
    if (currentCategoryIndex >= totalCategorySlides ) {
        bikeCategoryWrapper.style.transition = "none";
        currentCategoryIndex = 0;         // jump to first real slide
        bikeCategoryWrapper.style.transform = `translateX(-${(currentCategoryIndex+1) * 100}%)`;
    }

    
    if (currentCategoryIndex < 0) {
        bikeCategoryWrapper.style.transition = "none";
        currentCategoryIndex = totalCategorySlides-1;  // jump to last real
        bikeCategoryWrapper.style.transform =
            `translateX(-${(currentCategoryIndex+1) * 100}%)`;
    }
});

// **************************motoculturejs*************************8


let nextMotoCultureBtn = document.getElementById("nextmotocultureBtn");
let prevMotoCultureBtn = document.getElementById("prevmotocultureBtn");

let motoTrack = document.querySelector(".motoculture-wrapper-track");
let currentMotoCultureIndex = 0;

nextMotoCultureBtn.addEventListener("click", () => {
    if (currentMotoCultureIndex === 0) {
        motoTrack.style.transform = "translateX(-50%)";
        currentMotoCultureIndex = 1;

        nextMotoCultureBtn.classList.add("hidden");
        prevMotoCultureBtn.classList.remove("hidden");
    }
});

prevMotoCultureBtn.addEventListener("click", () => {
    if (currentMotoCultureIndex === 1) {
        motoTrack.style.transform = "translateX(0%)";
        currentMotoCultureIndex = 0;

        prevMotoCultureBtn.classList.add("hidden");
        nextMotoCultureBtn.classList.remove("hidden");
    }
});


// *****************************legacysection******************************


const legacySlides = document.querySelectorAll(".legacy-slide");
let legacyIndex = 0;

function updateLegacySlides() {
    legacySlides.forEach((slide, i) => {
        slide.classList.remove("active", "going-back", "behind");

        if (i === legacyIndex) {
            slide.classList.add("active");
        }
        else if (i === legacyIndex - 1) {
            slide.classList.add("going-back");
        }
        else {
            slide.classList.add("behind");
        }
    });

    
    document.getElementById("prevLegacyBtn").disabled = legacyIndex === 0;
    document.getElementById("nextLegacyBtn").disabled = legacyIndex === legacySlides.length - 1;
}

document.getElementById("nextLegacyBtn").onclick = () => {
    if (legacyIndex < legacySlides.length - 1) {
        legacyIndex++;
        updateLegacySlides();
    }
};

document.getElementById("prevLegacyBtn").onclick = () => {
    if (legacyIndex > 0) {
        legacyIndex--;
        updateLegacySlides();
    }
};

updateLegacySlides();


