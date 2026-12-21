type AuthContextType = {
  isLoggedIn: boolean;
  userPrinciple: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
};

type Destination = {
  _id: string;
  name: string;
  city: string;
  state: string;
  country: string;
  imageUrl: string;
  tours: number;
  slug: string;
  url: string;
  price: number;
  description: string;
};

type Review = {
  userId?: string;
  rating?: number;
  comment?: string;
  createdAt?: Date;
};

type TouristPlace = {
  _id: string;
  name: string;
  city: string;
  state: string;
  country: string;

  category:
    | "Historical"
    | "Monument"
    | "Religious"
    | "Palace"
    | "Fort"
    | "Desert"
    | "Pilgrimage";

  image: string;
  tours: string;
  slug: string;
  url: string;
  price: string;
  rating: number;
  isActive: boolean;
  review?: Review[];
  description: string;
};

export type { AuthContextType, Destination, Review, TouristPlace };
