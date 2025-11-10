'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState('wedding');

  return (
    <section className="gallery-section" style={{ marginBottom: '4rem' }}>
      <div className="toggles">
        <div
          className="button-era"
          onClick={() => setActiveTab('wedding')}
          style={{
            backgroundColor: activeTab === 'wedding' ? 'var(--primary-purple)' : 'transparent',
            cursor: 'pointer',
          }}
        >
          <h6 style={{ color: activeTab === 'wedding' ? 'white' : 'var(--dark-grey)' }}>
            Wedding
          </h6>
        </div>
        <div
          className="button-era"
          onClick={() => setActiveTab('social')}
          style={{
            backgroundColor: activeTab === 'social' ? 'var(--primary-purple)' : 'transparent',
            cursor: 'pointer',
          }}
        >
          <h6 style={{ color: activeTab === 'social' ? 'white' : 'var(--dark-grey)' }}>
            Social
          </h6>
        </div>
        <div
          className="button-era"
          onClick={() => setActiveTab('corporate')}
          style={{
            backgroundColor: activeTab === 'corporate' ? 'var(--primary-purple)' : 'transparent',
            cursor: 'pointer',
          }}
        >
          <h6 style={{ color: activeTab === 'corporate' ? 'white' : 'var(--dark-grey)' }}>
            Corporate
          </h6>
        </div>
        <div
          className="button-era"
          onClick={() => setActiveTab('sports')}
          style={{
            backgroundColor: activeTab === 'sports' ? 'var(--primary-purple)' : 'transparent',
            cursor: 'pointer',
          }}
        >
          <h6 style={{ color: activeTab === 'sports' ? 'white' : 'var(--dark-grey)' }}>
            Sports
          </h6>
        </div>
      </div>
      <div className="album">
        <div className="images-container">
          <div className="images-box">
            <Image
              className="img vertical-img"
              src="/img/img3.jpeg"
              alt="Gallery Image"
              width={400}
              height={600}
            />
            <Image
              className="img medium-img"
              src="/img/img5.jpeg"
              alt="Gallery Image"
              width={400}
              height={400}
            />
            <Image
              className="img horizontal-img"
              src="/img/img2.jpeg"
              alt="Gallery Image"
              width={400}
              height={300}
            />
          </div>
          <div className="images-box">
            <Image
              className="img vertical-img"
              src="/img/img4.png"
              alt="Gallery Image"
              width={400}
              height={600}
            />
            <Image
              className="img img-big horizontal-img"
              src="/img/img6.jpeg"
              alt="Gallery Image"
              width={400}
              height={300}
            />
            <Image
              className="img img-big horizontal-img"
              src="/img/img10.jpeg"
              alt="Gallery Image"
              width={400}
              height={300}
            />
          </div>
          <div className="images-box">
            <Image
              className="img horizontal-img"
              src="/img/img1.jpeg"
              alt="Gallery Image"
              width={400}
              height={300}
            />
            <Image
              className="img horizontal-img"
              src="/img/img8.jpeg"
              alt="Gallery Image"
              width={400}
              height={300}
            />
            <Image
              className="img medium-img"
              src="/img/img7.jpeg"
              alt="Gallery Image"
              width={400}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
