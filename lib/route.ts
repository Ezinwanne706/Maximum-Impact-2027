import { CONFIG, LngLat } from "@/config";

export async function fetchRoute(): Promise<LngLat[]> {
  const { START, END, MAPBOX_TOKEN } = CONFIG;
  const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${START.coords.join(",")};${END.coords.join(",")}?geometries=geojson&overview=full&access_token=${MAPBOX_TOKEN}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("directions failed");
  return (await res.json()).routes[0].geometry.coordinates as LngLat[];
}

export const geo = (coordinates: LngLat[]) => ({
  type: "Feature" as const, properties: {}, geometry: { type: "LineString" as const, coordinates }
});

export function track(line: LngLat[]) {
  const d = [0];
  for (let i = 1; i < line.length; i++) d.push(d[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = d[d.length - 1];
  const at = (x: number) => {
    let i = 1;
    while (i < line.length - 1 && d[i] < x) i++;
    const a = line[i - 1], b = line[i];
    const k = Math.min(1, Math.max(0, (x - d[i - 1]) / (d[i] - d[i - 1] || 1)));
    return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k] as LngLat, i };
  };
  return { total, at };
}

export const heading = (a: LngLat, b: LngLat) =>
  (Math.atan2((b[0] - a[0]) * Math.cos((a[1] * Math.PI) / 180), b[1] - a[1]) * 180) / Math.PI;
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
