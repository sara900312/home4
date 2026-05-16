import { Facebook, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-border/60">
      <div className="container py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-[15px] font-medium">
        <p className="text-muted-foreground order-3 sm:order-1">
          © 2026 NEOMART – جميع الحقوق محفوظة
        </p>

        <div className="flex gap-8 order-2 items-center">
          <a
            href="https://www.facebook.com/Neomart.Space/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="w-7 h-7" />
          </a>
          <a
            href="https://www.instagram.com/neomart_beauty/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
            aria-label="Instagram"
          >
            <Instagram className="w-7 h-7" />
            <span className="text-sm font-medium">Beauty</span>
          </a>
        </div>

        <p className="text-lg font-extrabold neomart-logo select-none order-1 sm:order-3">
          NEOMART
        </p>
      </div>
    </footer>
  );
};

export default Footer;
