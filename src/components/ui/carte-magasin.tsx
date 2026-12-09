"use client";

import * as MapLibreGL from "maplibre-gl";
import { Flag, Navigation } from "lucide-react";
import { useEffect } from "react";
import { Map, MapMarker, MarkerContent, MarkerLabel, MarkerTooltip, useMap } from "@/components/ui/mapcn-marker-content";
import { TEXTES } from "@/contenu/fr";

interface CarteMagasinProps {
  latitude: number;
  longitude: number;
  nom: string;
  adresse: string;
  lienItineraire: string | null;
}

const ZOOM_MAGASIN = 15;

/** Boutons de zoom, ajoutés une fois la carte prête. */
function ControlesZoom() {
  const { map } = useMap();
  useEffect(() => {
    if (!map) return;
    const controle = new MapLibreGL.NavigationControl({ showCompass: false });
    map.addControl(controle, "top-right");
    return () => {
      map.removeControl(controle);
    };
  }, [map]);
  return null;
}

/**
 * Carte du magasin (MapLibre, fonds CARTO et OpenStreetMap, sans cookie).
 * Le fond suit le thème clair ou sombre du site ; la molette ne zoome pas pour ne pas bloquer le défilement.
 */
export function CarteMagasin({ latitude, longitude, nom, adresse, lienItineraire }: CarteMagasinProps) {
  const { carte } = TEXTES.contact;
  return (
    <figure className="carte-magasin relative h-[420px] overflow-hidden rounded-lg border border-craie/20 bg-pin-clair md:h-[480px]" data-lenis-prevent>
      <figcaption className="sr-only">{carte.description}</figcaption>
      <Map
        center={[longitude, latitude]}
        zoom={ZOOM_MAGASIN}
        cooperativeGestures
        locale={{
          "CooperativeGesturesHandler.WindowsHelpText": carte.aideCtrl,
          "CooperativeGesturesHandler.MacHelpText": carte.aideCmd,
          "CooperativeGesturesHandler.MobileHelpText": carte.aideDoigts,
          "NavigationControl.ZoomIn": carte.zoomPlus,
          "NavigationControl.ZoomOut": carte.zoomMoins,
          "AttributionControl.ToggleAttribution": carte.sources,
        }}
      >
        <ControlesZoom />
        <MapMarker longitude={longitude} latitude={latitude} anchor="bottom">
          <MarkerContent>
            {/* Drapeau d'or planté sur le magasin, avec une onde qui pulse autour du trou. */}
            <div className="relative flex flex-col items-center">
              <span aria-hidden="true" className="absolute bottom-0 size-10 translate-y-1/2 rounded-full bg-sable/40 motion-safe:animate-ping" />
              <span className="relative flex size-12 items-center justify-center rounded-full border-2 border-craie bg-pin shadow-lg">
                <Flag aria-hidden="true" className="size-5 fill-sable text-sable" />
              </span>
              <span aria-hidden="true" className="h-3 w-0.5 bg-pin" />
            </div>
            <MarkerLabel position="top" className="mb-2 rounded-md bg-pin px-2.5 py-1 font-titre text-[16px] text-craie shadow-md">
              {nom}
            </MarkerLabel>
          </MarkerContent>
          <MarkerTooltip>{adresse}</MarkerTooltip>
        </MapMarker>
      </Map>

      {/* Carte d'adresse posée sur le plan. */}
      <div className="sur-sombre pointer-events-none absolute right-3 bottom-3 left-3 z-10 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-pin p-4 text-craie shadow-lg md:right-auto md:max-w-sm">
        <div>
          <p className="font-titre text-[20px] leading-tight">{nom}</p>
          <p className="mt-1 text-[15px] text-craie/80">{adresse}</p>
        </div>
        {lienItineraire && (
          <a
            href={lienItineraire}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex min-h-11 items-center gap-2 rounded-md bg-sable px-4 text-[15px] font-medium text-pin transition-colors hover:bg-craie"
          >
            <Navigation aria-hidden="true" className="size-4" />
            {TEXTES.contact.itineraire}
          </a>
        )}
      </div>
    </figure>
  );
}
