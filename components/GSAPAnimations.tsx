'use client';

import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function GSAPAnimations() {
  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    // Set initial state
    gsap.set('.center-div', {
      scale: 5,
    });

    // Define the timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.Home',
        start: 'top top',
        end: 'bottom top',
        scrub: 2,
        pin: true,
      },
    });

    // Clip-path animation for video
    tl.to(
      '.videosection',
      {
        '--clip': '0%',
        ease: 'power2.out',
        onUpdate: function () {
          const clipValue = getComputedStyle(
            document.querySelector('.videosection')!
          )
            .getPropertyValue('--clip')
            .trim();
          const navLinks = document.querySelectorAll(
            'header nav .leftcontent .nav-items a'
          );

          if (clipValue === '0%') {
            gsap.to(navLinks, {
              color: 'black',
              duration: 0.3,
              ease: 'power2.out',
            });
          } else {
            gsap.to(navLinks, {
              color: 'white',
              duration: 0.3,
              ease: 'power2.out',
            });
          }
        },
      },
      'mujammil'
    );

    // Overlap animation
    tl.to(
      '.overlap',
      {
        '--clip': '0%',
        ease: 'power2.out',
      },
      'mujammil'
    );

    // Scale animation for center div
    tl.to(
      '.center-div',
      {
        scale: 1,
        ease: 'power2.out',
      },
      'mujammil'
    );

    // Move left row animation
    tl.to(
      '.rleft',
      {
        xPercent: -3,
        ease: 'power2.out',
      },
      'mujju'
    );

    // Move right row animation
    tl.to(
      '.rright',
      {
        xPercent: 3,
        ease: 'power2.out',
      },
      'mujju'
    );

    // Theme color changes for sections
    const heroSection = document.querySelector('#hero');
    if (heroSection) {
      ScrollTrigger.create({
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top-=450px',
        onEnter: () => {
          const themeColor = heroSection.getAttribute('data-color');
          if (themeColor) {
            document.body.setAttribute('data-theme', themeColor);
            const header = document.querySelector('header');
            if (header) header.setAttribute('data-theme', themeColor);
          }
        },
        onEnterBack: () => {
          const themeColor = heroSection.getAttribute('data-color');
          if (themeColor) {
            document.body.setAttribute('data-theme', themeColor);
            const header = document.querySelector('header');
            if (header) header.setAttribute('data-theme', themeColor);
          }
        },
      });
    }

    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
      ScrollTrigger.create({
        trigger: aboutSection,
        start: 'top top',
        end: 'bottom top',
        onEnter: () => {
          const themeColor = aboutSection.getAttribute('data-color');
          if (themeColor) {
            document.body.setAttribute('data-theme', themeColor);
            const header = document.querySelector('header');
            if (header) header.setAttribute('data-theme', themeColor);
          }
        },
        onEnterBack: () => {
          const themeColor = aboutSection.getAttribute('data-color');
          if (themeColor) {
            document.body.setAttribute('data-theme', themeColor);
            const header = document.querySelector('header');
            if (header) header.setAttribute('data-theme', themeColor);
          }
        },
      });
    }

    const homeSection = document.querySelector('.Home');
    if (homeSection) {
      ScrollTrigger.create({
        trigger: homeSection,
        start: 'top top',
        end: 'bottom top',
        onEnter: () => {
          const themeColor = homeSection.getAttribute('data-color');
          if (themeColor) {
            document.body.setAttribute('data-theme', themeColor);
            const header = document.querySelector('header');
            if (header) header.setAttribute('data-theme', themeColor);
          }
        },
        onEnterBack: () => {
          const themeColor = homeSection.getAttribute('data-color');
          if (themeColor) {
            document.body.setAttribute('data-theme', themeColor);
            const header = document.querySelector('header');
            if (header) header.setAttribute('data-theme', themeColor);
          }
        },
      });
    }

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
