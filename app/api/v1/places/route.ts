// const places = [
//   {
//     _id: "1",
//     name: "Agra",
//     city: "Agra",
//     state: "Uttar Pradesh",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1548013146-72479768bada?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWdyYXxlbnwwfHwwfHx8MA%3D%3D",
//     tours: "5",
//     slug: "agra",
//     url: "/destination/agra/",
//     price: "9,999",
//     description:
//       "Home to the iconic Taj Mahal, Agra showcases magnificent Mughal architecture, historic forts, and vibrant local markets.",
//   },

import { connectDB } from "@/backend/config/mongoose.config";
import PlacesDao from "@/backend/model/places.model";
import { NextResponse } from "next/server";

//   {
//     _id: "2",
//     name: "Jodhpur",
//     city: "Jodhpur",
//     state: "Rajasthan",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1569096610945-1a094be04c74?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8am9kaHB1cnxlbnwwfHwwfHx8MA%3D%3D",
//     tours: "4",
//     slug: "jodhpur",
//     url: "/destination/jodhpur/",
//     price: "11,499",
//     description:
//       "Known as the Blue City, Jodhpur offers grand forts, royal palaces, colorful streets, and authentic Rajasthani culture.",
//   },

//   {
//     _id: "3",
//     name: "India Gate",
//     city: "New Delhi",
//     state: "Delhi",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5kaWElMjBnYXRlfGVufDB8fDB8fHww",
//     tours: "3",
//     slug: "india-gate",
//     url: "/destination/india-gate/",
//     price: "7,999",
//     description:
//       "India Gate is a historic war memorial and one of Delhi's most visited landmarks, surrounded by beautiful gardens.",
//   },

//   {
//     _id: "4",
//     name: "Kashi",
//     city: "Varanasi",
//     state: "Uttar Pradesh",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1627938823193-fd13c1c867dd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8a2FzaGl8ZW58MHx8MHx8fDA%3D",
//     tours: "5",
//     slug: "kashi-vishwanath",
//     url: "/destination/kashi-vishwanath/",
//     price: "8,499",
//     description:
//       "Experience spirituality at Kashi Vishwanath Temple and witness the mesmerizing Ganga Aarti in Varanasi.",
//   },

//   {
//     _id: "5",
//     name: "Golden Temple",
//     city: "Amritsar",
//     state: "Punjab",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1583821017783-4333717df070?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdvbGRlbiUyMHRlbXBsZXxlbnwwfHwwfHx8MA%3D%3D",
//     tours: "4",
//     slug: "golden-temple",
//     url: "/destination/golden-temple/",
//     price: "9,499",
//     description:
//       "The Golden Temple is Sikhism's holiest shrine, admired for its stunning golden structure and peaceful atmosphere.",
//   },

//   {
//     _id: "6",
//     name: "Hawa Mahal",
//     city: "Jaipur",
//     state: "Rajasthan",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1602643163983-ed0babc39797?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aGF3YSUyMG1haGFsfGVufDB8fDB8fHww",
//     tours: "3",
//     slug: "hawa-mahal",
//     url: "/destination/hawa-mahal/",
//     price: "10,999",
//     description:
//       "Hawa Mahal is Jaipur's iconic Palace of Winds, famous for its unique honeycomb facade and royal heritage.",
//   },

//   {
//     _id: "7",
//     name: "Jaisalmer",
//     city: "Jaisalmer",
//     state: "Rajasthan",
//     country: "India",
//     imageUrl:
//       "https://media.istockphoto.com/id/1160319335/photo/tourist-enjoy-camel-ride-at-thar-desert-jaisalmer-rajasthan-at-sunset-with-view-of-camel.webp?a=1&b=1&s=612x612&w=0&k=20&c=UyS83kZfmNjl-a7VTgMVx64wmtE_Lf--qhElQaJ_UvI=",
//     tours: "5",
//     slug: "jaisalmer",
//     url: "/destination/jaisalmer/",
//     price: "12,999",
//     description:
//       "Explore the Golden City with its majestic fort, desert safaris, camel rides, and breathtaking sunsets.",
//   },

//   {
//     _id: "8",
//     name: "Red Fort",
//     city: "Delhi",
//     state: "Delhi",
//     country: "India",
//     imageUrl:
//       "https://media.istockphoto.com/id/501905872/photo/red-fort-delhi-india.webp?a=1&b=1&s=612x612&w=0&k=20&c=nuIavlSeYxEMlOQ0q0jGahQKr3xPoxcwEooKLZVC2WY=",
//     tours: "4",
//     slug: "red-fort",
//     url: "/destination/red-fort/",
//     price: "10,499",
//     description:
//       "The Red Fort is a historic Mughal fort in Delhi, symbolizing India’s rich heritage and independence.",
//   },

//   {
//     _id: "9",
//     name: "Pushkar",
//     city: "Pushkar",
//     state: "Rajasthan",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/flagged/photo-1586176182329-f901b80d3bd0?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHVzaGthcnxlbnwwfHwwfHx8MA%3D%3D",
//     tours: "2",
//     slug: "pushkar",
//     url: "/destination/pushkar/",
//     price: "8,999",
//     description:
//       "Pushkar is known for its sacred lake, Brahma Temple, colorful bazaars, and the world-famous camel fair.",
//   },

//   {
//     _id: "10",
//     name: "Ajmer",
//     city: "Ajmer",
//     state: "Rajasthan",
//     country: "India",
//     imageUrl:
//       "https://images.unsplash.com/photo-1646559120826-a5ceb93c74b3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YWptZXJ8ZW58MHx8MHx8fDA%3D",
//     tours: "3",
//     slug: "ajmer",
//     url: "/destination/ajmer/",
//     price: "8,499",
//     description:
//       "Ajmer is home to the revered Ajmer, attracting pilgrims and travelers from around the world.",
//   },
//   ,
// ];


export async function GET() {
  try {
    await connectDB();
    const places = await PlacesDao.find();
    return NextResponse.json({
      message: "Places are fetched successfully.",
      status: true,
      data: places,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        message: "Unable to fetch places!",
        status: false,
        error: error.message,
      },
      { status: 500 },
    );
  }
}
