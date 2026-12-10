import { useState } from "react";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";

const GoogleMap = () => {
  const GoogleKey = import.meta.env.VITE_PUBLIC_GOOGLE_KEY;
  const GoogleId = import.meta.env.VITE_PUBLIC_GOOGLE_ID;
  const [open, setOpen] = useState(false);
  const position = { lat: 25.707501183176106, lng: -100.24569083252186 };

  return (
    <APIProvider apiKey={GoogleKey}>
      <div className="h-64 w-[95%] ">
        <Map defaultZoom={12} defaultCenter={position} mapId={GoogleId}>
          <AdvancedMarker position={position} onClick={() => setOpen(true)}>
            <Pin
              background={"purple"}
              borderColor={"green"}
              glyphColor={"green"}
            />
          </AdvancedMarker>
          {open && (
            <InfoWindow position={position} onCloseClick={() => setOpen(false)}>
              <p className="font-Artifika text-secundary bg-primary/20">
                The Mejora's Nails
              </p>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
};

export default GoogleMap;
