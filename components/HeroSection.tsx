'use client';

import Image from 'next/image';

const eventItems = [
  { name: 'Anniversary', img: '/img/img1.jpeg' },
  { name: 'Weddings', img: '/img/img2.jpeg' },
  { name: 'Birthday', img: '/img/img3.jpeg' },
  { name: 'Sports', img: '/img/img4.png' },
  { name: 'Corporate', img: '/img/img5.jpeg' },
  { name: 'Babyshower', img: '/img/img6.jpeg' },
];

const secondRow = [
  { name: 'Anniversary', img: '/img/img7.jpeg' },
  { name: 'Weddings', img: '/img/img8.jpeg' },
  { name: 'Birthday', img: '/img/img9.jpeg' },
  { name: 'Sports', img: '/img/img10.jpeg' },
  { name: 'Corporate', img: '/img/img1.jpeg' },
  { name: 'Babyshower', img: '/img/img2.jpeg' },
];

const thirdRow = [
  { name: 'Anniversary', img: '/img/img1.jpeg' },
  { name: 'Weddings', img: '/img/img2.jpeg' },
  { name: 'Birthday', img: '/img/img6.jpeg' },
  { name: 'Sports', img: '/img/img1.jpeg' },
  { name: 'Corporate', img: '/img/img2.jpeg' },
  { name: 'Babyshower', img: '/img/img3.jpeg' },
  { name: 'Anniversary', img: '/img/img4.png' },
  { name: 'Weddings', img: '/img/img5.jpeg' },
  { name: 'Birthday', img: '/img/img6.jpeg' },
  { name: 'Sports', img: '/img/img7.jpeg' },
  { name: 'Corporate', img: '/img/img8.jpeg' },
  { name: 'Babyshower', img: '/img/img9.jpeg' },
];

const fourthRow = [
  { name: 'Anniversary', img: '/img/img10.jpeg' },
  { name: 'Weddings', img: '/img/img1.jpeg' },
  { name: 'Birthday', img: '/img/img2.jpeg' },
  { name: 'Sports', img: '/img/img3.jpeg' },
  { name: 'Corporate', img: '/img/img4.png' },
  { name: 'Babyshower', img: '/img/img5.jpeg' },
  { name: 'Anniversary', img: '/img/img6.jpeg' },
  { name: 'Weddings', img: '/img/img7.jpeg' },
  { name: 'Birthday', img: '/img/img2.jpeg' },
  { name: 'Sports', img: '/img/img3.jpeg' },
  { name: 'Corporate', img: '/img/img4.png' },
  { name: 'Babyshower', img: '/img/img5.jpeg' },
];

const fifthRow = [
  { name: 'Anniversary', img: '/img/img6.jpeg' },
  { name: 'Weddings', img: '/img/img7.jpeg' },
  { name: 'Birthday', img: '/img/img8.jpeg' },
  { name: 'Sports', img: '/img/img9.jpeg' },
  { name: 'Corporate', img: '/img/img10.jpeg' },
  { name: 'Babyshower', img: '/img/img1.jpeg' },
  { name: 'Anniversary', img: '/img/img2.jpeg' },
  { name: 'Weddings', img: '/img/img3.jpeg' },
  { name: 'Birthday', img: '/img/img4.png' },
  { name: 'Sports', img: '/img/img5.jpeg' },
  { name: 'Corporate', img: '/img/img6.jpeg' },
  { name: 'Babyshower', img: '/img/img7.jpeg' },
];

export default function HeroSection() {
  return (
    <section data-color="golden" id="hero" className="hero Home section">
      <div style={{ '--clip': '100%' } as React.CSSProperties} className="videosection">
        <video src="/video/bg.mp4" autoPlay muted loop playsInline />
      </div>
      <div style={{ '--clip': '100%' } as React.CSSProperties} className="overlap"></div>
      <div className="content center-div">
        <div className="center-text" style={{ textAlign: 'center' }}>
          <p>
            Turning every celebration <br /> into an unforgettable experience
          </p>
        </div>
        <div className="middle-text">
          {/* First Row - Left Side */}
          <div className="row1 leftr rleft left-side">
            {eventItems.map((item, index) => (
              <div className="items" key={`left-${index}`}>
                <div className="h2">{item.name}</div>
                <div className="photo">
                  <Image src={item.img} alt={item.name} fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Second Row - Right Side */}
          <div className="row1 rightr rright right-side">
            {secondRow.map((item, index) => (
              <div className="items" key={`right-${index}`}>
                <div className="h2">{item.name}</div>
                <div className="photo">
                  <Image src={item.img} alt={item.name} fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Third Row - Second Left Side */}
          <div className="row1 leftr rleft second-left-side">
            {thirdRow.map((item, index) => (
              <div className="items" key={`second-left-${index}`}>
                <div className="h2">{item.name}</div>
                <div className="photo">
                  <Image src={item.img} alt={item.name} fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Fourth Row - Second Right Side */}
          <div className="row1 rightr rright second-right-side">
            {fourthRow.map((item, index) => (
              <div className="items" key={`second-right-${index}`}>
                <div className="h2">{item.name}</div>
                <div className="photo">
                  <Image src={item.img} alt={item.name} fill style={{ objectFit: 'cover' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="down-text">
          <div className="left-text">
            <p>We build big ideas.</p>
            <p>Software. Apps. Tools.</p>
            <p>For real people. Real lives.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
