import { MapPin, Star, Clock, Plane } from "lucide-react";
import Image from "next/image";
import AddPackageBtn from "./AddPackageBtn";
import { notFound } from "next/navigation";

const touristPlaces = [
  {
    _id: "1",
    name: "Agra",
    city: "Agra",
    state: "Uttar Pradesh",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&auto=format&fit=crop&q=100&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWdyYXxlbnwwfHwwfHx8MA%3D%3D",
    tours: "5",
    slug: "agra",
    url: "/destination/agra/",
    price: "9,999",
    description:
      "Home to the iconic Taj Mahal, Agra showcases magnificent Mughal architecture, historic forts, and vibrant local markets.",
  },

  {
    _id: "2",
    name: "Jodhpur",
    city: "Jodhpur",
    state: "Rajasthan",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1569096610945-1a094be04c74?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8am9kaHB1cnxlbnwwfHwwfHx8MA%3D%3D",
    tours: "4",
    slug: "jodhpur",
    url: "/destination/jodhpur/",
    price: "11,499",
    description:
      "Known as the Blue City, Jodhpur offers grand forts, royal palaces, colorful streets, and authentic Rajasthani culture.",
  },

  {
    _id: "3",
    name: "India Gate",
    city: "New Delhi",
    state: "Delhi",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWElMjBnYXRlfGVufDB8fDB8fHww",
    tours: "3",
    slug: "india-gate",
    url: "/destination/india-gate/",
    price: "7,999",
    description:
      "India Gate is a historic war memorial and one of Delhi's most visited landmarks, surrounded by beautiful gardens.",
  },

  {
    _id: "4",
    name: "Kashi",
    city: "Varanasi",
    state: "Uttar Pradesh",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1627938823193-fd13c1c867dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8a2FzaGl8ZW58MHx8MHx8fDA%3D",
    tours: "5",
    slug: "kashi-vishwanath",
    url: "/destination/kashi-vishwanath/",
    price: "8,499",
    description:
      "Experience spirituality at Kashi Vishwanath Temple and witness the mesmerizing Ganga Aarti in Varanasi.",
  },

  {
    _id: "5",
    name: "Golden Temple",
    city: "Amritsar",
    state: "Punjab",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1583821017783-4333717df070?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdvbGRlbiUyMHRlbXBsZXxlbnwwfHwwfHx8MA%3D%3D",
    tours: "4",
    slug: "golden-temple",
    url: "/destination/golden-temple/",
    price: "9,499",
    description:
      "The Golden Temple is Sikhism's holiest shrine, admired for its stunning golden structure and peaceful atmosphere.",
  },

  {
    _id: "6",
    name: "Kedarnath",
    city: "Kedarnath",
    state: "Uttarakhand",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1772639340183-150d399c2085?w=500&auto=format&fit=crop&q=100&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGtlZGFybmF0aCUyMHRlbXBsZXxlbnwwfDB8MHx8fDA%3D",
    tours: "2",
    slug: "kedarnath",
    url: "/destination/kedarnath/",
    price: "12,999",
    description:
      "Kedarnath is one of the most sacred Hindu pilgrimage sites, famous for the ancient Kedarnath Temple surrounded by the majestic Himalayas.",
  },

  {
    _id: "7",
    name: "Jaisalmer",
    city: "Jaisalmer",
    state: "Rajasthan",
    country: "India",
    imageUrl:
      "https://media.istockphoto.com/id/1160319335/photo/tourist-enjoy-camel-ride-at-thar-desert-jaisalmer-rajasthan-at-sunset-with-view-of-camel.webp?a=1&b=1&s=612x612&w=0&k=20&c=UyS83kZfmNjl-a7VTgMVx64wmtE_Lf--qhElQaJ_UvI=",
    tours: "5",
    slug: "jaisalmer",
    url: "/destination/jaisalmer/",
    price: "12,999",
    description:
      "Explore the Golden City with its majestic fort, desert safaris, camel rides, and breathtaking sunsets.",
  },

  {
    _id: "8",
    name: "Red Fort",
    city: "Delhi",
    state: "Delhi",
    country: "India",
    imageUrl:
      "https://media.istockphoto.com/id/501905872/photo/red-fort-delhi-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=nuIavlSeYxEMlOQ0q0jGahQKr3xPoxcwEooKLZVC2WY=",
    tours: "4",
    slug: "red-fort",
    url: "/destination/red-fort/",
    price: "10,499",
    description:
      "The Red Fort is a historic Mughal fort in Delhi, symbolizing India’s rich heritage and independence.",
  },

  {
    _id: "9",
    name: "Pushkar",
    city: "Pushkar",
    state: "Rajasthan",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/flagged/photo-1586176182329-f901b80d3bd0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHVzaGthcnxlbnwwfHwwfHx8MA%3D%3D",
    tours: "2",
    slug: "pushkar",
    url: "/destination/pushkar/",
    price: "8,999",
    description:
      "Pushkar is known for its sacred lake, Brahma Temple, colorful bazaars, and the world-famous camel fair.",
  },

  {
    _id: "10",
    name: "Ajmer",
    city: "Ajmer",
    state: "Rajasthan",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1646559120826-a5ceb93c74b3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YWptZXJ8ZW58MHx8MHx8fDA%3D",
    tours: "3",
    slug: "ajmer",
    url: "/destination/ajmer/",
    price: "8,499",
    description:
      "Ajmer is home to the revered Ajmer, attracting pilgrims and travelers from around the world.",
  },
  {
    _id: "11",
    name: "Hawa Mahal",
    city: "Jaipur",
    state: "Rajasthan",
    country: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGF3YSUyMG1haGFsfGVufDB8fDB8fHww",
    tours: "3",
    slug: "hawa-mahal",
    url: "/destination/hawa-mahal/",
    price: "10,999",
    description:
      "Hawa Mahal is Jaipur's iconic Palace of Winds, famous for its unique honeycomb facade and royal heritage.",
  },
];

const DestinationDescription = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  // const dispatch = useDispatch();

  const destination = touristPlaces.find((place) => place.slug === slug);

  if (!destination) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-linear-to-b from-sky-50 to-white">
      {/* Hero Section */}
      <div className="relative h-125 overflow-hidden">
        <Image
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover"
          width={1200}
          height={1000}
          loading="eager"
          quality={75}
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute bottom-10 left-10 text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            {destination.name}
          </h1>
          <p className="flex items-center gap-2 text-lg mb-3">
            <MapPin size={20} />
            {destination.city}, {destination.state}
          </p>
          <div className="flex items-center gap-6 text-lg">
            <span className="flex items-center gap-2">
              <Star className="fill-yellow-400 text-yellow-400" size={20} />
              4.9 Rating
            </span>

            <span className="flex items-center gap-2">
              <Plane size={25} />
              {destination.tours}+ Tours
            </span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid lg:grid-cols-3 gap-10">
        {/* Left Side */}
        <div className="lg:col-span-2">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Explore {destination.name}
          </h2>

          <p className="text-gray-600 text-lg leading-9">
            {destination.description}
          </p>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white shadow-xl rounded-3xl p-6 border border-gray-100 hover:-translate-y-2 duration-300">
              <Clock className="text-sky-500 mb-4" size={35} />
              <h3 className="text-xl font-bold mb-2">5 Days Tour</h3>
              <p className="text-gray-500">
                Enjoy a premium guided experience.
              </p>
            </div>

            <div className="bg-white shadow-xl rounded-3xl p-6 border border-gray-100 hover:-translate-y-2 duration-300">
              <Plane className="text-pink-500 mb-4" size={35} />
              <h3 className="text-xl font-bold mb-2">Flight Included</h3>
              <p className="text-gray-500">Comfortable travel arrangements.</p>
            </div>

            <div className="bg-white shadow-xl rounded-3xl p-6 border border-gray-100 hover:-translate-y-2 duration-300">
              <Star className="text-yellow-500 mb-4" size={35} />
              <h3 className="text-xl font-bold mb-2">Top Rated</h3>
              <p className="text-gray-500">Loved by thousands of travelers.</p>
            </div>
          </div>
        </div>

        {/* Right Side Card */}
        <div>
          <div className="sticky top-10 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
            <p className="text-gray-500 mb-2">Starting From</p>

            <h2 className="text-5xl font-extrabold text-sky-600 mb-6">
              ₹{destination.price}
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>Destination</span>
                <span className="font-semibold">{destination.name}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Tours Available</span>
                <span className="font-semibold">{destination.tours}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Country</span>
                <span className="font-semibold">{destination.country}</span>
              </div>
            </div>
            <AddPackageBtn destination={destination}/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDescription;
