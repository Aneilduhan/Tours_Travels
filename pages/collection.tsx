import { connectDB } from "@/backend/config/mongoose.config";
import { TouristPlace } from "@/types/alltypes";
import Image from "next/image";
import Link from "next/link";

type ResponseProp = {
  success: boolean;
  message: string;
  data: TouristPlace[];
};

const Collections = async () => {
  const conn = await connectDB();
  console.log("Connected to MongoDB ", conn.connections[0].host);
  const response = await fetch(process.env.PLACE_ENDPONT!);
  const { data: touristPlaces }: ResponseProp = await response.json();

  return (
    <div className="container mx-auto grid grid-cols-4 gap-4 px-2 py-9">
      {touristPlaces?.map((place) => (
        <PlaceCard key={place._id} place={place} />
      ))}
    </div>
  );
};

export default Collections;

const PlaceCard = ({ place }: { place: TouristPlace }) => {
  const { name, city, state, country, image, slug, url } = place;
  return (
    <Link href={`destinations/${slug}`}>
      <div className="group relative overflow-hidden rounded-2xl transition-shadow hover:shadow-xl">
        <Image
          src={image}
          alt={name}
          width={400}
          height={400}
          className="w-full h-60 object-cover text-xs"
        />
        <div>
          <span className="absolute bottom-2 left-2 text-white text-xl font-bold">
            {name}
            <p>{name === city ? state : `${state}`}</p>
          </span>
        </div>
      </div>
    </Link>
  );
};
