export interface VenueData {
  id: string;
  name: string;
  city: string;
  cityZh: string;
  country: string;
  capacity: number;
  host: "USA" | "Mexico" | "Canada";
}

export const venues: VenueData[] = [
  { id: "metlife", name: "MetLife Stadium", city: "East Rutherford", cityZh: "东卢瑟福", country: "USA", capacity: 82500, host: "USA" },
  { id: "sofi", name: "SoFi Stadium", city: "Los Angeles", cityZh: "洛杉矶", country: "USA", capacity: 70240, host: "USA" },
  { id: "att", name: "AT&T Stadium", city: "Arlington", cityZh: "阿灵顿", country: "USA", capacity: 80000, host: "USA" },
  { id: "arrowhead", name: "Arrowhead Stadium", city: "Kansas City", cityZh: "堪萨斯城", country: "USA", capacity: 76416, host: "USA" },
  { id: "mercedes_benz", name: "Mercedes-Benz Stadium", city: "Atlanta", cityZh: "亚特兰大", country: "USA", capacity: 71000, host: "USA" },
  { id: "nrg", name: "NRG Stadium", city: "Houston", cityZh: "休斯顿", country: "USA", capacity: 72220, host: "USA" },
  { id: "lincoln", name: "Lincoln Financial Field", city: "Philadelphia", cityZh: "费城", country: "USA", capacity: 67594, host: "USA" },
  { id: "lumen", name: "Lumen Field", city: "Seattle", cityZh: "西雅图", country: "USA", capacity: 68740, host: "USA" },
  { id: "levis", name: "Levi's Stadium", city: "Santa Clara", cityZh: "圣克拉拉", country: "USA", capacity: 68500, host: "USA" },
  { id: "gillette", name: "Gillette Stadium", city: "Foxborough", cityZh: "福克斯堡", country: "USA", capacity: 65878, host: "USA" },
  { id: "hard_rock", name: "Hard Rock Stadium", city: "Miami Gardens", cityZh: "迈阿密花园", country: "USA", capacity: 64767, host: "USA" },
  { id: "azteca", name: "Estadio Azteca", city: "Mexico City", cityZh: "墨西哥城", country: "Mexico", capacity: 87523, host: "Mexico" },
  { id: "bbva", name: "Estadio BBVA", city: "Monterrey", cityZh: "蒙特雷", country: "Mexico", capacity: 53500, host: "Mexico" },
  { id: "akron", name: "Estadio Akron", city: "Guadalajara", cityZh: "瓜达拉哈拉", country: "Mexico", capacity: 48071, host: "Mexico" },
  { id: "bmo", name: "BMO Field", city: "Toronto", cityZh: "多伦多", country: "Canada", capacity: 30000, host: "Canada" },
  { id: "bc_place", name: "BC Place", city: "Vancouver", cityZh: "温哥华", country: "Canada", capacity: 54320, host: "Canada" },
];

export function getVenueById(id: string): VenueData | undefined {
  return venues.find((v) => v.id === id);
}
