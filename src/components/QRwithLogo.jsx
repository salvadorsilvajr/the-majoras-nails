import { QRCodeSVG } from "qrcode.react";

export default function QRWithLogo() {
  return (
    <div className="bg-white p-4 rounded shadow w-fit">
      <QRCodeSVG
        value="https://jinx-studio.web.app/"
        size={220}
        level="H" // High error correction (up to 30% damage tolerance)
        imageSettings={{
          src: "/logo.jpg", // Local path, imported asset, or URL
          height: 44,
          width: 44,
          excavate: true, // Clears the QR modules behind the logo
        }}
      />
    </div>
  );
}
