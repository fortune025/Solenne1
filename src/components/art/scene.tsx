import Image, { type StaticImageData } from "next/image";
import type { SceneName } from "@/lib/content/types";
import dusk from "../../../public/media/home/dusk.jpg";
import midday from "../../../public/media/home/midday.jpg";
import night from "../../../public/media/home/night.jpg";
import battery from "../../../public/media/scenes/battery.jpg";
import bungalow from "../../../public/media/scenes/bungalow.jpg";
import office from "../../../public/media/scenes/office.jpg";
import warehouse from "../../../public/media/scenes/warehouse.jpg";

/** The position keeps the panels or equipment in view on tall and wide crops. */
const scenes: Record<SceneName, { image: StaticImageData; position: string }> = {
  home: { image: midday, position: "72% 35%" },
  "home-dusk": { image: dusk, position: "72% 35%" },
  office: { image: office, position: "43% 45%" },
  warehouse: { image: warehouse, position: "50% 60%" },
  battery: { image: battery, position: "46% 40%" },
  bungalow: { image: bungalow, position: "50% 50%" },
};

/** Fills its positioned parent with a photo. Only the main home has a night version. */
export function Scene({
  name,
  atNight = false,
  sizes = "100vw",
}: {
  name: SceneName;
  atNight?: boolean;
  sizes?: string;
}) {
  const { image, position } = scenes[name];
  return (
    <Image
      src={atNight && name === "home" ? night : image}
      alt=""
      fill
      sizes={sizes}
      style={{ objectPosition: position }}
      className="object-cover"
    />
  );
}
