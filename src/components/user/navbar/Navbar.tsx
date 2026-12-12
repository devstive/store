import AnnouncementBar from "../announcementbar/announcementbar";
import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full">
      <AnnouncementBar />
      <DesktopNavbar />
      <MobileNavbar />
    </header>
  );
}

export default Navbar;