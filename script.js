const data = {
  A: {
    letterImg: 'assets/images/a.svg',
    text: 'A is for APPLE',
    audio: 'assets/audio/a.mp3'
  },
  B: {
    letterImg: 'assets/images/b.svg',
    text: 'B is for BUTTERFLY',
    audio: 'assets/audio/b.mp3'
  },
  C: {
    letterImg: 'assets/images/c.svg',
    text: 'C is for CAR',
    audio: 'assets/audio/c.mp3'
  },
  D: {
    letterImg: 'assets/images/d.svg',
    text: 'D is for DOG',
    audio: 'assets/audio/d.mp3'
  },
  E: {
    letterImg: 'assets/images/e.svg',
    text: 'E is for EGG',
    audio: 'assets/audio/e.mp3'
  },
  F: {
    letterImg: 'assets/images/f.svg',
    text: 'F is for FLOWER',
    audio: 'assets/audio/f.mp3'
  },
  G: {
    letterImg: 'assets/images/g.svg',
    text: 'G is for GOAT',
    audio: 'assets/audio/g.mp3'
  },
  H: {
    letterImg: 'assets/images/h.svg',
    text: 'H is for HOUSE',
    audio: 'assets/audio/h.mp3'
  },
  I: {
    letterImg: 'assets/images/i.svg',
    text: 'I is for ICE CREAM',
    audio: 'assets/audio/i.mp3'
  },
  J: {
    letterImg: 'assets/images/j.svg',
    text: 'J is for JAR',
    audio: 'assets/audio/j.mp3'
  },
  K: {
    letterImg: 'assets/images/k.svg',
    text: 'K is for KANGAROO',
    audio: 'assets/audio/k.mp3'
  },
  L: {
    letterImg: 'assets/images/l.svg',
    text: 'L is for LEG',
    audio: 'assets/audio/l.mp3'
  },
  M: {
    letterImg: 'assets/images/m.svg',
    text: 'M is for MUG',
    audio: 'assets/audio/m.mp3'
  },
  N: {
    letterImg: 'assets/images/n.svg',
    text: 'N is for NOTEBOOK',
    audio: 'assets/audio/n.mp3'
  },
  O: {
    letterImg: 'assets/images/o.svg',
    text: 'O is for OWL',
    audio: 'assets/audio/o.mp3'
  },
  P: {
    letterImg: 'assets/images/p.svg',
    text: 'P is for PICKAXE',
    audio: 'assets/audio/p.mp3'
  },
  Q: {
    letterImg: 'assets/images/q.svg',
    text: 'Q is for QUEEN',
    audio: 'assets/audio/q.mp3'
  },
  R: {
    letterImg: 'assets/images/r.svg',
    text: 'R is for RAINBOW',
    audio: 'assets/audio/r.mp3'
  },
  S: {
    letterImg: 'assets/images/s.svg',
    text: 'S is for STOOL',
    audio: 'assets/audio/s.mp3'
  },
  T: {
    letterImg: 'assets/images/t.svg',
    text: 'T is for TEA POT',
    audio: 'assets/audio/t.mp3'
  },
  U: {
    letterImg: 'assets/images/u.svg',
    text: 'U is for UMBRELLA',
    audio: 'assets/audio/u.mp3'
  },
  V: {
    letterImg: 'assets/images/v.svg',
    text: 'V is for VEST',
    audio: 'assets/audio/v.mp3'
  },
  W: {
    letterImg: 'assets/images/w.svg',
    text: 'W is for WAGON',
    audio: 'assets/audio/w.mp3'
  },
  X: {
    letterImg: 'assets/images/x.svg',
    text: 'X is for XYLOPHONE',
    audio: 'assets/audio/x.mp3'
  },
  Y: {
    letterImg: 'assets/images/y.svg',
    text: 'Y is for YARN',
    audio: 'assets/audio/y.mp3'
  },
  Z: {
    letterImg: 'assets/images/z.svg',
    text: 'Z is for ZEPPELIN',
    audio: 'assets/audio/z.mp3'
  },
};


function playAlphabet(letter) {
  const info = data[letter];
  if (!info) return;

  const img = document.getElementById('letter-img');
  const text = document.getElementById('example-text');


  // Animate image (pop and fadein)
  img.classList.remove('img-animate', 'img-fadein');
  void img.offsetWidth; // trigger reflow
  img.src = info.letterImg;
  img.classList.add('img-animate', 'img-fadein');

  // Animate text
  text.classList.remove('text-animate');
  void text.offsetWidth;
  text.textContent = info.text;
  text.classList.add('text-animate');

  // Play audio
  const audio = document.getElementById('audio-player');
  audio.src = info.audio;
  audio.play();
}

// Add animation classes via JS for retriggering
const style = document.createElement('style');
style.innerHTML = `
.img-animate { animation: imgBounce 0.7s cubic-bezier(.68,-0.55,.27,1.55); }
.text-animate { animation: fadeInUp 0.8s cubic-bezier(.68,-0.55,.27,1.55); }
`;
document.head.appendChild(style);
