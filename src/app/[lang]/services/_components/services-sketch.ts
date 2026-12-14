/**
 * Structural data for the services hub page: anchors, photos and vehicle
 * cutouts. Every user-facing string lives in `dict.services.servicesHub`
 * (see `src/app/[lang]/dictionaries/*.json`), keyed by locale, so this file
 * stays language neutral. The array order is the display order and must line
 * up with `servicesHub.sections`.
 */
export interface SketchService {
  id: string;
  /** Locale-relative path — prefix with localeBase(lang) at render time. */
  href: string;
  /** Scene photo for this section. */
  image: string;
  /** Fleet vehicle cutout shown in the side panel. */
  vehicleSrc: string;
}

const IMGS = "/services/www.ab.limo-services-images";

export const SKETCH_SERVICES: SketchService[] = [
  {
    id: "chauffeur",
    href: "/services/chauffeur-vip",
    image: `${IMGS}/image2.jpg`,
    vehicleSrc: "/cars/sedans/msc.png",
  },
  {
    id: "airport",
    href: "/services/airport-transfers",
    image: `${IMGS}/image3.jpg`,
    vehicleSrc: "/cars/sedans/BMW.png",
  },
  {
    id: "corporate",
    href: "/services/corporate-transportation",
    image: `${IMGS}/image4.jpg`,
    vehicleSrc: "/cars/sedans/LEXUS.png",
  },
  {
    id: "events",
    href: "/services/event-transportation",
    image: `${IMGS}/image5.jpg`,
    vehicleSrc: "/cars/vans/V_Class.png",
  },
  {
    id: "groups",
    href: "/services/bus-coach-hire",
    image: `${IMGS}/image6.jpg`,
    vehicleSrc: "/cars/buses/Mid_Size_Bus.png",
  },
  {
    id: "tourism",
    href: "/services/tourism-transportation",
    image: `${IMGS}/image7.jpg`,
    vehicleSrc: "/cars/suvs/CADILAC.png",
  },
];
