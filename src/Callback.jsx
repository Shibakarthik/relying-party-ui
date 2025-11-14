import { useEffect } from "react";

function Callback() {
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get("code");

    if (!code) {
      console.error("No auth code found");
      return;
    }

    async function fetchUserInfo() {
      try {
        console.log("Fetching user data from Virt...");

        // Payload using environment variables
        const payload = {
          code,
          client_id: import.meta.env.VITE_CLIENT_ID,
          redirect_uri: import.meta.env.VITE_REDIRECT_URI,
          grant_type: import.meta.env.VITE_GRANT_TYPE
        };

        // Call Virt service endpoint
        const res = await fetch(`${import.meta.env.VITE_RP_SERVICE}/fetchUserInfo`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          console.error("Failed to fetch user info:", res.status, res.statusText);
          return;
        }

        const data = await res.json();
        console.log("UserInfo =>", data);

      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    }

    fetchUserInfo();
  }, []);

  return <h2>Processing authentication...</h2>;
}

export default Callback;
