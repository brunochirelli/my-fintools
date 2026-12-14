import { NavLink } from "react-router";
import "./NavMenu.css";

type NavMenuProps = {
  label: string;
  links: { to: string; label: string }[];
};

export function NavMenu({ label, links }: NavMenuProps) {
  return (
    <nav className="nav-menu" aria-label={label}>
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} className="nav-menu-link">
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}
