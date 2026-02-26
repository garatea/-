window.addEventListener("load", () => {

  const intro = document.querySelector(".intro");
  const whiteBand = document.querySelector(".white-band");
  const logo = document.querySelector(".logo");
  const left = document.querySelector(".left");
  const main = document.querySelector(".main-container");
  const blackFade = document.querySelector(".black-fade");

// ① ロゴフェード
  setTimeout(() => {
    logo.style.opacity = "1";
  }, 300);

  // ② 白圧縮
  setTimeout(() => {
    intro.classList.add("compress");
  }, 1800);

  // ③ 黒フェード
  setTimeout(() => {
    blackFade.classList.add("is-black");
  }, 4000);

  // ④ 白＋ロゴフェードアウト
  setTimeout(() => {
    intro.classList.add("fadeout");
  }, 4600);

  // ③ 黒になったら intro消す＋パン開始
  setTimeout(() => {
  intro.style.display = "none";
  main.classList.add("is-active"); // 先に出す
  left.classList.add("pan");       // そのあとパン
}, 5500);

// 👇 パン終了を検知
  const salonview = document.querySelector(".salonview");

  salonview.addEventListener("transitionend", (e) => {
    if (e.propertyName === "transform") {

      // 2秒止める
      setTimeout(() => {
        main.classList.add("split");
        main.classList.add("normal");
        document.body.style.overflow = "auto";
      }, 2000);

    }
  });

});


/* ===== fade in ===== */
document.addEventListener('DOMContentLoaded', () => {
  const fadeins = document.querySelectorAll('.fadein:not(.no-fade)');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  });

  fadeins.forEach(el => observer.observe(el));
});

/* ===== ABOUT以降ハンバーガーメニュー表示 ===== */
window.addEventListener("load", () => {

  const intro = document.querySelector(".intro");
  const whiteBand = document.querySelector(".white-band");
  const logo = document.querySelector(".logo");
  const left = document.querySelector(".left");
  const main = document.querySelector(".main-container");
  const blackFade = document.querySelector(".black-fade");

// ① ロゴフェード
  setTimeout(() => {
    logo.style.opacity = "1";
  }, 300);

  // ② 白圧縮
  setTimeout(() => {
    intro.classList.add("compress");
  }, 1800);

  // ③ 黒フェード
  setTimeout(() => {
    blackFade.classList.add("is-black");
  }, 4000);

  // ④ 白＋ロゴフェードアウト
  setTimeout(() => {
    intro.classList.add("fadeout");
  }, 4600);

  // ③ 黒になったら intro消す＋パン開始
  setTimeout(() => {
  intro.style.display = "none";
  main.classList.add("is-active"); // 先に出す
  left.classList.add("pan");       // そのあとパン
}, 5500);

// 👇 パン終了を検知
  const salonview = document.querySelector(".salonview");

  salonview.addEventListener("transitionend", (e) => {
    if (e.propertyName === "transform") {

      // 2秒止める
      setTimeout(() => {
        main.classList.add("split");
        main.classList.add("normal");
        document.body.style.overflow = "auto";
      }, 2000);

    }
  });

});


/* ===== fade in ===== */
document.addEventListener('DOMContentLoaded', () => {
  const fadeins = document.querySelectorAll('.fadein:not(.no-fade)');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        observer.unobserve(entry.target);
      }
    });
  });

  fadeins.forEach(el => observer.observe(el));
});

/* ===== ABOUT以降ハンバーガーメニュー表示 ===== */
/* ===== ABOUT以降 nav圧縮 ===== */
window.addEventListener("scroll", () => {
  const aboutTop = document.querySelector("#ABOUT").offsetTop;

  if (window.scrollY >= aboutTop - 10) {
    document.body.classList.add("compact");
  } else {
    document.body.classList.remove("compact");
  }
});