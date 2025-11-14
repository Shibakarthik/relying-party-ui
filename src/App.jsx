import { generatePKCE } from "./pkce";

function App() {
  async function signIn() {
    const { code_verifier, code_challenge } = await generatePKCE();
    localStorage.setItem("code_verifier", code_verifier);

    const params = new URLSearchParams({
      response_type: "code",
      client_id: import.meta.env.VITE_CLIENT_ID,
      redirect_uri: import.meta.env.VITE_REDIRECT_URI,
      scope: "openid profile",
      code_challenge_method: "S256",
      code_challenge,
      state: Math.random().toString(36).substring(2),
    });

    window.location = `${import.meta.env.VITE_AUTH_URL}?${params.toString()}`;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Simple eSignet Login</h1>
      <button onClick={signIn}>Sign in with eSignet</button>
    </div>
  );
}

export default App;
