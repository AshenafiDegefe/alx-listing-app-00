import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Pill from '@/components/layout/Pill';
import PropertyCard from '@/components/layout/PropertyCard';
import { PROPERTYLISTINGSAMPLE } from '@/constants/index';

const BACKGROUND_IMAGE_URL = 'public/assets/c811f30edfff8de9c9b079139dd9782018c7e7c0.jpg';

const FILTER_LABELS = [
  "Top Villa",
  "Self Checkin",
  "Free Cancellation",
  "Pool",
  "Pet-Friendly",
  "Unique Stays",
  "New Listings",
];
const PROPERTY_LISTING_SAMPLE = PROPERTYLISTINGSAMPLE;

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      
      
      <main className="flex-grow w-full">
        
        {/* 1. Hero Section Implementation */}
        <section 
          className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-gray-900 rounded-b-3xl overflow-hidden shadow-2xl"
        >
          {/* Background Image */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-all duration-500 ease-in-out"
            style={{ 
              backgroundImage: `url(${BACKGROUND_IMAGE_URL})`,
              transform: 'scale(1.05)', // Subtle zoom for effect
              filter: 'brightness(60%)' // Dark overlay
            }}
          ></div>

          {/* Text Content */}
          <div className="relative text-center text-white p-6 max-w-4xl z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-tighter drop-shadow-lg">
              Find your favorite place here!
            </h2>
            <p className="text-xl md:text-2xl font-light opacity-90 drop-shadow-md">
              The best prices for over 2 million properties worldwide.
            </p>
            <button className="mt-8 px-8 py-3 bg-blue-600 text-white text-lg font-semibold rounded-full shadow-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105">
              Start Exploring
            </button>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8 w-full">
          
          {/* 2. Filter Section Implementation */}
          <section className="mt-6 mb-10">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Quick Filters</h3>
            <div className="flex flex-wrap gap-3 overflow-x-auto pb-4 scrollbar-hide">
              {FILTER_LABELS.map(label => (
                <Pill key={label} label={label} />
              ))}
            </div>
          </section>

          {/* 3. Listing Section Implementation (Updated) */}
          <section className="mt-10">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-3">Featured Properties</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {PROPERTY_LISTING_SAMPLE.map((property, index) => (
                // Using the dedicated PropertyCard component
                <PropertyCard key={index} property={property} />
              ))}
            </div>
          </section>
        </div>
      </main>

     
    </div>
  );
};




  