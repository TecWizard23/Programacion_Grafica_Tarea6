import axios from "axios";

export interface Pelicula {
  id: string;
  title: string;
  description: string;
  director: string;
  release_date: string;
  image: string;
}

const API_URL = "https://ghibliapi.vercel.app/films";

export const getPeliculas = async (): Promise<Pelicula[]> => {
  const response = await axios.get<Pelicula[]>(API_URL);
  return response.data;
};
