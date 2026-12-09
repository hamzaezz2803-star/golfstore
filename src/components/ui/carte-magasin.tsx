"use client";

import * as MapLibreGL from "maplibre-gl";
import { Clock, Flag, MapPin, Navigation, Phone } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import {
  Map,
  MapMarker,
  MarkerContent,
  MarkerLabel,
  MarkerTooltip,
  useMap,
} from "@/components/ui/mapcn-marker-content";
import { CourbesNiveau } from "@/components/ui/courbes-niveau";
import { TEXTES } from "@/contenu/fr";
import { creerLienTelephone, formaterTelephone } from "@/lib/metier/contact";

interface CarteMagasinProps {
  latitude: number;
  longitude: number;
  nom: string;
  adresse: string;
  codeLocalisation: string | null;
  horaires: string;
  telephone: string | null;
  lienItineraire: string | null;
}

const ZOOM_MAGASIN = 15;
/** Hauteur du bandeau d'infos posé sur la carte (grand écran). */
const DECALAGE_BANDEAU_PX = 140;

/** Boutons de zoom ; sur grand écran, le centre remonte pour que le bandeau ne cache pas le magasin. */
function ControlesZoom() {
  const { map } = useMap();
  useEffect(() => {
    if (!map) return;
    const controle = new MapLibreGL.NavigationControl({ showCompass: false });
    map.addControl(controle, "top-right");
    if (matchMedia("(min-width: 1024px)").matches)
      map.setPadding({
        top: 0,
        right: 0,
        left: 0,
        bottom: DECALAGE_BANDEAU_PX,
      });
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
export function CarteMagasin({
  latitude,
  longitude,
  nom,
  adresse,
  codeLocalisation,
  horaires,
  telephone,
  lienItineraire,
}: CarteMagasinProps) {
  const { carte } = TEXTES.contact;
  return (
    <figure className="carte-magasin relative overflow-hidden rounded-lg border border-craie/20 bg-pin-clair">
      <figcaption className="sr-only">{carte.description}</figcaption>
      <div className="relative h-[340px] md:h-[520px]" data-lenis-prevent>
        <Map
          fallback={<PlanDeSecours nom={nom} message={carte.indisponible} />}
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
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 size-10 translate-y-1/2 rounded-full bg-sable/40 motion-safe:animate-ping"
                />
                <span className="relative flex size-12 items-center justify-center rounded-full border-2 border-craie bg-pin shadow-lg">
                  <Flag
                    aria-hidden="true"
                    className="size-5 fill-sable text-sable"
                  />
                </span>
                <span aria-hidden="true" className="h-3 w-0.5 bg-pin" />
              </div>
              <MarkerLabel
                position="top"
                className="mb-2 rounded-md bg-pin px-2.5 py-1 font-titre text-[16px] text-craie shadow-md"
              >
                {nom}
              </MarkerLabel>
            </MarkerContent>
            <MarkerTooltip>{adresse}</MarkerTooltip>
          </MapMarker>
        </Map>
      </div>

      {/* Bandeau d'infos horizontal : posé sur le bas de la carte (grand écran), sous la carte (mobile et tablette). */}
      <div className="sur-sombre z-10 grid gap-x-8 gap-y-5 bg-pin p-5 text-craie sm:grid-cols-2 lg:absolute lg:inset-x-4 lg:bottom-4 lg:grid-cols-[auto_minmax(0,1.4fr)_minmax(0,1fr)_auto_auto] lg:items-center lg:rounded-lg lg:p-6 lg:shadow-lg">
        <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-1">
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-sable"
          >
            <Flag className="size-5 fill-pin text-pin" />
          </span>
          <p className="font-titre text-[22px] leading-tight whitespace-nowrap">
            {nom}
          </p>
        </div>
        <InfoCarte
          icone={<MapPin aria-hidden="true" className="size-4" />}
          libelle={carte.adresse}
          className="lg:border-l lg:border-craie/15 lg:pl-8"
        >
          {adresse}
          {codeLocalisation && (
            <span className="chiffres block text-[14px] text-craie/70">
              {codeLocalisation}
            </span>
          )}
        </InfoCarte>
        <InfoCarte
          icone={<Clock aria-hidden="true" className="size-4" />}
          libelle={carte.horaires}
          className="lg:border-l lg:border-craie/15 lg:pl-8"
        >
          {horaires}
        </InfoCarte>
        {telephone && (
          <InfoCarte
            icone={<Phone aria-hidden="true" className="size-4" />}
            libelle={carte.telephone}
            className="lg:border-l lg:border-craie/15 lg:pl-8"
          >
            <a
              href={creerLienTelephone(telephone)}
              className="chiffres whitespace-nowrap hover:underline"
            >
              {formaterTelephone(telephone)}
            </a>
          </InfoCarte>
        )}
        {lienItineraire && (
          <a
            href={lienItineraire}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-sable px-5 text-[15px] font-medium whitespace-nowrap text-pin transition-colors hover:bg-craie sm:col-span-2 lg:col-span-1"
          >
            <Navigation aria-hidden="true" className="size-4" />
            {TEXTES.contact.itineraire}
          </a>
        )}
      </div>
    </figure>
  );
}

function InfoCarte({
  icone,
  libelle,
  className,
  children,
}: {
  icone: ReactNode;
  libelle: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <p className="libelle flex items-center gap-2 text-sable">
        {icone}
        {libelle}
      </p>
      <div className="mt-1.5 text-[16px]">{children}</div>
    </div>
  );
}

/** Plan stylisé, affiché quand le navigateur ne peut pas dessiner la carte (WebGL2 indisponible). */
function PlanDeSecours({ nom, message }: { nom: string; message: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-pin-clair text-craie lg:pb-32">
      <CourbesNiveau className="absolute inset-0 size-full text-mousse/25" graine={7} />
      <span className="relative flex size-12 items-center justify-center rounded-full border-2 border-craie bg-pin shadow-lg">
        <Flag aria-hidden="true" className="size-5 fill-sable text-sable" />
      </span>
      <p className="relative rounded-md bg-pin px-3 py-1.5 font-titre text-[18px]">{nom}</p>
      <p className="relative max-w-xs px-5 text-center text-[15px] text-craie/80">{message}</p>
    </div>
  );
}
