import React from 'react'

const CategoriesSection = () => {
  const products = [
    {
      id: 1,
      name: 'Whole Grain Bread',
      price: 40,
      image: '/assets/istockphoto-1146521387-1024x1024.jpg'
    },
    {
      id: 2,
      name: 'Whole Grain Bread',
      price: 40,
      image: '/assets/istockphoto-1164282252-1024x1024.jpg'
    },
    {
      id: 3,
      name: 'Whole Grain Bread',
      price: 40,
      image: '/assets/istockphoto-1194530915-1024x1024.jpg'
    },
    {
      id: 4,
      name: 'Artisan Sourdough',
      price: 45,
      image: '/assets/istockphoto-1217952872-1024x1024.jpg'
    },
    {
      id: 5,
      name: 'Chocolate Croissant',
      price: 35,
      image: '/assets/istockphoto-1303119992-1024x1024.jpg'
    },
    {
      id: 6,
      name: 'Berry Tart',
      price: 50,
      image: '/assets/istockphoto-1444922691-1024x1024.jpg'
    }
  ]

  return (
    <section className='py-16 px-6 bg-gray-50'>
      <div className='max-w-7xl mx-auto'>
        <h2 className='text-4xl font-extrabold text-gray-900 mb-12'>Our Collections</h2>
        
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
          {products.map((product) => (
            <div key={product.id} className='bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition duration-300'>
              {/* Image Container */}
              <div className='relative h-72 bg-gray-800 overflow-hidden'>
                <img 
                  src={product.image} 
                  alt={product.name}
                  className='w-full h-full object-cover hover:scale-105 transition duration-300'
                />
              </div>

              {/* Content Container */}
              <div className='p-5'>
                {/* Price and Info Icon */}
                <div className='flex justify-between items-center mb-4'>
                  <span className='text-white text-2xl font-bold'>${product.price}</span>
                  <button className='w-8 h-8 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-gray-900 transition'>
                    ℹ
                  </button>
                </div>

                {/* Product Name */}
                <h3 className='text-white font-semibold text-lg mb-4'>{product.name}</h3>

                {/* Add Button */}
                <button className='w-full bg-orange-500 text-white font-bold py-2 rounded hover:bg-orange-600 transition duration-300'>
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CategoriesSection