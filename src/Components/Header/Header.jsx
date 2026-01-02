import React from 'react';

const Header = () => {
  return (
    <header className='sticky top-0 z-50 bg-amber-900 shadow-lg'>
      <div className='w-full px-8 lg:px-12 py-4 flex items-center justify-between gap-6'>
        {/* Logo - Left */}
        <div className='flex flex-col items-start justify-center flex-shrink-0'>
          <h1 className='text-3xl lg:text-4xl font-bold text-amber-50'>Sweet Crust</h1>
          <p className='text-xs text-amber-100'>Premium Bakery</p>
        </div>
        
        {/* Navigation - Center */}
        <nav className='hidden lg:flex flex-1 justify-center'>
          <ul className='flex gap-8 xl:gap-10 items-center'>
            <li><a href='#cakes' className='text-amber-100 font-semibold text-sm tracking-wide hover:text-white hover:scale-105 transition transform duration-300'>CAKES</a></li>
            <li><a href='#breads' className='text-amber-100 font-semibold text-sm tracking-wide hover:text-white hover:scale-105 transition transform duration-300'>BREADS</a></li>
            <li><a href='#pastries' className='text-amber-100 font-semibold text-sm tracking-wide hover:text-white hover:scale-105 transition transform duration-300'>PASTRIES</a></li>
            <li><a href='#cookies' className='text-amber-100 font-semibold text-sm tracking-wide hover:text-white hover:scale-105 transition transform duration-300'>COOKIES</a></li>
            <li><a href='#contact' className='text-amber-100 font-semibold text-sm tracking-wide hover:text-white hover:scale-105 transition transform duration-300'>CONTACT</a></li>
          </ul>
        </nav>

        {/* Actions - Right */}
        <div className='flex items-center gap-3 lg:gap-4 flex-shrink-0'>
          <button className='text-amber-50 font-semibold text-xs px-4 py-2 hover:bg-amber-700 transition duration-300 rounded hidden sm:block'>LOGIN</button>
          <button className='text-amber-50 font-semibold text-xs px-4 py-2 hover:bg-amber-700 transition duration-300 rounded hidden sm:block'>REGISTER</button>
          <button className='text-xl lg:text-2xl text-amber-100 hover:text-white transition duration-300 px-2 py-2'>🔍</button>
          <button className='relative text-xl lg:text-2xl text-amber-100 hover:text-white transition duration-300 px-2 py-2'>
            🛒
            <span className='absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center font-bold'>1</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
