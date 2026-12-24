// "use client";
// import { useEffect, useRef } from "react";
// import type { Map as MapboxMap } from "mapbox-gl";
// import "mapbox-gl/dist/mapbox-gl.css";
// import { CONFIG, LngLat } from "@/config";
// import { fetchRoute, geo, track, heading, ease, wait } from "@/lib/route";

// interface Props {
//   play: boolean;
//   onBloom: () => void;
//   onDone: () => void;
//   onFail: () => void;
// }

// export default function Journey({ play, onBloom, onDone, onFail }: Props) {
//   const box = useRef<HTMLDivElement>(null);
//   const map = useRef<MapboxMap | null>(null);
//   const line = useRef<LngLat[]>([]);
//   const ready = useRef<Promise<void>>(undefined);
//   const dead = useRef(false);
//   const started = useRef(false);

//   // Pre-load the map and route while the visitor is on "Are you ready?"
//   useEffect(() => {
//     dead.current = false;
//     ready.current = (async () => {
//       if (
//         !CONFIG.MAPBOX_TOKEN ||
//         !document.createElement("canvas").getContext("webgl2")
//       )
//         throw new Error("unsupported");
//       const [mod, route] = await Promise.all([
//         import("mapbox-gl"),
//         fetchRoute(),
//       ]);
//       if (dead.current) return;
//       const mapboxgl = mod.default;
//       mapboxgl.accessToken = CONFIG.MAPBOX_TOKEN;
//       line.current = route;
//       const m = new mapboxgl.Map({
//         container: box.current!,
//         style: "mapbox://styles/mapbox/standard",
//         center: route[0],
//         zoom: 17,
//         pitch: 65,
//         bearing: heading(route[0], route[Math.min(5, route.length - 1)]),
//         interactive: false,
//         config: {
//           basemap: {
//             lightPreset: "night",
//             show3dObjects: true,
//             showPointOfInterestLabels: false,
//             showTransitLabels: false,
//           },
//         },
//       });
//       map.current = m;
//       await new Promise<void>((ok, no) => {
//         m.once("load", () => ok());
//         setTimeout(() => no(new Error("timeout")), 8000);
//       });
//       m.addSource("route", {
//         type: "geojson",
//         data: geo([route[0], route[0]]),
//       });
//       (
//         [
//           ["#ee762c", 16, 0.45],
//           ["#ffffff", 4, 1],
//         ] as const
//       ).forEach(([c, w, o], i) =>
//         m.addLayer({
//           id: `r${i}`,
//           type: "line",
//           source: "route",
//           slot: "top",
//           layout: { "line-cap": "round", "line-join": "round" },
//           paint: {
//             "line-color": c,
//             "line-width": w,
//             "line-opacity": o,
//             "line-emissive-strength": 1,
//           },
//         }),
//       );
//       m.addSource("glow", {
//         type: "geojson",
//         data: {
//           type: "Feature",
//           properties: {},
//           geometry: { type: "Point", coordinates: CONFIG.END.coords },
//         },
//       });
//       m.addLayer({
//         id: "glow",
//         type: "circle",
//         source: "glow",
//         slot: "top",
//         paint: {
//           "circle-color": "#ffb36b",
//           "circle-blur": 1,
//           "circle-opacity": 0,
//           "circle-pitch-alignment": "map",
//           "circle-pitch-scale": "map",
//           "circle-radius": [
//             "interpolate",
//             ["exponential", 2],
//             ["zoom"],
//             16,
//             8,
//             20,
//             130,
//           ],
//           "circle-emissive-strength": 1,
//         },
//       });
//       [CONFIG.START, CONFIG.END].forEach((p) => {
//         const el = document.createElement("div");
//         el.className = "tag";
//         el.textContent = p.name;
//         new mapboxgl.Marker({ element: el, anchor: "bottom" })
//           .setLngLat(p.coords)
//           .addTo(m);
//       });
//     })();
//     ready.current.catch(() => {});
//     return () => {
//       dead.current = true;
//       map.current?.remove();
//       map.current = null;
//       started.current = false;
//     };
//   }, []);

//   useEffect(() => {
//     if (!play || started.current) return;
//     started.current = true;
//     Promise.race([
//       ready.current!,
//       wait(5000).then(() => {
//         throw new Error("slow");
//       }),
//     ])
//       .then(run)
//       .catch(() => {
//         if (!dead.current) onFail();
//       });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [play]);

//   async function run() {
//     const m = map.current;
//     if (!m || dead.current) return onFail();
//     const pts = line.current,
//       { total, at } = track(pts);
//     // 1. Run from Jibowu to the church: accelerating launch, white line draws as we go
//     await new Promise<void>((done) => {
//       let t0: number | undefined,
//         bear = m.getBearing();
//       const step = (now: number) => {
//         if (dead.current) return done();
//         t0 ??= now;
//         const t = Math.min(1, (now - t0) / 4500),
//           e = ease(t);
//         const { p, i } = at(total * e),
//           q = at(Math.min(total, total * e + total * 0.05)).p;
//         const aim = heading(p, q);
//         if (t < 0.9) bear += (((aim - bear + 540) % 360) - 180) * 0.08;
//         m.jumpTo({ center: p, bearing: bear, pitch: 65, zoom: 17 });
//         (m.getSource("route") as mapboxgl.GeoJSONSource).setData(
//           geo([...pts.slice(0, i), p]),
//         );
//         t < 1 ? requestAnimationFrame(step) : done();
//       };
//       requestAnimationFrame(step);
//     });
//     if (dead.current) return;
//     // 2. Drive inside: carry on past the end of the road into the church grounds, zooming in
//     const last = pts[pts.length - 1],
//       end = CONFIG.END.coords,
//       b0 = m.getBearing();
//     const toB = heading(last, end);
//     await new Promise<void>((done) => {
//       let t0: number | undefined;
//       const step = (now: number) => {
//         if (dead.current) return done();
//         t0 ??= now;
//         const t = Math.min(1, (now - t0) / 1800),
//           e = t * t * (3 - 2 * t);
//         m.jumpTo({
//           center: [
//             last[0] + (end[0] - last[0]) * e,
//             last[1] + (end[1] - last[1]) * e,
//           ],
//           zoom: 17 + 2.6 * e,
//           pitch: 65 + 8 * e,
//           bearing: b0 + (((toB - b0 + 540) % 360) - 180) * e * 0.6,
//         });
//         t < 1 ? requestAnimationFrame(step) : done();
//       };
//       requestAnimationFrame(step);
//     });
//     if (dead.current) return;
//     // 3. Zoom right in on the building while it lights up: night -> dusk -> dawn -> day, plus a warm glow
//     m.easeTo({
//       center: end,
//       zoom: 20.2,
//       pitch: 58,
//       bearing: m.getBearing() + 25,
//       duration: 1600,
//     });
//     onBloom();
//     const presets = ["dusk", "dawn", "day"],
//       glow = [0.35, 0.6, 0.85];
//     for (let k = 0; k < 3; k++) {
//       if (dead.current) return;
//       m.setConfigProperty("basemap", "lightPreset", presets[k]);
//       m.setPaintProperty("glow", "circle-opacity", glow[k]);
//       await wait(450);
//     }
//     await wait(1200);
//     if (!dead.current) onDone();
//   }

//   return <div ref={box} className="fill" />;
// }



"use client";
import { useEffect, useRef } from "react";
import type { Map as MapboxMap } from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { CONFIG, LngLat } from "@/config";
import { fetchRoute, geo, track, heading, ease, wait } from "@/lib/route";

interface Props { play: boolean; onBloom: () => void; onDone: () => void; onFail: () => void }

export default function Journey({ play, onBloom, onDone, onFail }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MapboxMap | null>(null);
  const line = useRef<LngLat[]>([]);
  const ready = useRef<Promise<void>>(undefined);
  const dead = useRef(false);
  const started = useRef(false);

  // Pre-load the map and route while the visitor is on "Are you ready?"
  useEffect(() => {
    dead.current = false;
    ready.current = (async () => {
      if (!CONFIG.MAPBOX_TOKEN || !document.createElement("canvas").getContext("webgl2")) throw new Error("unsupported");
      const [mod, route] = await Promise.all([import("mapbox-gl"), fetchRoute()]);
      if (dead.current) return;
      const mapboxgl = mod.default;
      mapboxgl.accessToken = CONFIG.MAPBOX_TOKEN;
      line.current = route;
      const m = new mapboxgl.Map({
        container: box.current!, style: "mapbox://styles/mapbox/standard", center: route[0],
        zoom: 17, pitch: 65, bearing: heading(route[0], route[Math.min(5, route.length - 1)]), interactive: false,
        config: { basemap: { lightPreset: "night", show3dObjects: true, showPointOfInterestLabels: false, showTransitLabels: false } }
      });
      map.current = m;
      await new Promise<void>((ok, no) => { m.once("load", () => ok()); setTimeout(() => no(new Error("timeout")), 8000); });
      m.addSource("route", { type: "geojson", data: geo([route[0], route[0]]) });
      ([["#ee762c", 16, 0.45], ["#ffffff", 4, 1]] as const).forEach(([c, w, o], i) =>
        m.addLayer({ id: `r${i}`, type: "line", source: "route", slot: "top",
          layout: { "line-cap": "round", "line-join": "round" },
          paint: { "line-color": c, "line-width": w, "line-opacity": o, "line-emissive-strength": 1 } }));
      m.addSource("glow", { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Point", coordinates: CONFIG.END.coords } } });
      m.addLayer({ id: "glow", type: "circle", source: "glow", slot: "top",
        paint: { "circle-color": "#ffb36b", "circle-blur": 1, "circle-opacity": 0, "circle-pitch-alignment": "map", "circle-pitch-scale": "map",
          "circle-radius": ["interpolate", ["exponential", 2], ["zoom"], 16, 8, 20, 130], "circle-emissive-strength": 1 } });
      [CONFIG.START, CONFIG.END].forEach((p) => {
        const el = document.createElement("div");
        el.className = "tag"; el.textContent = p.name;
        new mapboxgl.Marker({ element: el, anchor: "bottom" }).setLngLat(p.coords).addTo(m);
      });
    })();
    ready.current.catch(() => {});
    return () => { dead.current = true; map.current?.remove(); map.current = null; started.current = false; };
  }, []);

  useEffect(() => {
    if (!play || started.current) return;
    started.current = true;
    Promise.race([ready.current!, wait(5000).then(() => { throw new Error("slow"); })])
      .then(run).catch(() => { if (!dead.current) onFail(); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play]);

  async function run() {
    const m = map.current;
    if (!m || dead.current) return onFail();
    const pts = line.current, { total, at } = track(pts);
    // 1. Run from Jibowu to the church: accelerating launch, white line draws as we go
    await new Promise<void>((done) => {
      let t0: number | undefined, bear = m.getBearing();
      const step = (now: number) => {
        if (dead.current) return done();
        t0 ??= now;
        const t = Math.min(1, (now - t0) / 4500), e = ease(t);
        const { p, i } = at(total * e), q = at(Math.min(total, total * e + total * 0.05)).p;
        const aim = heading(p, q);
        if (t < 0.9) bear += (((aim - bear + 540) % 360) - 180) * 0.08;
        m.jumpTo({ center: p, bearing: bear, pitch: 65, zoom: 17 });
        (m.getSource("route") as mapboxgl.GeoJSONSource).setData(geo([...pts.slice(0, i), p]));
        t < 1 ? requestAnimationFrame(step) : done();
      };
      requestAnimationFrame(step);
    });
    if (dead.current) return;
    // 2. Drive inside: carry on past the end of the road into the church grounds, zooming in
    const last = pts[pts.length - 1], end = CONFIG.END.coords, b0 = m.getBearing();
    const toB = heading(last, end);
    await new Promise<void>((done) => {
      let t0: number | undefined;
      const step = (now: number) => {
        if (dead.current) return done();
        t0 ??= now;
        const t = Math.min(1, (now - t0) / 1800), e = t * t * (3 - 2 * t);
        m.jumpTo({
          center: [last[0] + (end[0] - last[0]) * e, last[1] + (end[1] - last[1]) * e],
          zoom: 17 + 2.6 * e, pitch: 65 + 8 * e, bearing: b0 + (((toB - b0 + 540) % 360) - 180) * e * 0.6
        });
        t < 1 ? requestAnimationFrame(step) : done();
      };
      requestAnimationFrame(step);
    });
    if (dead.current) return;
    // 3. Zoom right in on the building while it lights up: night -> dusk -> dawn -> day, plus a warm glow
    m.easeTo({ center: end, zoom: 20.2, pitch: 58, bearing: m.getBearing() + 25, duration: 1600 });
    onBloom();
    const presets = ["dusk", "dawn", "day"], glow = [0.35, 0.6, 0.85];
    for (let k = 0; k < 3; k++) {
      if (dead.current) return;
      m.setConfigProperty("basemap", "lightPreset", presets[k]);
      m.setPaintProperty("glow", "circle-opacity", glow[k]);
      await wait(450);
    }
    await wait(1200);
    if (!dead.current) onDone();
  }

  return <div ref={box} className="fill" />;
}
