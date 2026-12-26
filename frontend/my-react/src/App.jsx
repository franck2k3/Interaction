
import { useEffect } from "react";

const App = () => {
  useEffect(() => {
    fetch("/api/users")
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json();
      })
      .then(data => console.table(data))
      .catch(error => console.error(error));
  }, []);

  return <h1>Test API Users</h1>;
};

export default App;
