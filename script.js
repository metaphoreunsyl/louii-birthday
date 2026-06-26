let count = 3;
let currentSlide = 0;
let typingInterval;
let sakuraInterval;

const countEl = document.getElementById("count");

const slides = [
  {
    img: "first.png",
    text: ""
  },
  {
    img: "second.jpg",
    text: `Happy birthday my dear Louii🤍

Today is all about you, and I hope your day is filled with happiness, laughter, and everything that makes your heart smile.

Another year has passed, and I hope this new chapter brings you closer to every dream you've been working so hard for. May every challenge make you stronger, every success make you prouder, and every moment become a beautiful memory.

No matter what happens, please don't forget how amazing, valuable, and appreciated you truly are. There are so many wonderful things waiting for you, and I hope you'll always have the courage to keep moving forward.

Take your time, trust the process, and never stop believing in yourself. You're capable of achieving more than you think, and I hope this year brings you countless opportunities, endless joy, and the peace you deserve.🤍💕`
  },
  {
    img: "last.jpg",
    text: `Thank you for being you.

I hope you continue to smile through every season of life, stay healthy, and always find reasons to be happy.

May your days be surrounded by love, kindness, and people who truly appreciate you for who you are.

Wishing you nothing but the very best today and always.

Happy Birthday once again. 🤍

I hope this will be one of your most beautiful years yet.`
  }
];
const countdown = setInterval(() => {
  count--;

  if(count === 0){
    clearInterval(countdown);
    makeConfetti();

    setTimeout(() => {
      document.getElementById("countdownPage").classList.add("hidden");
      document.getElementById("wishPage").classList.remove("hidden");
    }, 700);

    return;
  }

  countEl.textContent = count;
}, 1000);

document.getElementById("flame").onclick = function(){
  const music = document.getElementById("bgMusic");
  music.play();

  this.classList.add("out");
  makeConfetti();

  setTimeout(() => {
    document.getElementById("wishPage").classList.add("hidden");
    document.getElementById("slidePage").classList.remove("hidden");
    typeText();
  }, 900);
};

function typeText(){
  clearInterval(typingInterval);

  const textEl = document.getElementById("typedText");
  const imgEl = document.getElementById("slideImg");
  const pageEl = document.getElementById("pageNum");
  const content = document.getElementById("cardContent");
  const slideCard = document.querySelector(".slide-card");

  content.scrollTop = 0;
  imgEl.src = slides[currentSlide].img;
  pageEl.textContent = `Page ${currentSlide + 1} of ${slides.length}`;

  textEl.textContent = "";
  textEl.style.display = "block";
  pageEl.style.display = "block";

  imgEl.style.width = "100%";
  imgEl.style.margin = "0 0 15px 0";
  imgEl.style.borderRadius = "24px";

  // SLIDE 1
  if(currentSlide === 0){
    content.style.overflowY = "hidden";

    slideCard.style.background = "linear-gradient(180deg, #acd6f7)";
    slideCard.style.border = "2px solid #acd6f7";

    imgEl.style.height = "500px";
    imgEl.style.objectFit = "cover";
    imgEl.style.objectPosition = "top";

    textEl.style.display = "none";
    pageEl.style.display = "none";

    stopSakura();
    return;
  }

  // reset warna card untuk slide 2 dan 3
  slideCard.style.background = "rgba(255,255,255,.92)";
  slideCard.style.border = "2px solid #DCEEFF";
  content.style.overflowY = "auto";

  // SLIDE 2
if(currentSlide === 1){
    imgEl.style.height = "300px";
    imgEl.style.objectFit = "cover";
    imgEl.style.objectPosition = "center";

    startSakura();

    setTimeout(()=>{
        typeSlideInsideCard();
    },900);

    return;
}

  // SLIDE 3
  imgEl.style.height = "300px";
  imgEl.style.objectFit = "cover";
  imgEl.style.objectPosition = "center";

  stopSakura();

  setTimeout(() => {
      typeSlideInsideCard();
  }, 900);

  return;
}

function normalTyping(){
  const textEl = document.getElementById("typedText");
  let i = 0;

  typingInterval = setInterval(() => {
    textEl.textContent += slides[currentSlide].text.charAt(i);
    i++;

    if(i >= slides[currentSlide].text.length){
      clearInterval(typingInterval);
    }
  }, 45);
}

function typeSlideInsideCard(){
  const textEl = document.getElementById("typedText");
  const content = document.getElementById("cardContent");

  textEl.textContent = "";
  let i = 0;

  typingInterval = setInterval(() => {
    textEl.textContent += slides[currentSlide].text.charAt(i);
    i++;

    content.scrollTo({
    top: content.scrollHeight,
    behavior: "smooth"
    });

    if(i >= slides[currentSlide].text.length){
      clearInterval(typingInterval);
    }
  }, 45);
}

function nextSlide(){
  if(currentSlide < slides.length - 1){
    currentSlide++;

    if(currentSlide === 2){
      makeConfetti();
    }

    typeText();
  }
}

function prevSlide(){
  if(currentSlide > 0){
    currentSlide--;
    typeText();
  }
}

function startSakura(){
  const bg = document.getElementById("sakura-bg");
  bg.style.display = "block";
  bg.innerHTML = "";

  clearInterval(sakuraInterval);

  sakuraInterval = setInterval(() => {
    createSakuraPetal();
  }, 260);
}

function stopSakura(){
  const bg = document.getElementById("sakura-bg");
  bg.style.display = "none";
  bg.innerHTML = "";
  clearInterval(sakuraInterval);
}

function createSakuraPetal(){
  if(currentSlide !== 1) return;

  const bg = document.getElementById("sakura-bg");
  const petal = document.createElement("div");

  petal.className = "sakura-petal";
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (7 + Math.random() * 5) + "s";

  const colors = ["#fd9bc6","#f5c0d8","#fbd9e7","#bcd6f8"];
  petal.style.background = colors[Math.floor(Math.random()*colors.length)];

  bg.appendChild(petal);

  setTimeout(() => petal.remove(), 12000);
}

function makeConfetti(){
  confettiBurst(55,0);
  confettiBurst(65,160);
  confettiBurst(75,320);
}

function confettiBurst(total, delayStart){
  const colors = ["#6EA8FE","#A9D2FF","#c2dff9","#F5FBFF","#C7E4FF","#89BFFF","#FFFFFF"];

  setTimeout(() => {
    for(let i=0;i<total;i++){
      const piece = document.createElement("div");
      piece.className = "confetti-piece";

      const size = Math.random()*6 + 5;
      piece.style.width = size + "px";
      piece.style.height = size*1.5 + "px";
      piece.style.borderRadius = Math.random()>.5 ? "2px" : "50%";
      piece.style.background = colors[Math.floor(Math.random()*colors.length)];

      const startX = window.innerWidth/2;
      const startY = window.innerHeight*.58;
      const spreadX = (Math.random()-.5)*window.innerWidth*1.35;
      const peakY = -Math.random()*520-260;
      const fallY = window.innerHeight+180;
      const duration = 5600+Math.random()*1200;
      const delay = Math.random()*140;
      const rotate = 400+Math.random()*700;

      piece.style.left = startX + "px";
      piece.style.top = startY + "px";

      document.body.appendChild(piece);

      const start = performance.now()+delay;

      function animate(now){
        const progress = Math.min((now-start)/duration,1);

        if(progress<0){
          requestAnimationFrame(animate);
          return;
        }

        let x,y;

        if(progress<.42){
          const p = progress/.42;
          const softOpen = p*p*(3-2*p);
          x = spreadX*softOpen;
          y = peakY*softOpen;
        }else{
          const p = (progress-.42)/.58;
          x = spreadX;
          y = peakY + fallY*(p*p);
        }

        piece.style.transform = `translate(${x}px,${y}px) rotate(${progress*rotate}deg)`;
        piece.style.opacity = progress>.9 ? String(1-(progress-.9)/.1) : "1";

        if(progress<1){
          requestAnimationFrame(animate);
        }else{
          piece.remove();
        }
      }

      requestAnimationFrame(animate);
    }
  },delayStart);
}