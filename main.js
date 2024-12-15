import gsap from 'gsap';

const TL = gsap.timeline();
const circle = document.querySelector('.circle');
const box = document.querySelector('.box');
const stripe = document.querySelector('.stripe');
const windmill = document.querySelector('.windmill');
const covers = document.querySelectorAll('.cover');
const images = document.querySelectorAll('img');
const duration = 0.6;
const coverColor = '#eaeaea';
const angle = 90;
const lines = 7;
const division = 12;
const SECTOR_ANGLE = 360 / division;
const STEP = 100 / lines;
const initialScale = 1.5;

box.addEventListener('click', () => {
  TL.from(covers[0], {
    background: `none`,
    duration: 0,
  })
    .to(images[0], {
      opacity: 0,
      scale: initialScale,
      duration: 0,
    })
    .to(covers[0], {
      background: `linear-gradient(
      ${angle}deg,
      transparent 0%,transparent 0%,
      ${coverColor} 0%,${coverColor}  0%,
      transparent 0%,transparent 100%)`,
      duration: 0,
    })
    .to(covers[0], {
      background: `linear-gradient(
        ${angle}deg,
        transparent 0%,transparent 0%,
        ${coverColor} 0%,${coverColor}  100%,
        transparent 100%,transparent 100%)`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(images[0], {
      opacity: 1,
      duration: 0,
    })
    .to(covers[0], {
      background: `linear-gradient(
          ${angle}deg,
          transparent 0%,transparent 100%,
          ${coverColor} 100%,${coverColor}  100%,
          transparent 100%,transparent 100%)`,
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

circle.addEventListener('click', () => {
  TL.from(covers[1], {
    background: `none`,
    duration: 0,
  })
    .to(images[1], {
      opacity: 0,
      scale: initialScale,
      duration: 0,
    })
    .to(covers[1], {
      background: `conic-gradient(
      transparent 0deg,transparent 0deg,
      ${coverColor} 0deg,${coverColor}  0deg,
      transparent 0deg,transparent 360deg)`,
      duration: 0,
    })
    .to(covers[1], {
      background: `conic-gradient(
        transparent 0deg,transparent 0deg,
      ${coverColor} 0deg,${coverColor}  360deg,
      transparent 360deg,transparent 360deg)`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(images[1], {
      opacity: 1,
      duration: 0,
    })
    .to(covers[1], {
      background: `conic-gradient(
        transparent 0deg,transparent 360deg,
        ${coverColor} 360deg,${coverColor}  360deg,
        transparent 360deg,transparent 360deg)`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(
      images[1],
      {
        scale: 1,
        duration: duration / 2,
        ease: 'power1.out',
      },
      '<'
    );
});
const stripeProps = {
  initial: `
${angle}deg,
transparent 0%,transparent 0%
  `,
  reveal: `
${angle}deg,
transparent 0%,transparent 0%`,
  hide: `
${angle}deg,\n`,
};

for (let i = 0; i < lines; i++) {
  stripeProps.initial += `,\n${coverColor} ${STEP * i}%, ${coverColor}  ${
    STEP * i
  }%,
transparent ${STEP * i}%, transparent ${STEP * (i + 1)}%`;

  stripeProps.reveal += `,\n${coverColor} ${STEP * i}%,${coverColor}  ${
    STEP * (i + 1)
  }%,
transparent ${STEP * (i + 1)}%,transparent ${STEP * (i + 1)}%`;

  stripeProps.hide += `transparent ${STEP * i}%,transparent ${STEP * (i + 1)}%,
${coverColor} ${STEP * (i + 1)}%,${coverColor}  ${STEP * (i + 1)}%,\n`;
}

stripe.addEventListener('click', () => {
  TL.from(covers[2], {
    background: `none`,
    duration: 0,
  })
    .to(images[2], {
      opacity: 0,
      scale: initialScale,
      duration: 0,
    })
    .to(covers[2], {
      background: `linear-gradient(
      ${stripeProps.initial}
      )
      `,
      duration: 0,
    })
    .to(covers[2], {
      background: `linear-gradient(
      ${stripeProps.reveal}
        )`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(images[2], {
      opacity: 1,
      duration: 0,
    })
    .to(covers[2], {
      background: `linear-gradient(
      ${stripeProps.hide}
          transparent 100%,transparent 100%
          )`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(
      images[2],
      {
        scale: 1,
        duration: duration / 2,
        ease: 'power1.out',
      },
      '<'
    );
});

const windmillProps = {
  initial: `transparent 0deg,transparent 0deg`,
  reveal: `transparent 0%,transparent 0%`,
  hide: ``,
};

for (let i = 0; i < division; i++) {
  windmillProps.initial += `,\n${coverColor} ${
    SECTOR_ANGLE * i
  }deg, ${coverColor}  ${SECTOR_ANGLE * i}deg,
transparent ${SECTOR_ANGLE * i}deg, transparent ${SECTOR_ANGLE * (i + 1)}deg`;

  windmillProps.reveal += `,\n${coverColor} ${
    SECTOR_ANGLE * i
  }deg,${coverColor}  ${SECTOR_ANGLE * (i + 1)}deg,
transparent ${SECTOR_ANGLE * (i + 1)}deg,transparent ${
    SECTOR_ANGLE * (i + 1)
  }deg`;

  windmillProps.hide += `transparent ${SECTOR_ANGLE * i}deg,transparent ${
    SECTOR_ANGLE * (i + 1)
  }deg,
${coverColor} ${SECTOR_ANGLE * (i + 1)}deg,${coverColor}  ${
    SECTOR_ANGLE * (i + 1)
  }deg,\n`;
}
console.log(windmillProps.initial);
console.log(windmillProps.reveal);
console.log(windmillProps.hide);

windmill.addEventListener('click', () => {
  TL.from(covers[3], {
    background: `none`,
    duration: 0,
  })
    .to(images[3], {
      opacity: 0,
      scale: initialScale,
      duration: 0,
    })
    .to(covers[3], {
      background: `conic-gradient(
      ${windmillProps.initial}
      )
      `,
      duration: 0,
    })
    .to(covers[3], {
      background: `conic-gradient(
      ${windmillProps.reveal}
        )`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(images[3], {
      opacity: 1,
      duration: 0,
    })
    .to(covers[3], {
      background: `conic-gradient(
      ${windmillProps.hide}
          transparent 100%,transparent 100%
          )`,
      duration: duration / 2,
      ease: 'none',
    })
    .to(
      images[3],
      {
        scale: 1,
        duration: duration / 2,
        ease: 'power1.out',
      },
      '<'
    );
});
