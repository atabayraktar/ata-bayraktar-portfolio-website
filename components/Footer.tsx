import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="shell mb-4 mt-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4 text-ash">
      <p>© 2026 <span className="logo text-bone">ata</span></p>
      <SocialLinks up />
    </footer>
  );
}
