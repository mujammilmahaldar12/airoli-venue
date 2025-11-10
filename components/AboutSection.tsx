'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function AboutSection() {
  return (
    <section data-color="light-green" className="about-section">
      <div className="left-content">
        <h6>Want to turn ideas into reality?</h6>
        <h2>Meet BlingSquare</h2>
        <p>
          At BlingSquare Events, we are passionate about turning ideas into
          reality. We specialize in event planning, design, and execution,
          ensuring that every detail is carefully considered to create
          unforgettable experiences. With a commitment to excellence and a
          dedication to customer satisfaction, we strive to exceed expectations
          and deliver results that exceed our clients&apos; expectations.
        </p>
        <div className="button">
          <Link href="" className="text">
            Read More
          </Link>
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 19 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5.53848 13.7123L12.9631 6.28769M12.9631 6.28769V13.7123M12.9631 6.28769H5.53848"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        </div>
      </div>
      <div className="right-content">
        <div className="box">
          <div className="content">
            <h4>Happy Clients</h4>
            <p>
              Our success is measured by the smiles of our happy clients –
              because every celebration should be stress-free and unforgettable!
            </p>
          </div>
          <div className="img">
            <Image
              src="/img/successfull.png"
              alt="Happy Clients"
              width={100}
              height={100}
            />
          </div>
        </div>
        <div className="box">
          <div className="content">
            <h4>Successful Events</h4>
            <p>
              Great events don&apos;t just happen – they are designed, planned, and
              executed with passion and precision!
            </p>
          </div>
          <div className="img">
            <Image
              src="/img/successfull.png"
              alt="Successful Events"
              width={100}
              height={100}
            />
          </div>
        </div>
        <div className="box">
          <div className="content">
            <h4>Experience</h4>
            <p>
              Years of experience, countless memories created – turning dreams
              into reality, one event at a time!
            </p>
          </div>
          <div className="img">
            <Image
              src="/img/successfull.png"
              alt="Experience"
              width={100}
              height={100}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
