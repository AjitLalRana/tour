import React from 'react';
// import parashnath from '../../public/destinations/parashnath.webp';
// import lodhWaterfall from '../../public/destinations/lodh-waterfall.jpeg';
// import patratu from '../../public/destinations/patratu.jpg';
// import padmaFort from '../../public/destinations/padma-fort.jpg';
// import netarhat from '../../public/destinations/netarhat.jpeg';
// import hundruFall from '../../public/destinations/hundru-falls.webp';
// import parashnath from '@/assets/parashnath.webp';



// import lodhWaterfall from '@/assets/lodh-waterfalls.jpeg';
// import patratu from '@/assets/patratu.jpg';
// import padmaFort from '@/assets/padma-fort.jpg';
// import netarhat from '@/assets/netarhat.jpeg';
// import cultural from '@/assets/Cultural-Heritage.webp';
// import devghar from '@/assets/devghar.jpg';
// import belta from '@/assets/belta-national-park.jpg';
// import hundruFall from '@/assets/hundru-falls.webp';

import DestinationCard from '../components/DestinationCard';

const destinations= [
  {
    id: 'parashnath',
    name: 'Parashnath',
    location: ' Giridih, Jharkhand',
    description: 'Parasnath is famous as Sammed Shikhar, the most important and sacred pilgrimage site for Jains, where 20 of the 24 Jain Tirthankaras, including the 23rd, Parshvanath, attained moksha (salvation).The site features many Jain temples scattered across the hills.',
    image: '/destinations/parashnath.webp',
  },
  {
    id: 'lodh-waterfalls',
    name: 'Logh Waterfalls',
    location: 'Latehar, Jharkhand',
    description: 'It is located on the Burha River, deep in the forest of the Latehar district the Chota Nagpur Plateau.[4] The Lodh Falls is a tiered waterfall with multiple distinct drops in a relatively close succession.',
    image: '/destinations/lodh-waterfalls.jpeg',
  },
  {
    id: 'patratu-valley',
    name: 'Patratu Valley',
    location: 'Ranchi, Jharkhand',
    description: 'Patratu valley is in Ranchi kanke road. It is about 35 km far from Ranchi railway station. It is famous for its natural beauty. The road is in hairpin band which is very adventurous.',
    image: '/destinations/patratu.jpg',
  },
  {
    id: 'padma-fort',
    name: 'Padma Fort',
    location: 'Padma, Hazaribagh',
    description: ' Padma is historically known for the Padma Fort (also called Padma Kila or Hawamahal), which served as the seat of the Ramgarh Raj family during the British period. The estate was largely managed by Bhumihar Jamindar families.',
    image: '/destinations/padma-killa.jpg',
  },
  {
    id: 'hundru-falls',
    name: 'Hundru Falls',
    location: 'Ranchi, jharkhand',
    description: 'The Hundru Falls Ranchi is created on the course of the Subarnarekha River, where is falls from a height of 320 feet creating the highest water falls of the state.',
    image: '/destinations/hundru-fall.webp',
  },
  {
    id: 'netarhat',
    name: 'Netarhat',
    location: 'Netarhat, Jharkhand',
    description: 'Netarhat is a popular hill station and tourist destination in the Latehar district of the Indian state of Jharkhand, known as the "Queen of Chotanagpur" for its natural beauty',
    image: '/destinations/netarhat.jpeg',
  },
  
  
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-20" style={{
    background: "linear-gradient(90deg, rgba(13,18,18,1) 0%, rgba(87,125,115,1) 50%, rgba(56,56,5,1) 100%)"
  }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Explore Amazing
            <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Destinations
            </span>
          </h2>
          <p className="text-xl text-white max-w-3xl mx-auto">
            Discover world-famous landmarks and hidden gems. Select your favorite destinations 
            to create your personalized travel itinerary.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div
              key={destination.id}
              className="animate-fade-in "
              style={{ animationDelay: `${index * 0.1}s` }}
            >
                
              <DestinationCard destination={destination} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <p className="text-lg text-white mb-6">
            Can't find what you're looking for?
          </p>
          <div className=" flex flex-col items-center justify-center gap-2 md:flex-row md:gap-4">
            <button className="travel-button px-8 py-3 rounded-full bg-amber-300 text-black font-semibold shadow-xl hover:scale-95  hover:shadow-lg shadow-neutral-600 transition-all duration-300">
              View More Destinations
            </button>
            <button className="px-8 py-3 rounded-full bg-amber-300 text-black font-semibold shadow-xl hover:scale-95  hover:shadow-lg shadow-neutral-600 transition-all duration-300">
              Suggest a Place
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Destinations;