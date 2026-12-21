// import { RequestHandler } from "next/dist/server/next";
// import PlacesDao from "../model/places.model";

// const getAllPlaces: RequestHandler = async (req, res) => {
//   try {
//     const Places = await PlacesDao.find();
//     return req.json({
//       message: "Places are fetched succesfully.",
//       status: true,
//       data: Places,
//     });
//   } catch (error) {
//     return res.statusCode().json({
//       message: "Unable to fetch the places!",
//       status: false,
//       error: error.message,
//     });
//   }
// };

// export { getAllPlaces };
