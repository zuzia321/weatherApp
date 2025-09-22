export type TLocalName = { pl: string,en:string };
export type TCoordinates={
      id: number;
      name: string;
      local_names: TLocalName;
      lon: number;
      lat: number;
      country: string;
}

export type TClimate = { main: string; description: string; icon: string };
export type TMain = {
  temp: number;
  feels_like: number;
  pressure: number;
  humidity: number;
};
export type TWind = { speed: number };
export type TWeather = { weather: TClimate[]; main: TMain; wind: TWind };