import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import Flip from 'gsap/Flip';
import Draggable from 'gsap/Draggable';

const TL = gsap.timeline();
const circle = document.querySelector('.circle');
const box = document.querySelector('.box');
const covers = document.querySelectorAll('.cover');
const images = document.querySelectorAll('img');
const duration = 0.6;
const coverColor = '#eaeaea';
const angle = 90;

circle.addEventListener('click', () => {
  TL.from(covers[0], {
    background: `none`,
    duration: 0,
  })
    .to(images[0], {
      opacity: 0,
      scale: 1.1,
      duration: 0,
    })
    .to(covers[0], {
      background: `conic-gradient(
      transparent 0deg,transparent 0deg,
      ${coverColor} 0deg,${coverColor}  0deg,
      transparent 0deg,transparent 360deg)`,
      duration: 0,
    })
    .to(covers[0], {
      background: `conic-gradient(
        transparent 0deg,transparent 0deg,
      ${coverColor} 0deg,${coverColor}  360deg,
      transparent 360deg,transparent 360deg)`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(images[0], {
      opacity: 1,
      duration: 0,
    })
    .to(covers[0], {
      background: `gradient(
        transparent 0deg,transparent 360deg,
        ${coverColor} 360deg,${coverColor}  360deg,
        transparent 360deg,transparent 360deg)`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(
      images[0],
      {
        scale: 1,
        duration: duration / 2,
        ease: 'power1.out',
      },
      '<'
    );
});

box.addEventListener('click', () => {
  TL.from(covers[1], {
    background: `none`,
    duration: 0,
  })
    .to(images[1], {
      opacity: 0,
      duration: 0,
    })
    .to(covers[1], {
      background: `linear-gradient(
      ${angle}deg,
      transparent 0%,transparent 0%,
      ${coverColor} 0%,${coverColor}  0%,
      transparent 0%,transparent 100%)`,
      duration: 0,
    })
    .to(covers[1], {
      background: `linear-gradient(
        ${angle}deg,
        transparent 0%,transparent 0%,
        ${coverColor} 0%,${coverColor}  100%,
        transparent 100%,transparent 100%)`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(images[1], {
      opacity: 1,
      duration: 0,
    })
    .to(covers[1], {
      background: `linear-gradient(
          ${angle}deg,
          transparent 0%,transparent 100%,
          ${coverColor} 100%,${coverColor}  100%,
          transparent 100%,transparent 100%)`,
      duration: duration / 2,
      ease: 'none',
    });
});
