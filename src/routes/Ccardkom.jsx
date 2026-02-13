import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Ccardkom = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const openModal = () => setIsModalOpen(true);

    const closeModal = () => setIsModalOpen(false);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                const data = await res.json();
                console.log("Product data:", data);
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError(err. message || "ihslamydi boshqata fayl ochib yoz");
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div className='flex justify-center items-center'><span className="loading loading-spinner loading-xl "></span></div>;
    return (
        <div>

            <div className="max-w-[85%] mx-auto mt-10 mb-10">
                <div className="grid grid-cols-2 gap-10">

                    <div>
                        <div className="bg-white rounded-lg p-4 mb-4">
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="w-full h-96 object-contain"
                            />
                        </div>

                        {product.images && (
                            <div className="grid grid-cols-4 gap-2">
                                {product.images.slice(0, 4).map((img, idx) => (
                                    <div key={idx} className="bg-white rounded-lg p-2 cursor-pointer hover:shadow-md">
                                        <img
                                            src={img}
                                            alt={`product-${idx}`}
                                            className="w-full h-24 object-contain"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{product.title}</h1>

                        <p className="text-gray-500 text-sm mb-4">{product.brand}</p>

                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-2xl font-bold text-gray-700">${product.price}</span>
                            {product.discountPercentage && (
                                <span className="bg-gray-500 text-white px-3 py-1 rounded">
                                    -{Math.round(product.discountPercentage)}%
                                </span>
                            )}
                        </div>

                        <div className="flex items-center gap-2 mb-6">
                            <span className="text-gray-400">★ {product.rating || "N/A"}</span>
                            <span className="text-gray-500">({product.reviews?.length || 0} sharhlar)</span>
                        </div>

                        <p className="text-gray-700 mb-6 leading-relaxed">
                            {product.description}
                        </p>

                        <div className="bg-gray-100 p-4 rounded-lg mb-6">
                            <h3 className="font-bold mb-2">Xususiyatlari:</h3>
                            <ul className="text-sm text-gray-600 space-y-1">
                                {product.tags && product.tags.map((tag, idx) => (
                                    <li key={idx}>• {tag}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex gap-4">
                            <button className="flex-1 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
                                Savatchaga qo'shish
                            </button>
                            <button onClick={openModal} className="flex-1 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition">
                                Sotib olish
                            </button>

                            {isModalOpen && (
                                <div style={{
                                    position: "fixed",
                                    top: 0,
                                    left: 0,
                                    width: "100%",
                                    height: "100%",
                                    backgroundColor: "rgba(0,0,0,0.5)",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center"
                                }}>
                                    <div style={{
                                        background: "white",
                                        padding: "20px",
                                        borderRadius: "8px",
                                        minWidth: "300px"
                                    }}>
                                        <img src={product.thumbnail} alt="" />
                                        <h1 className="text-xl font-bold">{product.title}</h1>
                                        <h2>buyurtmangiz qabul qilinid</h2>
                                        <p>Tabriklaymiz...</p>
                                        <button onClick={() => window.location.href = "/"} style={{ marginTop: "10px", padding: "5px 10px",borderRadius: "4px", backgroundColor: "black", color: "white", fontWeight: "bold" }}>
                                            Asosoiyga qaytish
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Ccardkom;
