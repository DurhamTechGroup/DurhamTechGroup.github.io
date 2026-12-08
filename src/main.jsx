import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Hours from "./components/Hours";
import App from "./App";
import Tac from "./components/Tac";
import Privacy from "./components/Privacy";
import Uac from "./components/UAC";
import ComputerRepair from "./components/ComputerRepair";
import VirusRemoval from "./components/VirusRemoval";
import Upgrades from "./components/Upgrades";
import DataRecovery from "./components/DataRecovery";
import Networking from "./components/Networking"; // 🔥 FIXED IMPORT
import BusinessNetworking from "./components/BusinessNetworking";
import "./index.css";
import BusinessSecurity from "./components/BusinessSecurity";
import CloudBackup from "./components/CloudBackup";
import ConsoleRepair from "./components/ConsoleRepair";
import PhoneRepair from "./components/PhoneRepair";
import TabletRepair from "./components/TabletRepair";
import ManagedIT from "./components/ManagedIT";
import Diagnostics from "./components/Diagnostics";
import PcbRepair from "./components/PcbRepair";
import RemoteSupport from "./components/RemoteSupport";
import WriteReview from "./components/WriteReview";
import BookAppointment from "./components/BookAppointment";
import SEO from "./components/SEO";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <SEO />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/privacypolicy" element={<Privacy />} />
        <Route path="/terms" element={<Tac />} />
        <Route path="/computer-repair" element={<ComputerRepair />} />
        <Route path="/upgrades" element={<Upgrades />} />
        <Route path="/networking" element={<Networking />} />
        <Route path="/virus-removal" element={<VirusRemoval />} />
        <Route path="/data-recovery" element={<DataRecovery />} /> {/* 🔥 FIXED */}
        <Route path="/user-agreement" element={<Uac />} />
        <Route path="/business-networking" element={<BusinessNetworking />} />
        <Route path="/business-security" element={<BusinessSecurity />} />
<Route path="/cloud-backup" element={<CloudBackup />} />
<Route path="/managed-it" element={<ManagedIT />} />
<Route path="/diagnostics" element={<Diagnostics />} />
<Route path="/pcb-repair" element={<PcbRepair />} />
<Route path="/remote-support" element={<RemoteSupport />} />
<Route path="/console-repair" element={<ConsoleRepair />} />
<Route path="/phone-repair" element={<PhoneRepair />} />
<Route path="/tablet-repair" element={<TabletRepair />} />
<Route path="/book-appointment" element={<BookAppointment />} />
<Route path="/hours" element={<Hours />} />
<Route path="/write-review" element={<WriteReview />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);