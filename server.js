const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Hotel data - single source of truth for all content
const hotelData = {
  name: 'Hotel Sownthariyam',
  tagline: 'Your Peaceful Retreat Near the Sacred Hills',
  subtitle: 'Experience warm hospitality in the heart of Palani, steps away from the revered Murugan Temple',
  rating: 4.3,
  totalReviews: 966,
  totalRooms: 50,
  templeDistance: '5 MIN',
  yearEstablished: 2010,
  phone: '+91 96779 24333',
  email: 'info@hotelsownthariyam.com',
  address: '18, Railway Feeder Rd, opposite Valluvar Theatre, Anna Nagar, Palani, Tamil Nadu 624601',
  mapCoords: { lat: 10.4522241, lng: 77.5167139 },
  
  rooms: [
    {
      name: 'Standard Room',
      slug: 'standard',
      price: 1500,
      description: 'A cozy, well-appointed room with all essential comforts for a restful stay.',
      image: '/images/room-standard.png',
      amenities: ['AC', 'WiFi', 'TV', 'Attached Bath'],
      size: '200 sq ft',
      guests: 2
    },
    {
      name: 'Deluxe Room',
      slug: 'deluxe',
      price: 2200,
      description: 'Spacious and elegantly furnished with premium bedding and a beautiful city view.',
      image: '/images/room-deluxe.png',
      amenities: ['AC', 'WiFi', 'Smart TV', 'Minibar', 'City View'],
      size: '320 sq ft',
      guests: 3
    },
    {
      name: 'Premium Suite',
      slug: 'suite',
      price: 3500,
      description: 'Our finest accommodation with a separate living area, premium amenities, and panoramic views.',
      image: '/images/room-suite.png',
      amenities: ['AC', 'WiFi', 'Smart TV', 'Minibar', 'Sitting Area', 'Premium Bath'],
      size: '480 sq ft',
      guests: 4
    }
  ],

  amenities: [
    { icon: 'square-parking', title: 'Free Parking', description: 'Spacious parking area for guests with 24/7 security' },
    { icon: 'wifi', title: 'Complimentary WiFi', description: 'High-speed internet access throughout the property' },
    { icon: 'utensils', title: 'Multi-Cuisine Restaurant', description: 'Authentic South Indian & North Indian delicacies' },
    { icon: 'building-2', title: 'Conference Hall', description: 'Fully-equipped hall for meetings and celebrations' },
    { icon: 'snowflake', title: 'Air-Conditioned', description: 'All rooms are centrally air-conditioned for comfort' },
    { icon: 'concierge-bell', title: '24/7 Room Service', description: 'Round-the-clock service at your doorstep' }
  ],

  testimonials: [
    {
      name: 'Rajesh Kumar',
      origin: 'Chennai',
      avatar: '/images/testimonial-1.png',
      rating: 5,
      text: 'Wonderful stay near Palani Temple. The rooms were spotless, staff was very courteous, and the restaurant served delicious food. Highly recommended for pilgrims!'
    },
    {
      name: 'Priya Menon',
      origin: 'Kochi',
      avatar: '/images/testimonial-2.png',
      rating: 4,
      text: 'Clean and comfortable rooms with modern amenities. The proximity to the temple made our trip so convenient. Will definitely visit again.'
    },
    {
      name: 'Suresh Babu',
      origin: 'Bangalore',
      avatar: '/images/testimonial-3.png',
      rating: 5,
      text: 'Best hotel in Palani! The deluxe room was spacious and well-maintained. The staff went out of their way to help us plan our temple visit. Excellent value for money.'
    }
  ],

  nearby: [
    { name: 'Palani Murugan Temple', distance: '1 km', time: '5 min drive' },
    { name: 'Palani Bus Stand', distance: '500 m', time: '2 min walk' },
    { name: 'Palani Railway Station', distance: '1 km', time: '5 min drive' },
    { name: 'Palani Hills', distance: '3 km', time: '10 min drive' }
  ],

  gallery: [
    { src: '/images/gallery-1.png', alt: 'Hotel Exterior View' },
    { src: '/images/gallery-2.png', alt: 'Deluxe Room Interior' },
    { src: '/images/gallery-3.png', alt: 'Restaurant Dining Area' },
    { src: '/images/gallery-4.png', alt: 'Hotel Lobby' },
    { src: '/images/gallery-5.png', alt: 'Room with Temple View' },
    { src: '/images/gallery-6.png', alt: 'Conference Hall' }
  ]
};

// Routes
app.get('/', (req, res) => {
  res.render('index', { hotel: hotelData });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n  🏨 Hotel Sownthariyam website running at:`);
  console.log(`  → http://localhost:${PORT}\n`);
});
