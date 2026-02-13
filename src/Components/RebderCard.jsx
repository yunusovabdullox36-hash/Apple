import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const RenderCard = ({ selectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const [productsByCategory, setProductsByCategory] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchProductsByCategory = async (category) => {
    try {
      const res = await fetch(`https://dummyjson.com/products/category/${category}`);
      const data = await res.json();
      return data.products;
    } catch (err) {
      console.log("Products error:", err);
      return [];
    }
  };

  const loadAllData = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://dummyjson.com/products/categories');
      const cats = await res.json();
      setCategories(cats);

      const result = {};
      for (let cat of cats) {
        const products = await fetchProductsByCategory(cat.slug);
        result[cat.slug] = products;
      }
      setProductsByCategory(result);
    } catch (err) {
      console.log("Categories error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  if (loading) {
    return (
      <div className='flex justify-center items-center py-32'>
        <div className="flex flex-col items-center gap-4">
          <span className="loading loading-spinner loading-lg w-[100px] opacity-50"></span>
          <p className="text-gray-500 text-3xl">Loading...</p>
        </div>
      </div>
    );
  }

  const displayedCategories = selectedCategory
    ? categories.filter(cat => cat.slug === selectedCategory)
    : categories;

  return (
    <div className="max-w-[85%] mx-auto mt-10 space-y-12">
      {!selectedCategory ? (
        displayedCategories.map((category, index) => (
          <div key={index}>
            <h2 className="text-2xl font-bold mb-5 capitalize">{category.name}</h2>

            <div className="grid grid-cols-4 gap-6">
              {productsByCategory[category.slug]
                ?.slice(0, 4)
                .map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-[180px] object-contain mb-3"
                    />

                    <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>

                    <p className="text-gray-500 text-xs mt-1">{item.brand}</p>

                    <div className="flex justify-between items-center mt-3">
                      <span className="text-gray-500 font-bold">${item.price}</span>

                      <Link to={`/cardkom/${item.id}`}>
                        <button className="bg-gray-400 text-white text-sm px-3 py-1 rounded-lg hover:bg-gray-300 transition">
                          Buy
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-5 capitalize">
            {categories.find(cat => cat.slug === selectedCategory)?.name}
          </h2>

          <div className="grid grid-cols-4 gap-6">
            {productsByCategory[selectedCategory]?.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-[180px] object-contain mb-3"
                />

                <h3 className="font-semibold text-sm line-clamp-2">{item.title}</h3>

                <p className="text-gray-500 text-xs mt-1">{item.brand}</p>

                <div className="flex justify-between items-center mt-3">
                  <span className="text-gray-500 font-bold">${item.price}</span>

                  <Link to={`/cardkom/${item.id}`}>
                    <button className="bg-gray-400 text-white text-sm px-3 py-1 rounded-lg hover:bg-gray-300 transition">
                      Buy
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RenderCard;
