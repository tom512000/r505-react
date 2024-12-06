import propTypes from "prop-types";
import { useEffect, useState } from "react";

export default function registerSw({ serviceWorkerPath, onNotification }) {
  const [isSwRegistered, setIsSwRegistered] = useState(false);

  useEffect(() => {
    const registerServiceWorker = async () => {
      if ("serviceWorker" in navigator) {
        try {
          const registration = await navigator.serviceWorker.register(
            serviceWorkerPath,
            {
              scope: "/",
            },
          );
          if (registration.installing) {
            console.log("Installation du Service Worker en cours");
            onNotification();
          } else if (registration.waiting) {
            console.log("Service Worker installé");
            onNotification();
          } else if (registration.active) {
            console.log("Service Worker actif");
            onNotification();
          }
          setIsSwRegistered(true);
        } catch (error) {
          console.error(
            `L'enregistrement du Service Worker a échoué : ${error}`,
          );
          onNotification();
        }
      }
    };

    registerServiceWorker();
  }, [serviceWorkerPath]);

  return isSwRegistered;
}

registerSw.propTypes = {
  serviceWorkerPath: propTypes.string.isRequired,
  onNotification: propTypes.func.isRequired,
};
