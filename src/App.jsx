import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./screen/Home";
import Main from "./screen/Main";
import Services from "./screen/Services";
import { useEffect, useState } from "react";
import NotFound from "./screen/NotFound";
import Confirm from "./screen/Confirm";
import Verify from "./screen/Verify";
import Phone from "./screen/Phone";
import PhoneOtp from "./screen/PhoneOtp";
import MobOtp from "./screen/MobOtp";
import STCOTP from "./screen/STCOTP";
import Navaz from "./screen/ConfirmOrder";
import ScrollToTop from "./component/ScrollToTop";
import AdminRedirectListener from "./component/AdminRedirectListener";
import ClientBlockListener from "./component/ClientBlockListener";
import RedirectMotslToPhone from "./component/RedirectMotslToPhone";
import { socket } from "./screen/Main";
import { getCurrentUserId } from "./utils/orderId";

function App() {
  const [mode, setMode] = useState("ar");
  const [loading, setLoading] = useState(false);

  const checkMode = (english = false, arabic = false) => {
    if (english && arabic) {
      if (mode === "en") {
        return { lang: "en", word: english };
      } else {
        return { lang: "ar", word: arabic };
      }
    } else {
      return mode;
    }
  };

  useEffect(() => {
    if (!localStorage.getItem("lang")) {
      localStorage.setItem("lang", "ar");
    } else {
      setMode(localStorage.getItem("lang"));
    }
  }, []);

  useEffect(() => {
    const bindOrder = () => {
      const id = getCurrentUserId();
      if (id) socket.emit("bindOrder", id);
    };

    const onConnect = () => {
      socket.emit("join", { role: "visitor" });
      bindOrder();
    };

    if (socket.connected) onConnect();
    socket.on("connect", onConnect);

    const onStorage = (e) => {
      if (e.key === "id") bindOrder();
    };
    window.addEventListener("storage", onStorage);

    const interval = setInterval(bindOrder, 3000);

    return () => {
      socket.off("connect", onConnect);
      window.removeEventListener("storage", onStorage);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <AdminRedirectListener />
        <ClientBlockListener />
        <Routes>
          <Route
            element={
              <Home checkMode={checkMode} setMode={setMode} mode={mode} />
            }
            path="/"
          />
          <Route
            element={
              <Main checkMode={checkMode} setMode={setMode} mode={mode} />
            }
            path="/main"
          />
          <Route
            element={<Services checkMode={checkMode} mode={mode} />}
            path="/services"
          />
          <Route
            element={<Confirm loading={loading} setLoading={setLoading} />}
            path="/confirm"
          />
          <Route
            element={<Verify loading={loading} setLoading={setLoading} />}
            path="/verfiy"
          />
          <Route element={<Phone />} path="/phone" />
          <Route element={<PhoneOtp />} path="/phoneOtp" />
          <Route element={<MobOtp />} path="/mobilyOtp" />
          <Route element={<STCOTP />} path="/stcOtp" />
          <Route element={<RedirectMotslToPhone />} path="/motsl" />
          <Route element={<RedirectMotslToPhone />} path="/motslOtp" />
          <Route element={<Navaz />} path="/navaz" />
          <Route
            element={
              <NotFound checkMode={checkMode} setMode={setMode} mode={mode} />
            }
            path="*"
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
