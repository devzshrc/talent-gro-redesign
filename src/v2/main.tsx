import { createRoot } from "react-dom/client";
import "../index.css";
import { DirectoryPage } from "../Directory";
import { Library } from "../Library";
import { useEditionPage } from "../useEditionPage";
import { Header, Footer } from "./Frame";
import { Home } from "./Home";
import { SiteLink as Link } from "../SiteLink";
import "./edition.css";
import "./product.css";

function Edition() {
  const { home, person, entry, requested, contact, dark, library, refresh } =
    useEditionPage();
  if (library) return <Library />;
  return (
    <div className="m-shell" data-dark={dark}>
      <Header
        person={person}
        contact={contact}
        onSwitch={home ? refresh : undefined}
      />
      {home ? (
        <Home person={person} refresh={refresh} />
      ) : entry ? (
        <DirectoryPage entry={entry} audience={requested} />
      ) : (
        <div className="m-frame m-close">
          <h2>Page not found</h2>
          <Link href="/" className="m-btn">
            Return to TalentGro
          </Link>
        </div>
      )}
      <Footer />
    </div>
  );
}
createRoot(document.getElementById("edition")!).render(<Edition />);
