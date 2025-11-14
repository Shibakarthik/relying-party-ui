import { useEffect, useState } from "react";

export default function Profile() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_RP_SERVICE}/userinfo`)
      .then((res) => res.json())
      .then(setData);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>User Info</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
}
