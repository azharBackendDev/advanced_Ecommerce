import Image from 'next/image';
import React from 'react';

const PromotionalBanner: React.FC = () => {
  return (
    <div className="container mx-auto p-4 bg-white py-5">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-gray-600 text-sm font-semibold">Sponsored</h1>
      </div>
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Section 1: Deals on Accessories from Your Top Brands */}
        <div className="flex-1 bg-gradient-to-br from-purple-300 to-blue-300 p-2 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 min-h-[300px] flex flex-col">
          <h2 className="text-black font-bold text-lg md:text-xl mb-2">Deals on accessories from your fep...</h2>
          <div className="grid grid-cols-2 gap-2 flex-grow">

            {/* cart 1 */}
            <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

            
            {/* cart 2 */}
            <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/fe/b1/6a/feb16a8b22b476a526601a75c22ca444.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

            {/* cart 3 */}
            <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/03/8f/fb/038ffb6f32577195949933c0ac89d812.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

            {/* cart 4 */}
            <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/82/26/5f/82265ffa4f6563eb45d7ac2ba14feb44.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

          </div>
          <a href="#" className="text-blue-500 mt-2 block text-sm hover:underline">See all Offers</a>
        </div>

        {/* Section 2: Up to 48% off | Bestselling Laptops */}
        <div className="flex-1 bg-gradient-to-br from-yellow-400 to-yellow-300 p-4 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 min-h-[300px] flex flex-col">
          <h2 className="text-black font-bold text-lg md:text-xl mb-2">Up to 48% off | Bestselling Laptops</h2>
          <div className="flex-grow">
            <Image
              width={800}
              height={600}
              src="https://i.pinimg.com/736x/ec/55/16/ec55162e0c7db03efc8f38bc81c13480.jpg"
              alt="Laptop"
              className="w-full rounded-lg shadow-md object-cover h-48 md:h-56"
            />
          </div>
          <a href="#" className="text-blue-500 mt-2 block text-sm hover:underline">See all Offeres</a>
        </div>

        {/* Section 3: Amaron Dusiness | Wholesale Prices + 10% */}
        <div className="flex-1 bg-gradient-to-br from-yellow-400 to-yellow-300 p-4 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 min-h-[300px] flex flex-col">
          <h2 className="text-black font-bold text-lg md:text-xl mb-2">Amaron Dusiness | wholesaly plices + 10%...</h2>
          <div className="grid grid-cols-2 gap-2 flex-grow">
             {/* cart 1 */}
             <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>


                {/* cart 1 */}
                <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

               {/* cart 1 */}
               <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

             {/* cart 1 */}
             <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

          </div>
          <a href="#" className="text-blue-500 mt-2 block text-sm hover:underline">See all Offeres</a>
        </div>


        {/* Section 4: Sroey */}
        <div className="flex-1 bg-gray-200 p-4 rounded-lg shadow-lg transform transition duration-300 hover:scale-105 min-h-[300px] flex flex-col relative">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-black font-bold text-lg md:text-xl">Sroey</h2>
            <span className="text-gray-500 text-xs">Sponsored</span>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-grow">
               {/* cart 1 */}
               <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

               {/* cart 1 */}
               <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

              {/* cart 1 */}
              <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

               {/* cart 1 */}
               <div>
              <div className="bg-transparent rounded-md  text-center transform transition duration-200 hover:bg-white/10">
                <Image
                  width={100}
                  height={100}
                  src="https://i.pinimg.com/736x/46/43/75/46437511c989265e291878567d2214b3.jpg"
                  alt="Aguul"
                  className="mx-auto h-24 w-auto object-cover border border-white"
                />
              </div>
              <p className="text-white text-sm mt-1">Aguul | Sook 6E</p>
            </div>

          </div>
          <a href="#" className="text-blue-500 mt-2 block text-sm hover:underline">See all Offeres</a>
        </div>
      </div>
    </div>
  );
};

export default PromotionalBanner;