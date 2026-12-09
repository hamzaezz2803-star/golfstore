"use client";

/*
 * Carte MapLibre (composant « mapcn marker content », adapté au projet) :
 * fonds de carte CARTO à partir des données OpenStreetMap, thème clair ou sombre suivant la classe
 * `dark` / `light` de <html>, marqueurs et infobulles rendus en React.
 */

import * as MapLibreGL from "maplibre-gl";
import type { MarkerOptions, PopupOptions } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

// Worker servi depuis public/ (copié par scripts/copier-worker-carte.mjs) : Turbopack ne l'empaquette pas.
if (typeof window !== "undefined") MapLibreGL.setWorkerUrl("/vendor/maplibre-gl-worker.mjs");

const defaultStyles = {
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
};

type Theme = "light" | "dark";

type MapViewport = {
  center: [number, number];
  zoom: number;
  bearing: number;
  pitch: number;
};

type MapStyleOption = string | MapLibreGL.StyleSpecification;
type MapRef = MapLibreGL.Map;

type MapContextValue = {
  map: MapLibreGL.Map | null;
  isLoaded: boolean;
};

const MapContext = createContext<MapContextValue | null>(null);

function getDocumentTheme(): Theme | null {
  if (typeof document === "undefined") return null;
  if (document.documentElement.classList.contains("dark")) return "dark";
  if (document.documentElement.classList.contains("light")) return "light";
  return null;
}

function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function useResolvedTheme(themeProp?: Theme): Theme {
  const [detectedTheme, setDetectedTheme] = useState<Theme>(() => getDocumentTheme() ?? getSystemTheme());

  useEffect(() => {
    if (themeProp) return;
    const observer = new MutationObserver(() => {
      const docTheme = getDocumentTheme();
      if (docTheme) setDetectedTheme(docTheme);
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (event: MediaQueryListEvent) => {
      if (!getDocumentTheme()) setDetectedTheme(event.matches ? "dark" : "light");
    };
    mediaQuery.addEventListener("change", handleSystemChange);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener("change", handleSystemChange);
    };
  }, [themeProp]);

  return themeProp ?? detectedTheme;
}

function useMap() {
  const context = useContext(MapContext);
  if (!context) throw new Error("useMap doit être utilisé dans un composant Map");
  return context;
}

type MapProps = {
  children?: ReactNode;
  className?: string;
  theme?: Theme;
  styles?: { light?: MapStyleOption; dark?: MapStyleOption };
  viewport?: Partial<MapViewport>;
  onViewportChange?: (viewport: MapViewport) => void;
  loading?: boolean;
  /** Affiché à la place de la carte si le navigateur ne peut pas la dessiner (WebGL2 absent ou désactivé). */
  fallback?: ReactNode;
} & Omit<MapLibreGL.MapOptions, "container" | "style">;

function DefaultLoader() {
  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-pin/40">
      <div className="flex gap-1">
        <span className="size-1.5 animate-pulse rounded-full bg-craie/60" />
        <span className="size-1.5 animate-pulse rounded-full bg-craie/60 [animation-delay:150ms]" />
        <span className="size-1.5 animate-pulse rounded-full bg-craie/60 [animation-delay:300ms]" />
      </div>
    </div>
  );
}

function getViewport(map: MapLibreGL.Map): MapViewport {
  const center = map.getCenter();
  return {
    center: [center.lng, center.lat],
    zoom: map.getZoom(),
    bearing: map.getBearing(),
    pitch: map.getPitch(),
  };
}

const Map = forwardRef<MapRef, MapProps>(function Map(
  { children, className, theme: themeProp, styles, viewport, onViewportChange, loading = false, fallback = null, ...props },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mapInstance, setMapInstance] = useState<MapLibreGL.Map | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isStyleLoaded, setIsStyleLoaded] = useState(false);
  const [isUnsupported, setIsUnsupported] = useState(false);
  const styleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const internalUpdateRef = useRef(false);
  const resolvedTheme = useResolvedTheme(themeProp);
  const onViewportChangeRef = useRef(onViewportChange);
  // Options et thème lus seulement à la création de la carte (les changements de thème passent par setStyle).
  const initialRef = useRef({ props, viewport, resolvedTheme });

  useLayoutEffect(() => {
    onViewportChangeRef.current = onViewportChange;
  });

  const mapStyles = useMemo(
    () => ({ dark: styles?.dark ?? defaultStyles.dark, light: styles?.light ?? defaultStyles.light }),
    [styles],
  );

  useImperativeHandle(ref, () => mapInstance as MapLibreGL.Map, [mapInstance]);

  const clearStyleTimeout = useCallback(() => {
    if (styleTimeoutRef.current) {
      clearTimeout(styleTimeoutRef.current);
      styleTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const initial = initialRef.current;
    let map: MapLibreGL.Map;
    try {
      map = new MapLibreGL.Map({
        container: containerRef.current,
        style: initial.resolvedTheme === "dark" ? mapStyles.dark : mapStyles.light,
        renderWorldCopies: false,
        attributionControl: { compact: true },
        ...initial.props,
        ...initial.viewport,
      });
    } catch (erreur) {
      // Sans WebGL2 (navigateur ancien, accélération graphique coupée), MapLibre ne peut pas dessiner la carte.
      console.warn("Carte indisponible :", erreur);
      // L'échec n'est connu qu'en créant la carte, ce qui exige le conteneur déjà dans le DOM.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsUnsupported(true);
      return;
    }

    const styleDataHandler = () => {
      clearStyleTimeout();
      styleTimeoutRef.current = setTimeout(() => setIsStyleLoaded(true), 100);
    };
    const loadHandler = () => setIsLoaded(true);
    const moveHandler = () => {
      if (!internalUpdateRef.current) onViewportChangeRef.current?.(getViewport(map));
    };

    map.on("load", loadHandler);
    map.on("styledata", styleDataHandler);
    map.on("move", moveHandler);
    // La carte ne peut être créée qu'une fois le conteneur dans le DOM : l'instance est donc posée ici.
    setMapInstance(map);

    return () => {
      clearStyleTimeout();
      map.off("load", loadHandler);
      map.off("styledata", styleDataHandler);
      map.off("move", moveHandler);
      map.remove();
      setMapInstance(null);
      setIsLoaded(false);
      setIsStyleLoaded(false);
    };
  }, [clearStyleTimeout, mapStyles]);

  useEffect(() => {
    if (!mapInstance) return;
    // La carte est née avec le bon thème : on ne recharge le style que si le thème change ensuite.
    if (initialRef.current.resolvedTheme === resolvedTheme) return;
    initialRef.current.resolvedTheme = resolvedTheme;
    const nextStyle = resolvedTheme === "dark" ? mapStyles.dark : mapStyles.light;
    setIsStyleLoaded(false);
    mapInstance.setStyle(nextStyle);
  }, [resolvedTheme, mapStyles, mapInstance]);

  useEffect(() => {
    if (!mapInstance || !viewport) return;
    internalUpdateRef.current = true;
    mapInstance.jumpTo(viewport);
    requestAnimationFrame(() => {
      internalUpdateRef.current = false;
    });
  }, [mapInstance, viewport]);

  const contextValue = useMemo(() => ({ map: mapInstance, isLoaded: isLoaded && isStyleLoaded }), [mapInstance, isLoaded, isStyleLoaded]);

  if (isUnsupported) return <div className={cn("relative h-full w-full", className)}>{fallback}</div>;

  return (
    <MapContext.Provider value={contextValue}>
      <div ref={containerRef} className={cn("relative h-full w-full", className)}>
        {(!isLoaded || loading) && <DefaultLoader />}
        {mapInstance && children}
      </div>
    </MapContext.Provider>
  );
});

type MarkerContextValue = {
  marker: MapLibreGL.Marker;
  map: MapLibreGL.Map | null;
};

const MarkerContext = createContext<MarkerContextValue | null>(null);

function useMarkerContext() {
  const context = useContext(MarkerContext);
  if (!context) throw new Error("Les éléments de marqueur doivent être placés dans MapMarker");
  return context;
}

type MapMarkerProps = {
  longitude: number;
  latitude: number;
  children: ReactNode;
  onClick?: (event: MouseEvent) => void;
  onMouseEnter?: (event: MouseEvent) => void;
  onMouseLeave?: (event: MouseEvent) => void;
  onDragStart?: (lngLat: { lng: number; lat: number }) => void;
  onDrag?: (lngLat: { lng: number; lat: number }) => void;
  onDragEnd?: (lngLat: { lng: number; lat: number }) => void;
} & Omit<MarkerOptions, "element">;

function MapMarker({ longitude, latitude, children, onClick, onMouseEnter, onMouseLeave, onDragStart, onDrag, onDragEnd, draggable = false, ...markerOptions }: MapMarkerProps) {
  const { map } = useMap();
  const callbacksRef = useRef({ onClick, onMouseEnter, onMouseLeave, onDragStart, onDrag, onDragEnd });
  useLayoutEffect(() => {
    callbacksRef.current = { onClick, onMouseEnter, onMouseLeave, onDragStart, onDrag, onDragEnd };
  });

  // Le marqueur est créé une seule fois ; position et déplacement sont mis à jour par effet.
  const [marker] = useState(() =>
    new MapLibreGL.Marker({ ...markerOptions, element: document.createElement("div"), draggable }).setLngLat([longitude, latitude]),
  );

  // Les événements relaient les derniers rappels reçus en props.
  useEffect(() => {
    const element = marker.getElement();
    const surClic = (event: MouseEvent) => callbacksRef.current.onClick?.(event);
    const surEntree = (event: MouseEvent) => callbacksRef.current.onMouseEnter?.(event);
    const surSortie = (event: MouseEvent) => callbacksRef.current.onMouseLeave?.(event);
    const relayer = (rappel: "onDragStart" | "onDrag" | "onDragEnd") => () => {
      const lngLat = marker.getLngLat();
      callbacksRef.current[rappel]?.({ lng: lngLat.lng, lat: lngLat.lat });
    };
    const debut = relayer("onDragStart");
    const pendant = relayer("onDrag");
    const fin = relayer("onDragEnd");
    element.addEventListener("click", surClic);
    element.addEventListener("mouseenter", surEntree);
    element.addEventListener("mouseleave", surSortie);
    marker.on("dragstart", debut);
    marker.on("drag", pendant);
    marker.on("dragend", fin);
    return () => {
      element.removeEventListener("click", surClic);
      element.removeEventListener("mouseenter", surEntree);
      element.removeEventListener("mouseleave", surSortie);
      marker.off("dragstart", debut);
      marker.off("drag", pendant);
      marker.off("dragend", fin);
    };
  }, [marker]);

  useEffect(() => {
    if (!map) return;
    marker.addTo(map);
    return () => {
      marker.remove();
    };
  }, [map, marker]);

  useEffect(() => {
    const position = marker.getLngLat();
    if (position.lng !== longitude || position.lat !== latitude) marker.setLngLat([longitude, latitude]);
    if (marker.isDraggable() !== draggable) marker.setDraggable(draggable);
  }, [marker, longitude, latitude, draggable]);

  return <MarkerContext.Provider value={{ marker, map }}>{children}</MarkerContext.Provider>;
}

type MarkerContentProps = {
  children?: ReactNode;
  className?: string;
};

function MarkerContent({ children, className }: MarkerContentProps) {
  const { marker } = useMarkerContext();
  return createPortal(
    <div className={cn("relative cursor-pointer", className)}>{children || <DefaultMarkerIcon />}</div>,
    marker.getElement(),
  );
}

function DefaultMarkerIcon() {
  return <div className="relative size-4 rounded-full border-2 border-craie bg-pin shadow-lg" />;
}

type MarkerTooltipProps = {
  children: ReactNode;
  className?: string;
} & Omit<PopupOptions, "className" | "closeButton" | "closeOnClick">;

function MarkerTooltip({ children, className, ...popupOptions }: MarkerTooltipProps) {
  const { marker, map } = useMarkerContext();
  const [container] = useState(() => document.createElement("div"));
  const [tooltip] = useState(() =>
    new MapLibreGL.Popup({ offset: 16, ...popupOptions, closeOnClick: true, closeButton: false }).setMaxWidth("none"),
  );

  useEffect(() => {
    if (!map) return;
    tooltip.setDOMContent(container);
    const element = marker.getElement();
    const handleMouseEnter = () => tooltip.setLngLat(marker.getLngLat()).addTo(map);
    const handleMouseLeave = () => tooltip.remove();
    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
      tooltip.remove();
    };
  }, [container, map, marker, tooltip]);

  return createPortal(
    <div className={cn("pointer-events-none rounded-md bg-encre px-2 py-1 text-[14px] text-balance text-craie shadow-md", className)}>{children}</div>,
    container,
  );
}

type MarkerLabelProps = {
  children: ReactNode;
  className?: string;
  position?: "top" | "bottom";
};

function MarkerLabel({ children, className, position = "top" }: MarkerLabelProps) {
  const positionClasses = { top: "bottom-full mb-1", bottom: "top-full mt-1" };
  return (
    <div className={cn("absolute left-1/2 -translate-x-1/2 text-[14px] font-medium whitespace-nowrap text-encre", positionClasses[position], className)}>
      {children}
    </div>
  );
}

export { Map, useMap, MapMarker, MarkerContent, MarkerTooltip, MarkerLabel };
