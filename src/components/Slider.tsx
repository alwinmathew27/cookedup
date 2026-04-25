// "use client";
// const Slider = () => {
//     return (
//         <div className=""> Slider
//         </div>
//     )
// }
// export default Slider

// components/Slider.jsx
"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';

const Slider = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Banner data with images and content
    const banners = [
        {
            id: 1,
            image: '/images/banner1.jpg',
            title: 'mango pickles',
            subtitle: 'Discover the latest Items',
            description: 'Up to 20% off on selected items',
            buttonText: 'Shop Now',
            buttonLink: '/shop/summer',
            bgColor: 'bg-gradient-to-r from-purple-900/90 to-pink-900/90'
        },
        {
            id: 2,
            image: '/images/banner2.jpg',
            title: 'New Arrivals',
            subtitle: 'New Items just dropped',
            description: 'Be the first to get our exclusive pieces',
            buttonText: 'Explore food items',
            buttonLink: '/shop/new-arrivals',
            bgColor: 'bg-gradient-to-r from-blue-900/90 to-cyan-900/90'
        },
        {
            id: 3,
            image: '/images/banner3.jpg',
            title: 'Limited Time Offer',
            subtitle: 'Special deals this week',
            description: 'Free shipping on orders over ₹1000',
            buttonText: 'View Deals',
            buttonLink: '/shop/deals',
            bgColor: 'bg-gradient-to-r from-orange-900/90 to-red-900/90'
        }
    ];

    // Auto-play functionality
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prevSlide) => 
                prevSlide === banners.length - 1 ? 0 : prevSlide + 1
            );
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(timer);
    }, [banners.length]);

    // Navigation functions
    const goToPrevious = () => {
        setCurrentSlide(
            currentSlide === 0 ? banners.length - 1 : currentSlide - 1
        );
    };

    const goToNext = () => {
        setCurrentSlide(
            currentSlide === banners.length - 1 ? 0 : currentSlide + 1
        );
    };

    const goToSlide = (slideIndex) => {
        setCurrentSlide(slideIndex);
    };

    return (
        <div className="relative w-full h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] overflow-hidden bg-gray-900">
            {/* Main Slider Container */}
            <div className="relative w-full h-full">
                {banners.map((banner, index) => (
                    <div
                        key={banner.id}
                        className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                            index === currentSlide 
                                ? 'opacity-100 translate-x-0' 
                                : index < currentSlide 
                                ? 'opacity-0 -translate-x-full' 
                                : 'opacity-0 translate-x-full'
                        }`}
                    >
                        {/* Background Image */}
                        <div className="relative w-full h-full">
                            <Image
                                src={banner.image}
                                alt={banner.title}
                                fill
                                className="object-cover"
                                priority={index === 0}
                                quality={90}
                            />
                            
                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 ${banner.bgColor}`} />
                        </div>

                        {/* Content Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-8 md:px-16 lg:px-24">
                            <div className={`text-center text-white max-w-4xl mx-auto transform transition-all duration-1000 delay-300 ${
                                index === currentSlide 
                                    ? 'translate-y-0 opacity-100' 
                                    : 'translate-y-10 opacity-0'
                            }`}>
                                {/* Subtitle */}
                                <p className="text-sm sm:text-base md:text-lg uppercase tracking-wider mb-2 md:mb-4 font-light">
                                    {banner.subtitle}
                                </p>
                                
                                {/* Main Title */}
                                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-5xl font-bold mb-4 md:mb-6 leading-tight">
                                    {banner.title}
                                </h1>
                                
                                {/* Description */}
                                <p className="text-base sm:text-lg md:text-xl mb-6 md:mb-8 opacity-90 max-w-2xl mx-auto">
                                    {banner.description}
                                </p>
                                
                                {/* CTA Button */}
                                <a
                                    href={banner.buttonLink}
                                    className="inline-block bg-white text-gray-900 px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
                                >
                                    {banner.buttonText}
                                    <span className="inline-block ml-2">→</span>
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            <button
                onClick={goToPrevious}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 sm:p-4 rounded-full transition-all duration-300 group"
                aria-label="Previous slide"
            >
                <svg 
                    className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            
            <button
                onClick={goToNext}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white p-3 sm:p-4 rounded-full transition-all duration-300 group"
                aria-label="Next slide"
            >
                <svg 
                    className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform duration-300" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-2 sm:space-x-3">
                {banners.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`transition-all duration-300 ${
                            index === currentSlide
                                ? 'w-8 sm:w-12 h-2 sm:h-3 bg-white rounded-full'
                                : 'w-2 sm:w-3 h-2 sm:h-3 bg-white/50 rounded-full hover:bg-white/75'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Progress Bar (Optional) */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20">
                <div 
                    className="h-full bg-white transition-all duration-300"
                    style={{ 
                        width: `${((currentSlide + 1) / banners.length) * 100}%`,
                        transition: 'width 5s linear'
                    }}
                />
            </div>
        </div>
    );
};

export default Slider;