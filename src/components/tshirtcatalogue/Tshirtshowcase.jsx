export default function TshirtCatalog() {

  const tshirts = [
    {
      id: 1,
      name: 'Classic White Tee',
      price: '₹799',
      image: 'https://img.lazcdn.com/g/p/47082bd0530bbe4d95c2f6ae405d64f9.jpg_720x720q80.jpg',
      category: 'Round Neck',
    },
    {
      id: 2,
      name: 'Oversized Black Tee',
      price: '₹999',
      image: 'https://img.lazcdn.com/g/p/47082bd0530bbe4d95c2f6ae405d64f9.jpg_720x720q80.jpg',
      category: 'Oversized',
    },
    {
      id: 3,
      name: 'Premium Polo',
      price: '₹1199',
      image: 'https://img.lazcdn.com/g/p/47082bd0530bbe4d95c2f6ae405d64f9.jpg_720x720q80.jpg',
      category: 'Polo',
    },
    {
      id: 4,
      name: 'Streetwear Drop Shoulder',
      price: '₹1299',
      image: 'https://img.lazcdn.com/g/p/47082bd0530bbe4d95c2f6ae405d64f9.jpg_720x720q80.jpg',
      category: 'Streetwear',
    },
    {
      id: 5,
      name: 'Sports Dry Fit',
      price: '₹899',
      image: 'https://img.lazcdn.com/g/p/47082bd0530bbe4d95c2f6ae405d64f9.jpg_720x720q80.jpg',
      category: 'Sports',
    },
    {
      id: 6,
      name: 'Minimal Beige Tee',
      price: '₹849',
      image: 'https://img.lazcdn.com/g/p/47082bd0530bbe4d95c2f6ae405d64f9.jpg_720x720q80.jpg',
      category: 'Casual',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      {/* HEADER */}
      <div className="flex flex-col items-center justify-center mb-10 text-center">

        <p className="text-4xl md:text-5xl font-black text-gray-500 ">
          Explore T-Shirts
        </p>

        <p className="mt-3 text-gray-500 text-lg max-w-2xl">
          Choose your favorite style and start customizing your perfect t-shirt.
        </p>

      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {tshirts.map((shirt) => (

          <div
            key={shirt.id}
            className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
          >

            {/* IMAGE AREA */}
            <div className="relative bg-gray-50 p-6 overflow-hidden">

              <img
                src={shirt.image}
                className="w-full h-[320px] object-contain transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute top-6 left-6 bg-gray-500 text-white text-xs font-bold px-3 py-1 rounded-full tracking-wide">
                {shirt.category}
              </div>

            </div>

            {/* CONTENT */}
            <div className="p-6 flex flex-col gap-4">

              <div>

                <p className="text-2xl text-black">
                  {shirt.name}
                </p>

                <p className="text-gray-500 mt-1">
                  Premium quality customizable t-shirt.
                </p>

              </div>

              <div className="flex items-center justify-between">

                <button
                  className="px-5 py-2.5 bg-gray-500 hover:bg-grey-700 text-white rounded-xl font-semibold transition-all duration-300 active:scale-95"
                >
                  Buy Now
                </button>

                  <button
                  className="px-5 py-2.5 bg-gray-500 hover:bg-grey-700 text-white rounded-xl font-semibold transition-all duration-300 active:scale-95"
                >
                  Add to cart
                </button>

                 <span className="text-2xl font-black text-black">
                  {shirt.price}
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}
