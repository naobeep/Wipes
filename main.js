import gsap from 'gsap';

const TL = gsap.timeline();
const wipes = document.querySelectorAll('.wipe');
const covers = document.querySelectorAll('.cover');
const images = document.querySelectorAll('img');
const duration = 0.6;
const coverColor = '#eaeaea';
const angle = 90;
const lines = 5;
const division = 3;
const SECTOR_ANGLE = 360 / division;
const initialScale = 1.5;

function checkArray(arr) {
  return arr.includes('stripe')
    ? { type: 'stripe', lines, step: 100 / lines }
    : arr.includes('windmill')
    ? { type: 'windmill', division }
    : { type: 'stripe', lines: 1, step: 100 };
}

for (const [i, wipe] of Object.entries(wipes)) {
  const list = Array.from(wipe.classList);
  const props = checkArray(list);

  switch (props.type) {
    case 'stripe':
      console.log('type : stripe');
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
      console.log(wipe, props.lines);

      for (let j = 0; j < props.lines; j++) {
        stripeProps.initial += `,\n${coverColor} ${props.step * j}%, ${coverColor}  ${
          props.step * j
        }%,
      transparent ${props.step * j}%, transparent ${props.step * (j + 1)}%`;

        stripeProps.reveal += `,\n${coverColor} ${props.step * j}%,${coverColor}  ${
          props.step * (j + 1)
        }%,
      transparent ${props.step * (j + 1)}%,transparent ${props.step * (j + 1)}%`;

        stripeProps.hide += `transparent ${props.step * j}%,transparent ${
          props.step * (j + 1)
        }%,
        ${coverColor} ${props.step * (j + 1)}%,${coverColor}  ${props.step * (j + 1)}%,\n`;
      }

      wipe.addEventListener('click', () => {
        TL.from(covers[i], {
          background: `none`,
          duration: 0,
        })
          .to(images[i], {
            opacity: 0,
            scale: initialScale,
            duration: 0,
          })
          .to(covers[i], {
            background: `linear-gradient(
              ${stripeProps.initial}
              )
              `,
            duration: 0,
          })
          .to(covers[i], {
            background: `linear-gradient(
              ${stripeProps.reveal}
              )`,
            duration: duration / 2,
            ease: 'none',
          })
          .to(images[i], {
            opacity: 1,
            duration: 0,
          })
          .to(covers[i], {
            background: `linear-gradient(
            ${stripeProps.hide}
                transparent 100%,transparent 100%
                )`,
            duration: duration / 2,
            ease: 'none',
          })
          .to(
            images[i],
            {
              scale: 1,
              duration: duration / 2,
              ease: 'power1.out',
            },
            '<'
          );
      });

      break;
    case 'windmill':
      console.log('type : windmill');
      const windmillProps = {
        initial: `transparent 0deg,transparent 0deg`,
        reveal: `transparent 0%,transparent 0%`,
        hide: ``,
      };

      for (let j = 0; j < props.division; j++) {
        windmillProps.initial += `,\n${coverColor} ${
          SECTOR_ANGLE * j
        }deg, ${coverColor}  ${SECTOR_ANGLE * j}deg,
      transparent ${SECTOR_ANGLE * j}deg, transparent ${
          SECTOR_ANGLE * (j + 1)
        }deg`;

        windmillProps.reveal += `,\n${coverColor} ${
          SECTOR_ANGLE * j
        }deg,${coverColor}  ${SECTOR_ANGLE * (j + 1)}deg,
      transparent ${SECTOR_ANGLE * (j + 1)}deg,transparent ${
          SECTOR_ANGLE * (j + 1)
        }deg`;

        windmillProps.hide += `transparent ${SECTOR_ANGLE * j}deg,transparent ${
          SECTOR_ANGLE * (j + 1)
        }deg,
      ${coverColor} ${SECTOR_ANGLE * (j + 1)}deg,${coverColor}  ${
          SECTOR_ANGLE * (j + 1)
        }deg,\n`;
      }

      wipe.addEventListener('click', () => {
        TL.from(covers[i], {
          background: `none`,
          duration: 0,
        })
          .to(images[i], {
            opacity: 0,
            scale: initialScale,
            duration: 0,
          })
          .to(covers[i], {
            background: `conic-gradient(
            ${windmillProps.initial}
            )
            `,
            duration: 0,
          })
          .to(covers[i], {
            background: `conic-gradient(
            ${windmillProps.reveal}
              )`,
            duration: duration / 2,
            ease: 'none',
          })
          .to(images[i], {
            opacity: 1,
            duration: 0,
          })
          .to(covers[i], {
            background: `conic-gradient(
            ${windmillProps.hide}
                transparent 100%,transparent 100%
                )`,
            duration: duration / 2,
            ease: 'none',
          })
          .to(
            images[i],
            {
              scale: 1,
              duration: duration / 2,
              ease: 'power1.out',
            },
            '<'
          );
      });
      break;

    default:
      break;
  }
}
