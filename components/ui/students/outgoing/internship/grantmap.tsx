"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { geoMercator, geoPath } from "d3-geo";
import { select } from "d3-selection";
import { zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from "d3-zoom";
import "d3-transition";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import world from "world-atlas/countries-110m.json";
import { grantGroups } from "@/data/grants";

const W = 1000;
const H = 440;

// all countries of the world, as shapes
const topology = world as unknown as Topology<{ countries: GeometryCollection<{ name: string }> }>;
const allCountries = (
  feature(topology, topology.objects.countries) as FeatureCollection<Geometry, { name: string }>
).features as Feature<Geometry, { name: string }>[];


// draw Europe: the projection decides where each country goes on the screen
const projection = geoMercator().center([14, 54]).scale(650).translate([W / 2, H / 2]);
const makePath = geoPath(projection);
const shapes = allCountries
  .map((f) => ({
    key: f.properties.name,
    id: f.id != null ? String(f.id) : "",
    d: makePath(f) ?? "",
  }))
  .filter((s) => s.d);

export default function GrantMap({
  groups = grantGroups,
  children,
}: {
  groups?: typeof grantGroups;
  children?: ReactNode;
}) {
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [transform, setTransform] = useState<ZoomTransform>(zoomIdentity);

    // country id -> color, only for the groups we got
  const colorById: Record<string, string> = {};
  groups.forEach((g) => {
    g.countries.forEach((id) => {
      colorById[id] = g.color;
    });
  });

  useEffect(() => {
    if (!svgRef.current) return;
    const zb = zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .translateExtent([[0, 0], [W, H]])
      .on("zoom", (e) => setTransform(e.transform));
    zoomRef.current = zb;
    select(svgRef.current).call(zb);
  }, []);

  const zoomBy = (k: number) => {
    if (svgRef.current && zoomRef.current)
      select(svgRef.current).transition().duration(200).call(zoomRef.current.scaleBy, k);
  };
  const zoomReset = () => {
    if (svgRef.current && zoomRef.current)
      select(svgRef.current).transition().duration(300).call(zoomRef.current.transform, zoomIdentity);
  };

  return (
  <div className="relative overflow-hidden rounded-2xl bg-surface">
    {/* the map itself, with the fixed shape */}
    <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="block h-full w-full cursor-grab touch-none active:cursor-grabbing"
      >
        <g transform={transform.toString()}>
          {shapes.map((s) => {
            const color = colorById[s.id];
            return (
              <path
                key={s.key}
                d={s.d}
                fill={color ?? undefined}
                className={color ? "stroke-surface" : "fill-fg-4/20 stroke-surface"}
                strokeWidth={0.5 / transform.k}
              >
                <title>{s.key}</title>
              </path>
            );
          })}
        </g>
      </svg>

      {/* zoom buttons */}
      <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
        <button type="button" onClick={() => zoomBy(1.5)} aria-label="Zoom in"
          className="h-8 w-8 rounded-lg border border-line bg-surface font-bold text-brand-ink hover:bg-brand-tint">+</button>
        <button type="button" onClick={() => zoomBy(1 / 1.5)} aria-label="Zoom out"
          className="h-8 w-8 rounded-lg border border-line bg-surface font-bold text-brand-ink hover:bg-brand-tint">−</button>
        <button type="button" onClick={zoomReset} aria-label="Reset view"
          className="h-8 w-8 rounded-lg border border-line bg-surface font-bold text-brand-ink hover:bg-brand-tint">⟲</button>
      </div>
    </div>

    {/* the legend comes in from outside */}
    {children}
  </div>
);
}