import { useEffect } from "react";
import relyingPartyService from "./services/relyingPartyService";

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
        const data = await relyingPartyService.post_fetchUserInfo(
          code,
          import.meta.env.VITE_CLIENT_ID,
          import.meta.env.VITE_REDIRECT_URI,
          import.meta.env.VITE_GRANT_TYPE
        );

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
