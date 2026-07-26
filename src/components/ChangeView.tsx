import { useMap } from "react-leaflet";
import { useEffect } from "react";

type Props = {
  center: [number, number];
};

export default function ChangeView({ center }: Props) {
  const map = useMap();

  useEffect(() => {
    map.setView(center, map.getZoom(), {
      animate: true,
    });
  }, [center, map]);

  return null;
}