import { NavLink } from "react-router-dom";

const links = [
  { to: "/",          end: true,  icon: "⚖",  label: "Processos"  },
  { to: "/andamentos",            icon: "📋", label: "Andamentos" },
  { to: "/clientes",              icon: "👤", label: "Clientes"   },
  { to: "/advogados",             icon: "🎓", label: "Advogados"  },
];

function Navbar({ open, onToggle }) {
  return (
    <aside className={`sidebar${open ? " open" : ""}`}>
      <div className="sidebar-logo">
        <div className="sidebar-logo-mark">
          <div className="logo-icon">⚖</div>
          <span>ADV Pro</span>
        </div>
        <div className="sidebar-logo-sub">Sistema Jurídico</div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-label">Módulos</div>
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            onClick={() => open && onToggle()}
          >
            <span className="nav-icon">{l.icon}</span>
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="sidebar-footer-text">
          Gestão jurídica<br />
          <strong style={{ color: "var(--gold)", opacity: 0.7 }}>v2.0</strong>
        </p>
      </div>
    </aside>
  );
}

export default Navbar;
