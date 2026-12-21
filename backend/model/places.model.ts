import mongoose from "mongoose";
import ReviewSchema from "@/backend/model/review.model";
import { PlaceCategory } from "@/backend/constants/TouristPlacesEnum";

const PlacesSchema = new mongoose.Schema(
  {
    city: String,

    state: String,

    description: String,

    country: String,

    url: String,

    image: String,

    name: {
      type: String,
      required: true,
      trim: true,
    },

    price: {
      type: Number,
      min: 0,
    },

    category: {
      type: String,
      enum: Object.values(PlaceCategory),
      required: true,
    },

    tours: {
      type: Number,
      required: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    review: [ReviewSchema],
    isActive: {
      type: Boolean,
      default: true,
    },
  },

  {
    timestamps: true,
  },
);

const PlacesDao = mongoose.models.Place || mongoose.model("Place", PlacesSchema);
export default PlacesDao;
