'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Text animation effect
    const elements = document.querySelectorAll('.text');
    elements.forEach((element) => {
      const innerText = element.textContent || '';
      element.innerHTML = '';

      const textContainer = document.createElement('div');
      textContainer.classList.add('block');

      for (let letter of innerText) {
        const letterElement = document.createElement('span');
        letterElement.innerText = letter.trim() === '' ? '\u00A0' : letter;
        letterElement.classList.add('letter');
        textContainer.appendChild(letterElement);
      }
      element.appendChild(textContainer);
      element.appendChild(textContainer.cloneNode(true));
    });

    // Add hover effects
    elements.forEach((element) => {
      element.addEventListener('mouseover', function () {
        element.classList.add('play');
      });

      element.addEventListener('mouseleave', function () {
        element.classList.remove('play');
      });
    });
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header>
      <nav className="desktop-navbar">
        <div className="rightcontent">
          <div
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            id="hamburger"
            onClick={toggleMenu}
          >
            <div className={`toggle ${isMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="logo-container">
            <Image
              src="/img/logo.png"
              alt="Logo"
              className="logo"
              width={100}
              height={80}
              priority
            />
          </div>
        </div>
        <div className="leftcontent">
          <div className="nav-items">
            <div className="dropdown in-mobile-none">
              <Link
                href="#"
                className="text dropdown-toggle"
                style={{
                  color: 'black',
                  height: '2rem',
                  display: 'inline-block',
                  margin: '0px',
                }}
              >
                Venues <span><i className="bi bi-caret-down-fill"></i></span>
              </Link>
              <div className="dropdown-items in-mobile-none">
                <Link href="#" className="text in-mobile-none">
                  - CRWA
                </Link>
                <Link href="#" className="text in-mobile-none">
                  - Airoli
                </Link>
              </div>
            </div>
            <Link href="#" className="text in-mobile-none">
              About
            </Link>
            <Link href="#" className="text in-mobile-none">
              Gallery
            </Link>
            <Link href="#" className="text in-mobile-none">
              Contact
            </Link>
            <div className="enqure-now">
              <Link href="#" className="text" style={{ marginBottom: '25px' }}>
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <div className={`mobile-navbar ${isMenuOpen ? 'active' : ''}`}>
        <span className="border-line"></span>
        <div className={`nav-items ${isMenuOpen ? 'active' : ''}`} id="nav-items">
          <div className="dropdown">
            <Link href="#" className="text dropdown-toggle">
              Venues <span><i className="bi bi-caret-down-fill"></i></span>
            </Link>
            <div className="dropdown-items">
              <Link href="#" className="text">
                - CRWA
              </Link>
              <Link href="#" className="text">
                - Airoli
              </Link>
            </div>
          </div>
          <Link href="#" className="text">
            About
          </Link>
          <Link href="#" className="text">
            Gallery
          </Link>
          <Link href="#" className="text">
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
