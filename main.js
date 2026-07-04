// ================================================
// NAVBAR
// ================================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });
}

// ================================================
// SCROLL REVEAL
// ================================================
const revealEls = document.querySelectorAll('.fade-in-up');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

// ================================================
// COMMENTS
// ================================================
const addCommentBtn = document.getElementById('addCommentBtn');
const commenterName = document.getElementById('commenterName');
const commenterText = document.getElementById('commenterText');
const commentsList = document.querySelector('.comments-list');

function createCommentCard(name, text, imgSrc) {
  const card = document.createElement('div');
  card.className = 'comment-card fade-in-up visible';

  const avatar = document.createElement('img');
  avatar.className = 'comment-avatar';
  avatar.alt = name;
  avatar.src =
    imgSrc ||
    `https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop`;

  const body = document.createElement('div');
  body.className = 'comment-body';

  const nameP = document.createElement('p');
  nameP.className = 'comment-name';
  nameP.textContent = name;

  const textP = document.createElement('p');
  textP.className = 'comment-text';
  textP.textContent = text;

  body.appendChild(nameP);
  body.appendChild(textP);

  const like = document.createElement('span');
  like.className = 'comment-like';
  like.dataset.liked = 'false';
  like.textContent = '\u2661';
  like.addEventListener('click', () => toggleLike(like));

  card.appendChild(avatar);
  card.appendChild(body);
  card.appendChild(like);

  return card;
}

if (addCommentBtn && commenterName && commenterText && commentsList) {
  addCommentBtn.addEventListener('click', () => {
    const name = commenterName.value.trim() || 'Anonymous';
    const text = commenterText.value.trim();

    if (!text) {
      commenterText.focus();
      commenterText.style.borderColor = 'var(--burgundy)';
      setTimeout(() => {
        commenterText.style.borderColor = '';
      }, 1200);
      return;
    }

    const card = createCommentCard(name, text);
    const addCommentEl = document.querySelector('.add-comment');
    commentsList.insertBefore(card, addCommentEl);

    commenterName.value = '';
    commenterText.value = '';
  });
}

// Like toggle for existing + new comments
function toggleLike(el) {
  const liked = el.dataset.liked === 'true';
  if (liked) {
    el.dataset.liked = 'false';
    el.textContent = '\u2661';
    el.classList.remove('liked');
  } else {
    el.dataset.liked = 'true';
    el.textContent = '\u2665';
    el.classList.add('liked');
  }
}

document.querySelectorAll('.comment-like').forEach((el) => {
  el.addEventListener('click', () => toggleLike(el));
});

// ================================================
// RANDOM BOX
// ================================================
const randomMessages = [
  "في أنها زوق جدا و بتستحمل الضغط و مش حربوقه ولا بتنقل كلام",
  "بتأثر فيا ان هي ديما بتقف جنب اي حد محتجها وان هي بجد قويه وحساسه وديه حاجه بتأثر في عموما وتخليني عايزه ابقي زيها ",
  "في كل حاجه عمتا جيراني كلهم بيأثروا فيا ولو حد ادايق فيهم بحس اني مخنوقه وعايزه اضرب الي دايقهم. ",
  "بحس أن هي حنينه اوي و قويه و على طول متحمسه و ده اكتر حاجه بحبها فيها ",
  "شغلها جميل اوي بحب شغلك وتولعي الجروب ونهشك الجمبري ليكي🙈",
  "اكتر حاجة بتأثر فيا بحبها فيكي هي عقلانيتك وطريقة تفكيرك وبحب جدا القعدة معاكي وانى احكيلك مشاكلى وتقوليلى رأيك لانى بثق فيه جدا اوى وبحب دايما قعدتنا مع بعض فى ليالى الامتحاناتبجد فرحانه اوى انى اتعرف عليكى 🫶🏻 "
,
  "يارا طيبة اوي و كمان حتي لو تعبانة مش بتبين و تعمل شغلها و عايزة تدوس ف اي حاجة شغالة ف التيم ",
  "ديما بتشجعني بكلامها السكر و مواضيعها كفيلة تتطلعني من اي مود وحش ممكن ابقي فيه الديزاينز بتاعتها بتحسسني إني مصر لسه بخير واخيرا مجرد ما بسمعلها بحس أنه هي مش زي اي حد هي حاجة بيرفكتوا كده بجد ربنا يحفظك.",
  "علاقتها هي و جنى بجد ما شاء الله اللهم بارك ربنا يخليهم لبعض مش عايزة احسدهم😭😭",
  "انها طيبه وهبله وكمان قويه بتعرف تجمع بين شخصيات كتير اوي اللهم بارك شخص عاقل بيعرف ينصح وكمان طفله بتحتاج اللي ينصحها وميخليهاش لدماغها ف عاش ليها والله ",

];

const giftBox = document.getElementById('giftBox');
const messageDisplay = document.getElementById('messageDisplay');
const randomMessage = document.getElementById('randomMessage');
let lastIdx = -1;

giftBox.addEventListener('click', () => {
  // pick a different message each time
  let idx;
  do {
    idx = Math.floor(Math.random() * randomMessages.length);
  } while (idx === lastIdx && randomMessages.length > 1);
  lastIdx = idx;

  // animate lid
  giftBox.classList.add('opened');
  setTimeout(() => giftBox.classList.remove('opened'), 600);

  // fade message
  randomMessage.style.opacity = '0';
  setTimeout(() => {
    randomMessage.textContent = randomMessages[idx];
    randomMessage.style.opacity = '1';
  }, 250);

  // spawn floating hearts
  spawnHearts(giftBox);
});

function spawnHearts(container) {
  const rect = container.getBoundingClientRect();
  const symbols = ['\u2661', '\u2665', '\u2726', '\u2727'];
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = rect.left + rect.width / 2 + (Math.random() * 60 - 30) + 'px';
    heart.style.top = rect.top + rect.height / 2 + 'px';
    heart.style.position = 'fixed';
    heart.style.zIndex = '999';
    heart.style.animationDelay = i * 0.08 + 's';
    heart.style.fontSize = 1 + Math.random() * 0.6 + 'rem';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2200);
  }
}

// ================================================
// ENDING HEARTS
// ================================================
const endingHearts = document.getElementById('endingHearts');
const endingSection = document.getElementById('ending');

let heartsInterval;
const endingObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (!heartsInterval) {
          heartsInterval = setInterval(() => {
            const heart = document.createElement('span');
            heart.className = 'floating-heart';
            heart.textContent = '\u2661';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = '100%';
            heart.style.fontSize = 0.8 + Math.random() * 0.8 + 'rem';
            heart.style.color = Math.random() > 0.5 ? 'var(--gold-light)' : 'var(--burgundy-light)';
            heart.style.animationDuration = 2.5 + Math.random() * 1.5 + 's';
            endingHearts.appendChild(heart);
            setTimeout(() => heart.remove(), 4000);
          }, 400);
        }
      } else {
        clearInterval(heartsInterval);
        heartsInterval = null;
      }
    });
  },
  { threshold: 0.3 }
);
endingObserver.observe(endingSection);

// ================================================
// POLAROID TILT ON HOVER (subtle 3D feel)
// ================================================
document.querySelectorAll('.polaroid, .gallery-polaroid').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotate(0deg) translateY(-6px) scale(1.03) perspective(600px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ================================================
// SMOOTH SCROLL (native, but ensure offset for navbar)
// ================================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
