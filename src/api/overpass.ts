export interface Place {
  id: number;
  name: string;
  lat: number;
  lng: number;
  category: string;
}

export async function fetchNearbyPlaces(
  latitude: number,
  longitude: number
): Promise<Place[]> {

  const query = `
[out:json][timeout:25];

(
  nwr["amenity"="toilets"](around:5000,${latitude},${longitude});
  nwr["amenity"="restaurant"](around:5000,${latitude},${longitude});
  nwr["amenity"="cafe"](around:5000,${latitude},${longitude});
  nwr["amenity"="fuel"](around:5000,${latitude},${longitude});
  nwr["railway"="station"](around:5000,${latitude},${longitude});
  nwr["amenity"="bus_station"](around:5000,${latitude},${longitude});
  nwr["shop"="mall"](around:5000,${latitude},${longitude});
);

out center;
`;

  const response = await fetch(
    "https://overpass-api.de/api/interpreter",
    {
      method: "POST",
      body: query,
    }
  );

  const data = await response.json();

  console.log(data);

  return data.elements
    .filter((element: any) => element.lat || element.center)
    .map((element: any) => ({
      id: element.id,

      name: element.tags?.name || "Unnamed Place",

      lat: element.lat ?? element.center.lat,

      lng: element.lon ?? element.center.lon,

      category:
        element.tags?.amenity ||
        element.tags?.shop ||
        element.tags?.railway ||
        "unknown",
    }));
}