import SocialLinks from "./SocialLinks";
import { COPYRIGHT_YEAR } from "shared/config/constants";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 border-t border-slate-800">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm font-medium">
            © Derechos reservados {COPYRIGHT_YEAR}
          </p>

          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
