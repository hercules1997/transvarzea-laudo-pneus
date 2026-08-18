// /* eslint-disable react-hooks/exhaustive-deps */
// import { useEffect } from "react";
// import QRCode from "react-native-qrcode-svg";

// export default function QrCodeGenerator({ value, onGenerated }) {
//   let qrRef = null;

//   useEffect(() => {
//     if (!value) return;

//     const timer = setTimeout(() => {
//       if (!qrRef) return;

//       qrRef.toDataURL((base64) => {
//         if (base64) {
//           onGenerated(`data:image/png;base64,${base64}`);
//         }
//       });
//     }, 300);

//     return () => clearTimeout(timer);
//   }, [value]);

//   return (
//     <QRCode
//       value={value}
//       size={200}
//       getRef={(ref) => (qrRef = ref)}
//     />
//   );
// }

import { useEffect, useRef } from "react";
import QRCode from "react-native-qrcode-svg";

export default function QrCodeGenerator({ value, onGenerated }) {
  const qrRef = useRef(null);

  useEffect(() => {
    if (!value) {
      return;
    }

    let cancelado = false;

    const timer = setTimeout(() => {
      if (cancelado || !qrRef.current) {
        return;
      }

      try {
        qrRef.current.toDataURL((base64) => {
          if (cancelado || !base64) {
            return;
          }

          onGenerated(`data:image/png;base64,${base64}`);
        });
      } catch (error) {
        console.error("Erro ao gerar QR Code:", error);
      }
    }, 100);

    return () => {
      cancelado = true;
      clearTimeout(timer);
    };
  }, [value]);

  return (
    <QRCode
      value={value}
      size={200}
      getRef={(ref) => {
        qrRef.current = ref;
      }}
    />
  );
}