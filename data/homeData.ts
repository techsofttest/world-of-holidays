export const images = {
  hero: "/hero-sec/dubai.jpg",
  dubai: "/hero-sec/dubai.jpg",
  kerala: "/hero-sec/south-india1.jpg",
  international: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1200&q=85",
  pilgrim: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1000&q=85",
  bali: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=85",
  switzerland: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=85",
  thailand: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=1200&q=85",
  maldives: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=85",
  mountain: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400&q=85",
  about: "/hero-sec/south-india2.jpg",
  gallery1: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=85",
  gallery2: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=85",
  gallery3: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&q=85",
  gallery4: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=85",
  gallery5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=85",
};

export const categories = [
  {
    title: "Dubai Packages",
    image: "/hero-sec/dubai2.jpg",
    number: "01",
  },
  {
    title: "South India Packages",
    image: "/hero-sec/south-india1.jpg",
    number: "02",
  },
  {
    title: "International Packages",
    image: images.international,
    number: "03",
  },
  {
    title: "Pilgrim Tours",
    image: images.pilgrim,
    number: "04",
  },
];

export const destinations = [
  {
    name: "Bali, Indonesia",
    country: "INDONESIA",
    description: "Temples, rice terraces and quiet coastlines.",
    image: images.bali,
  },
  {
    name: "Swiss Alps",
    country: "SWITZERLAND",
    description: "Scenic rail journeys and alpine lakes.",
    image: images.switzerland,
  },
  {
    name: "Thailand",
    country: "THAILAND",
    description: "Vibrant streets, islands and heritage.",
    image: images.thailand,
  },
  {
    name: "Dubai, UAE",
    country: "UAE",
    description: "Modern skylines and desert evenings.",
    image: "/hero-sec/dubai3.png",
  },
  {
    name: "Kerala, India",
    country: "INDIA",
    description: "Backwaters, tea hills and coastal calm.",
    image: "/hero-sec/south-india1.jpg",
  },
  {
    name: "Maldives",
    country: "MALDIVES",
    description: "Overwater villas and crystal lagoons.",
    image: images.maldives,
  },
];

export interface TravelPackage {
  name: string;
  location: string;
  duration: string;
  price: string;
  oldPrice: string;
  discount: string;
  departureDate: string;
  image: string;
  type: string;
}

export const internationalPackages: TravelPackage[] = [
  {
    name: "The Bali Escape: Temples & Coastlines",
    location: "Bali, Indonesia",
    duration: "6 days",
    price: "₹49,900",
    oldPrice: "₹59,900",
    discount: "-17%",
    departureDate: "on Feb 07, 2027",
    image: images.bali,
    type: "International",
  },
  {
    name: "Swiss Alpine Dream: Peaks & Lakes",
    location: "Switzerland",
    duration: "7 days",
    price: "₹1,29,900",
    oldPrice: "₹1,49,900",
    discount: "-13%",
    departureDate: "on Mar 14, 2027",
    image: images.switzerland,
    type: "International",
  },
  {
    name: "Thailand Uncovered: Bangkok & Phuket",
    location: "Bangkok & Phuket",
    duration: "5 days",
    price: "₹39,900",
    oldPrice: "₹46,900",
    discount: "-15%",
    departureDate: "on Jan 22, 2027",
    image: images.thailand,
    type: "International",
  },
  {
    name: "Dubai Skyline & Desert Safari",
    location: "Dubai, UAE",
    duration: "5 days",
    price: "₹44,900",
    oldPrice: "₹54,900",
    discount: "-18%",
    departureDate: "on Feb 19, 2027",
    image: "/hero-sec/dubai.jpg",
    type: "Dubai",
  },
  {
    name: "Maldives Island Retreat",
    location: "Maldives",
    duration: "4 days",
    price: "₹69,900",
    oldPrice: "₹84,900",
    discount: "-18%",
    departureDate: "on Apr 04, 2027",
    image: images.maldives,
    type: "International",
  },
  {
    name: "Paris & Eiffel Romantic Getaway",
    location: "Paris, France",
    duration: "5 days",
    price: "₹1,14,900",
    oldPrice: "₹1,32,900",
    discount: "-14%",
    departureDate: "on May 10, 2027",
    image: images.international,
    type: "Europe",
  },
  {
    name: "Singapore & Sentosa Family Fun",
    location: "Singapore",
    duration: "5 days",
    price: "₹54,900",
    oldPrice: "₹64,900",
    discount: "-15%",
    departureDate: "on Mar 22, 2027",
    image: images.gallery3,
    type: "International",
  },
  {
    name: "Vietnam & Ha Long Bay Cruise",
    location: "Hanoi & Da Nang",
    duration: "6 days",
    price: "₹46,900",
    oldPrice: "₹55,900",
    discount: "-16%",
    departureDate: "on Apr 18, 2027",
    image: images.gallery4,
    type: "International",
  },
];

export const domesticPackages: TravelPackage[] = [
  {
    name: "Kerala Backwaters & Munnar Hills",
    location: "Kerala, India",
    duration: "6 days",
    price: "₹24,900",
    oldPrice: "₹29,900",
    discount: "-17%",
    departureDate: "on Jan 15, 2027",
    image: "/hero-sec/south-india1.jpg",
    type: "South India",
  },
  {
    name: "Kashmir Valley & Dal Lake",
    location: "Srinagar & Gulmarg",
    duration: "6 days",
    price: "₹32,900",
    oldPrice: "₹38,900",
    discount: "-15%",
    departureDate: "on Feb 12, 2027",
    image: images.mountain,
    type: "North India",
  },
  {
    name: "Royal Rajasthan Heritage Trail",
    location: "Jaipur & Udaipur",
    duration: "7 days",
    price: "₹28,900",
    oldPrice: "₹34,900",
    discount: "-17%",
    departureDate: "on Mar 05, 2027",
    image: images.pilgrim,
    type: "Heritage",
  },
  {
    name: "Coorg, Wayanad & Ooty Escape",
    location: "South India",
    duration: "5 days",
    price: "₹19,900",
    oldPrice: "₹24,500",
    discount: "-19%",
    departureDate: "on Jan 28, 2027",
    image: "/hero-sec/south-india2.jpg",
    type: "South India",
  },
  {
    name: "Andaman Islands & Havelock",
    location: "Port Blair & Havelock",
    duration: "5 days",
    price: "₹34,900",
    oldPrice: "₹41,900",
    discount: "-17%",
    departureDate: "on Feb 24, 2027",
    image: "/hero-sec/south-india4.png",
    type: "Islands",
  },
  {
    name: "Goa Beaches & Old Goa Heritage",
    location: "North & South Goa",
    duration: "4 days",
    price: "₹16,900",
    oldPrice: "₹20,500",
    discount: "-18%",
    departureDate: "on Jan 20, 2027",
    image: images.gallery5,
    type: "Beach",
  },
  {
    name: "Himachal: Shimla & Manali",
    location: "Himachal Pradesh",
    duration: "6 days",
    price: "₹22,900",
    oldPrice: "₹27,900",
    discount: "-18%",
    departureDate: "on Feb 08, 2027",
    image: images.gallery2,
    type: "North India",
  },
  {
    name: "Varanasi & Ayodhya Pilgrim Tour",
    location: "Uttar Pradesh",
    duration: "5 days",
    price: "₹21,900",
    oldPrice: "₹25,900",
    discount: "-15%",
    departureDate: "on Mar 12, 2027",
    image: images.gallery1,
    type: "Pilgrim",
  },
];

export const packages = [...internationalPackages, ...domesticPackages];

export const testimonials = [
  {
    name: "Ananya & Rahul",
    place: "Dubai Holiday",
    quote:
      "Every little detail was taken care of. We didn't have to worry about anything. We simply enjoyed every moment of our trip.",
    rating: "5.0",
  },
  {
    name: "Meera Thomas",
    place: "Kerala Escape",
    quote:
      "The entire experience felt personal. From planning to the journey itself, everything was smooth and memorable.",
    rating: "5.0",
  },
  {
    name: "Arjun & Friends",
    place: "Bali Adventure",
    quote:
      "An unforgettable experience. The itinerary, hotels and local experiences were all absolutely wonderful.",
    rating: "5.0",
  },
  {
    name: "Priya & Karthik",
    place: "Swiss Alps",
    quote:
      "Seamless transfers, handpicked stays, and breathtaking views. Best family vacation we have ever taken.",
    rating: "5.0",
  },
  {
    name: "Neha Nair",
    place: "Thailand Tour",
    quote:
      "Thoughtful recommendations and responsive support throughout the trip made all the difference.",
    rating: "5.0",
  },
];
