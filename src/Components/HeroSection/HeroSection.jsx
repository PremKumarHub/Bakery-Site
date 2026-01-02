import React from 'react'

const HeroSection = () => {
  return (
    <section
      className="w-full h-full bg-covers bg-center"
      style={{ backgroundImage: "url('/assets/hero section image.png')" }}
    >
      <div className="w-full bg-gradient-to-r from-black/70 via-black/30 to-transparent">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 lg:py-36">
          <div className="text-white max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-4">Freshly baked, delicious moments</h1>
            <p className="text-base sm:text-lg text-amber-100 mb-6">Artisanal breads, cakes and pastries made daily with care — delivered to your table.</p>
            <div className="flex flex-wrap gap-3">
              <a href="#products" className="inline-block bg-amber-500 text-white font-semibold px-5 py-3 rounded shadow hover:bg-amber-400 transition">Shop Now</a>
              <a href="#contact" className="inline-block border border-white text-white px-5 py-3 rounded hover:bg-white hover:text-amber-900 transition">Contact Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection