import React, { useEffect, useState } from 'react'
import { Link } from "react-router-dom";
import logo from "../assets/heder/LOGO.png";
import heart from "../assets/heder/HEART.png";
import korzinka from "../assets/heder/KORZINKA.png";

const Header = ({ selectedCategory, setSelectedCategory }) => {
    const [categories, setCategories] = useState([]);

    const fetchCategories = async () => {
        try {
            const res = await fetch("https://dummyjson.com/products/categories");
            const data = await res.json();
            setCategories(data);
        } catch (error) {
            console.log("Error:", error);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    return (
        <div>
            <header className='max-w-[85%] mx-auto mt-6'>
                <nav>
                    <div className='flex justify-between items-center'>

                        <div className='flex items-center gap-10'>
                            <img onClick={() => window.location.href = "/"} src={logo} alt="logo" className="w-[140px] cursor-pointer" />

                            <select
                                className="select select-ghost w-[260px]"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">Все категории</option>

                                {categories.map((cat) => (
                                    <option key={cat.slug} value={cat.slug}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>

                            <label className="input">
                                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                                    <g
                                        strokeLinejoin="round"
                                        strokeLinecap="round"
                                        strokeWidth="0.5"
                                        fill="none"
                                        stroke="currentColor"
                                    >
                                        <circle cx="11" cy="11" r="8"></circle>
                                        <path d="m21 21-4.3-4.3"></path>
                                    </g>
                                </svg>
                                <input type="search" required placeholder="Search" className='w-[200px] py-6' />
                            </label>

                        </div>

                        <div className='flex items-center gap-10'>

                            <Link to="/sevimlilar">
                            <div className='relative'>
                                <span className='hidden absolute -top-2 -right-2 bg-orange-400 rounded-full flex justify-center items-center text-white w-[20px] h-[20px] text-xs'>
                                    0
                                </span>
                                <img src={heart} alt="heart" className="w-[28px]" />
                            </div>

                            </Link>
                            <Link to="/Korzinka">
                            <div className='relative'>
                                <span className='hidden absolute -top-2 -right-2 bg-orange-400 rounded-full flex justify-center items-center text-white w-[20px] h-[20px] text-xs'>
                                    0
                                </span>
                                <img src={korzinka} alt="cart" className="w-[28px]" />
                            </div>
                            </Link>

                        </div>

                    </div>
                </nav>
            </header>
        </div>
    );
};

export default Header;
