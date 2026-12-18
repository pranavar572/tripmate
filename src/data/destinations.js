
const destinations = [
  {
    id: 1,
    name: "Munnar",
    state: "Kerala",
    country: "India",
    category: "Hill Station",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    description: "Munnar is a beautiful hill station famous for its green tea plantations, misty mountains and peaceful atmosphere.",
    bestTime: "September to March",
    climate: "Cool and pleasant",
    temperature: "10°C - 25°C",
    attractions: [
      "Tea Gardens",
      "Eravikulam National Park",
      "Mattupetty Dam"
    ],
    railway: "Aluva Railway Station",
    airport: "Cochin International Airport"
  },
  {
    id: 2,
    name: "Manali",
    state: "Himachal Pradesh",
    country: "India",
    category: "Mountain",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23",
    description: "Manali is a popular mountain destination known for its snow-covered peaks, valleys and adventure activities.",
    bestTime: "October to June",
    climate: "Cold and pleasant",
    temperature: "-1°C - 25°C",
    attractions: [
      "Solang Valley",
      "Rohtang Pass",
      "Hadimba Temple"
    ],
    railway: "Joginder Nagar Railway Station",
    airport: "Bhuntar Airport"
  },
  {
    id: 3,
    name: "Goa",
    state: "Goa",
    country: "India",
    category: "Beach",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2",
    description: "Goa is famous for its beautiful beaches, coastal scenery, Portuguese heritage and lively atmosphere.",
    bestTime: "November to February",
    climate: "Warm and tropical",
    temperature: "21°C - 32°C",
    attractions: [
      "Baga Beach",
      "Fort Aguada",
      "Dudhsagar Falls"
    ],
    railway: "Madgaon Railway Station",
    airport: "Manohar International Airport"
  },
  {
    id: 4,
    name: "Paris",
    state: "Île-de-France",
    country: "France",
    category: "City",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    description: "Paris is a beautiful city known for its architecture, museums, cafes and romantic streets.",
    bestTime: "April to June and September to October",
    climate: "Temperate",
    temperature: "5°C - 25°C",
    attractions: [
      "Eiffel Tower",
      "Louvre Museum",
      "Notre-Dame Cathedral"
    ],
    railway: "Gare du Nord",
    airport: "Charles de Gaulle Airport"
  },
  {
    id: 5,
    name: "Bali",
    state: "Indonesia",
    country: "Indonesia",
    category: "Beach",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
    description: "Bali is known for its tropical beaches, temples, rice terraces and beautiful natural landscapes.",
    bestTime: "April to October",
    climate: "Tropical",
    temperature: "24°C - 32°C",
    attractions: [
      "Uluwatu Temple",
      "Ubud",
      "Nusa Penida"
    ],
    railway: "No railway network for tourist travel",
    airport: "Ngurah Rai International Airport"
  },

  {
    id: 6,
    name: "Jaipur",
    state: "Rajasthan",
    country: "India",
    category: "City",
    image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=800&q=85",
    description: "Jaipur, the Pink City, is famous for its royal palaces, historic forts, colourful markets and rich culture.",
    bestTime: "October to March",
    climate: "Hot summers and pleasant winters",
    temperature: "8°C - 35°C",
    attractions: ["Hawa Mahal", "Amber Fort", "City Palace"],
    railway: "Jaipur Junction",
    airport: "Jaipur International Airport"
  },
  {
    id: 7,
    name: "Dubai",
    state: "Dubai",
    country: "United Arab Emirates",
    category: "City",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=85",
    description: "Dubai is a modern city known for its impressive skyscrapers, luxury shopping, desert experiences and beautiful coastline.",
    bestTime: "November to March",
    climate: "Hot desert climate",
    temperature: "15°C - 35°C in the cooler season",
    attractions: ["Burj Khalifa", "Palm Jumeirah", "Dubai Mall"],
    railway: "Dubai Metro is available for city travel. There is no conventional intercity railway for tourist arrivals.",
    airport: "Dubai International Airport"
  },
  {
    id: 8,
    name: "Ooty",
    state: "Tamil Nadu",
    country: "India",
    category: "Hill Station",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=85",
    description: "Ooty is a peaceful hill station famous for its tea gardens, green valleys, beautiful lakes and cool weather.",
    bestTime: "October to June",
    climate: "Cool and pleasant",
    temperature: "5°C - 25°C",
    attractions: ["Ooty Lake", "Botanical Garden", "Doddabetta Peak"],
    railway: "Udhagamandalam Railway Station (Nilgiri Mountain Railway)",
    airport: "Coimbatore International Airport"
  },

  {
    id: 9,
    name: "Kashmir",
    state: "Jammu and Kashmir",
    country: "India",
    category: "Mountain",
    image: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=800&q=85",
    description: "Kashmir is known for its beautiful valleys, snow-covered mountains, peaceful lakes and stunning natural scenery.",
    bestTime: "March to October",
    climate: "Cool summers and cold winters",
    temperature: "0°C - 30°C",
    attractions: ["Dal Lake", "Gulmarg", "Pahalgam"],
    railway: "Srinagar Railway Station (rail connectivity is being developed; check current services)",
    airport: "Sheikh ul-Alam International Airport, Srinagar"
  },
  {
    id: 10,
    name: "Agra",
    state: "Uttar Pradesh",
    country: "India",
    category: "City",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=800&q=85",
    description: "Agra is a historic city famous for the Taj Mahal, Mughal architecture and its rich cultural heritage.",
    bestTime: "October to March",
    climate: "Hot summers and cool winters",
    temperature: "8°C - 40°C",
    attractions: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri"],
    railway: "Agra Cantt Railway Station",
    airport: "Agra Airport"
  },
  {
    id: 11,
    name: "Singapore",
    state: "Singapore",
    country: "Singapore",
    category: "City",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=800&q=85",
    description: "Singapore is a vibrant destination famous for modern architecture, beautiful gardens, shopping and multicultural experiences.",
    bestTime: "February to April",
    climate: "Hot and humid tropical climate",
    temperature: "24°C - 32°C",
    attractions: ["Marina Bay Sands", "Gardens by the Bay", "Sentosa Island"],
    railway: "No direct conventional passenger rail connection from India. Local MRT is available.",
    airport: "Singapore Changi Airport"
  },
  {
    id: 12,
    name: "Maldives",
    state: "Maldives",
    country: "Maldives",
    category: "Beach",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=85",
    description: "The Maldives is a tropical island destination known for turquoise waters, coral reefs, white sandy beaches and beautiful marine life.",
    bestTime: "November to April",
    climate: "Warm tropical climate",
    temperature: "25°C - 31°C",
    attractions: ["Malé", "Maafushi Island", "Baa Atoll"],
    railway: "No railway network",
    airport: "Velana International Airport"
  }



  
];

export default destinations;
