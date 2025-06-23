

import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import App from "../ParentOfNavAndLogin";


const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <App />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
