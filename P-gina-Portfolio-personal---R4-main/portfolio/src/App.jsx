import { useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Login from "./components/Login";

function App() {
  const [user, setUser] = useState(null); // { role: "admin" } o { role: "viewer" }

  const handleLogin = (role) => {
    // ✅ Acepta tanto strings ("admin") como objetos { role: "admin" }
    if (typeof role === "string") {
      setUser({ role });
    } else {
      setUser(role);
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return (
      <Login
        onLogin={handleLogin}
        onViewer={() => handleLogin({ role: "viewer" })}
      />
    );
  }

  return (
    <>
      <Header onLogout={handleLogout} role={user.role} />
<About role={user.role} />
<Skills role={user.role} />
<Experience role={user.role} />
<Projects role={user.role} />
<Contact role={user.role} />

    </>
  );
}

export default App;
