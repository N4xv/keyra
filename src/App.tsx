import { useEffect, useState } from "react";
import "@fontsource-variable/inter";
import {
  MonitorSmartphone,
  Cloud,
  Shuffle,
  UserRound,
  ArrowRight,
  Check,
  Copy,
  Database,
  Eye,
  EyeOff,
  FileKey,
  FolderOpen,
  HardDrive,
  KeyRound,
  LockKeyhole,
  Menu,
  RefreshCw,
  Search,
  ShieldCheck,
  Star,
  WifiOff,
  X,
} from "lucide-react";

// Conecta estas rutas a las pantallas de tu aplicación.
const createUrl = "/create",
  openUrl = "/open";
const links = [
  ["Demo", "demo"],
  ["Cómo funciona", "como"],
  ["Seguridad", "seguridad"],
  ["Generador", "funciones"],
  ["Comparativa", "comparativa"],
];
const accounts = [
  ["Google", "alex@example.com"],
  ["Spotify", "musica@example.com"],
  ["Netflix", "casa@example.com"],
  ["GitHub", "dev@example.com"],
];
function Mark() {
  return (
    <svg viewBox="0 0 36 36" width="34" height="34" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill="#54ceff" />
      <path
        d="M10 8v20m1-9L23 8m-7 7 11 12"
        fill="none"
        stroke="#062b45"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="8" r="4" fill="#062b45" />
    </svg>
  );
}
function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Keyra, inicio">
      <Mark />
      Keyra
    </a>
  );
}
// SVG locales de Simple Icons. El logotipo de Google usa sus cuatro colores.
const paths: Record<string, string> = {
  GitHub:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  Netflix:
    "m5.398 0 8.348 23.602c2.346.059 4.856.398 4.856.398L10.113 0H5.398zm8.489 0v9.172l4.715 13.33V0h-4.715zM5.398 1.5V24c1.873-.225 2.81-.312 4.715-.398V14.83L5.398 1.5z",
  Spotify:
    "M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z",
};
function Logo({ name }: { name: string }) {
  if (name === "Google")
    return (
      <svg aria-hidden="true" className="service" viewBox="0 0 48 48">
        <path
          fill="#EA4335"
          d="M24 9.5c3.55 0 6.73 1.22 9.24 3.6l6.87-6.88C35.95 2.36 30.52 0 24 0 14.6 0 6.49 5.38 2.54 13.22l8 6.2C12.43 13.72 17.74 9.5 24 9.5"
        />
        <path
          fill="#4285F4"
          d="M46.98 24.55c0-1.57-.14-3.08-.4-4.55H24v9.1h12.94a11.07 11.07 0 0 1-4.8 7.24l7.76 6.03c4.54-4.18 7.08-10.35 7.08-17.82"
        />
        <path
          fill="#FBBC05"
          d="M10.53 28.58A14.4 14.4 0 0 1 9.77 24c0-1.59.28-3.13.76-4.58l-8-6.2A24 24 0 0 0 0 24c0 3.88.93 7.54 2.54 10.78z"
        />
        <path
          fill="#34A853"
          d="M24 48c6.48 0 11.91-2.14 15.9-5.64l-7.77-6.03c-2.16 1.45-4.92 2.17-8.13 2.17-6.26 0-11.57-4.22-13.47-9.92l-8 6.2C6.5 42.62 14.6 48 24 48"
        />
      </svg>
    );
  return (
    <svg
      className="service"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill={
        name === "Spotify"
          ? "#14bb57"
          : name === "Netflix"
            ? "#e50914"
            : "#17171b"
      }
    >
      <path d={paths[name]} />
    </svg>
  );
}
function Engraving() {
  return (
    <svg
      className="engraving"
      viewBox="0 0 1200 480"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 62 }, (_, i) => (
        <path
          key={i}
          stroke="#ffffff"
          opacity=".55"
          strokeWidth=".85"
          d={`M-20 ${70 + i * 6} C${135 + i * 3} ${70 - i * 5} ${40 + i * 2} ${565 - i * 6} 470 465 S${1020 - i * 2} ${-290 + i * 10} 1230 ${100 + i * 6}`}
        />
      ))}
    </svg>
  );
}
function Vault() {
  const [query, search] = useState(""),
    [favorites, setFavorites] = useState(["Google", "GitHub"]),
    [only, filter] = useState(false),
    [selected, select] = useState("Google"),
    [visible, reveal] = useState(false),
    [copied, mark] = useState(""),
    [locked, lock] = useState(false);
  const rows = accounts.filter(
    ([name, email]) =>
      (!only || favorites.includes(name)) &&
      (name + " " + email).toLowerCase().includes(query.toLowerCase()),
  );
  const current = rows.find(([name]) => name === selected) ?? rows[0];
  const password = "contraseña1234";
  function reset() {
    reveal(false);
    mark("");
  }
  return (
    <section className="stage" id="demo" aria-label="Bóveda de demostración">
      <Engraving />
      <div className="window">
        {locked ? (
          <div className="locked">
            <LockKeyhole />
            <h3>Demo bloqueada</h3>
            <button className="btn" onClick={() => lock(false)}>
              Volver a la demo
            </button>
          </div>
        ) : (
          <>
            <div className="rail">
              <Brand />
              <button
                aria-pressed={!only}
                onClick={() => {
                  filter(false);
                  reset();
                }}
              >
                <KeyRound />
                Contraseñas
              </button>
              <button
                aria-pressed={only}
                onClick={() => {
                  filter(true);
                  reset();
                }}
              >
                <Star />
                Favoritos
              </button>
              <button
                onClick={() => {
                  reset();
                  lock(true);
                }}
              >
                <LockKeyhole />
                Bloquear
              </button>
            </div>
            <div className="list">
              <div className="row">
                <strong>{only ? "Favoritos" : "Mi bóveda"}</strong>
                <small>Demo interactiva</small>
              </div>
              <label>
                <Search />
                <input
                  aria-label="Buscar en la demo"
                  placeholder="Buscar credenciales"
                  value={query}
                  onChange={(e) => {
                    search(e.target.value);
                    reset();
                  }}
                />
              </label>
              {rows.map(([name, email]) => (
                <div className="account" key={name}>
                  <button
                    onClick={() => {
                      select(name);
                      reset();
                    }}
                    aria-pressed={name === current?.[0]}
                  >
                    <Logo name={name} />
                    <span>
                      {name}
                      <small>{email}</small>
                    </span>
                  </button>
                  <button
                    aria-label={"Favorito " + name}
                    aria-pressed={favorites.includes(name)}
                    onClick={() => {
                      setFavorites(
                        favorites.includes(name)
                          ? favorites.filter((n) => n !== name)
                          : [...favorites, name],
                      );
                      reset();
                    }}
                  >
                    <Star />
                  </button>
                </div>
              ))}
              {!rows.length && <p>No hay resultados.</p>}
            </div>
            <div className="record">
              {current ? (
                <>
                  <Logo name={current[0]} />
                  <h3>{current[0]}</h3>
                  <small>Usuario</small>
                  <strong>{current[1]}</strong>
                  <small>Contraseña</small>
                  <div className="row field">
                    <code>{visible ? password : "••••••••••••"}</code>
                    <button
                      aria-label={visible ? "Ocultar clave" : "Mostrar clave"}
                      onClick={() => reveal(!visible)}
                    >
                      {visible ? <EyeOff /> : <Eye />}
                    </button>
                    <button
                      aria-label="Copiar clave ficticia"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(password);
                          mark(current[0]);
                        } catch {
                          reveal(true);
                          mark("manual");
                        }
                      }}
                    >
                      {copied === current[0] ? <Check /> : <Copy />}
                    </button>
                  </div>
                  <small role="status">
                    {copied === current[0]
                      ? "Contraseña copiada"
                      : copied === "manual"
                        ? "Selecciona el texto para copiarlo"
                        : "Datos ficticios para la demostración"}
                  </small>
                </>
              ) : (
                <span>Selecciona una cuenta</span>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
// Cada línea se ilumina desde el inicio hasta la punta de la flecha.
function Connector({ merge = false }: { merge?: boolean }) {
  const paths = merge
    ? [
        "M125 0 V10 Q125 22 137 22 H238 Q250 22 250 34 V49",
        "M375 0 V10 Q375 22 363 22 H262 Q250 22 250 34 V49",
      ]
    : ["M250 0 V49"];
  return (
    <svg
      className="conduit"
      viewBox="0 0 500 52"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
      <path d="M244 43 L250 49 L256 43" />
      <g className="light">
        {paths.map((d) => (
          <path key={d} pathLength="100" d={d} />
        ))}
        <path className="tip" d="M244 43 L250 49 L256 43" />
      </g>
    </svg>
  );
}

function Flow() {
  return (
    <section id="seguridad" className="flow" aria-labelledby="security-title">
      <div className="wrap block security-layout">
        <div className="security-copy">
          <h2 id="security-title">
            De la contraseña <br />
            <span>al archivo cifrado</span>
          </h2>
          <p>
            Tu contraseña maestra es el punto de partida. El navegador la
            combina con un valor aleatorio único para cada bóveda, llamado{" "}
            <em>salt</em>.
          </p>
          <p>
            Con esos dos datos, PBKDF2 genera una clave. AES-256-GCM la usa para
            cifrar tus credenciales y comprobar su integridad al abrir la
            bóveda.
          </p>
          <div className="reminder">
            <LockKeyhole />
            <div>
              <strong>Conserva tu contraseña maestra</strong>
              <p>
                Keyra no puede restablecerla. La necesitarás también para abrir
                una copia de seguridad en formato <code>.vault</code>.
              </p>
            </div>
          </div>
        </div>
        <div
          className="process"
          role="group"
          aria-label="Proceso de cifrado en el navegador"
        >
          <div className="inputs">
            <div>
              <KeyRound />
              Contraseña maestra
            </div>
            <div>
              <Shuffle />
              Salt aleatorio
            </div>
          </div>
          <Connector merge />
          <div className="operation">
            <span>
              <RefreshCw />
            </span>
            <div>
              <strong>PBKDF2</strong>
              <small>Deriva la clave de cifrado</small>
            </div>
          </div>
          <Connector />
          <div className="operation">
            <span>
              <ShieldCheck />
            </span>
            <div>
              <strong>AES-256-GCM</strong>
              <small>Cifra y autentica los datos</small>
            </div>
          </div>
          <Connector />
          <div className="operation result">
            <span>
              <FileKey />
            </span>
            <div>
              <strong>Bóveda cifrada</strong>
              <small>Archivo .vault</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const comparisons = [
  {
    icon: Database,
    label: "Almacenamiento",
    cloud: "En los servidores del proveedor",
    local: "En el navegador de tu dispositivo",
  },
  {
    icon: UserRound,
    label: "Cuenta",
    cloud: "Suele requerir registro",
    local: "Sin cuenta ni correo electrónico",
  },
  {
    icon: MonitorSmartphone,
    label: "Cambio de dispositivo",
    cloud: "Sincronización entre dispositivos",
    local: "Importas tu archivo .vault",
  },
  {
    icon: HardDrive,
    label: "Copias de seguridad",
    cloud: "Dependen del proveedor",
    local: "Tú eliges dónde guardar cada copia",
  },
  {
    icon: KeyRound,
    label: "Recuperación de acceso",
    cloud: "Varía según el proveedor",
    local: "Necesitas tu contraseña maestra",
  },
];
function Comparison() {
  return (
    <section
      className="wrap block comparison"
      id="comparativa"
      aria-labelledby="comparison-title"
    >
      <h2 id="comparison-title">¿Dónde se guardan tus claves?</h2>
      <p>
        Con Keyra, tú decides dónde guardar cada copia y cuándo trasladarla a
        otro dispositivo.
      </p>
      <div className="matrix">
        <table aria-labelledby="comparison-title">
          <thead>
            <tr>
              <th scope="col">Característica</th>
              <th scope="col">
                <span>
                  <Cloud />
                  Gestores en la nube
                </span>
              </th>
              <th scope="col">
                <span>
                  <Mark />
                  Keyra
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map(({ icon: Icon, label, cloud, local }) => (
              <tr key={label}>
                <th scope="row">
                  <span>
                    <Icon />
                    {label}
                  </span>
                </th>
                <td>{cloud}</td>
                <td>{local}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
function makePassword(length: number, symbols: boolean) {
  const groups = [
    "abcdefghijkmnopqrstuvwxyz",
    "ABCDEFGHJKLMNPQRSTUVWXYZ",
    "23456789",
  ];
  if (symbols) groups.push("#@!%&*+?-_=");
  const alphabet = groups.join(""),
    limit = 256 - (256 % alphabet.length);
  let result = "";
  do {
    result = "";
    while (result.length < length) {
      for (const byte of crypto.getRandomValues(new Uint8Array(64))) {
        if (byte < limit) result += alphabet[byte % alphabet.length];
        if (result.length === length) break;
      }
    }
  } while (
    !groups.every((group) => Array.from(result).some((c) => group.includes(c)))
  );
  return result;
}
function Generator() {
  const [length, size] = useState(20),
    [symbols, toggle] = useState(true),
    [value, set] = useState(() => makePassword(20, true)),
    [message, status] = useState("");
  function refresh(n = length, s = symbols) {
    set(makePassword(n, s));
    status("");
  }
  return (
    <div className="generator">
      <div className="row">
        <input
          aria-label="Contraseña generada"
          readOnly
          value={value}
          onFocus={(e) => e.target.select()}
        />
        <button aria-label="Generar otra contraseña" onClick={() => refresh()}>
          <RefreshCw />
        </button>
        <button
          aria-label="Copiar contraseña generada"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(value);
              status("Copiada");
            } catch {
              status("Selecciona la contraseña y cópiala manualmente");
            }
          }}
        >
          <Copy />
        </button>
      </div>
      <label>
        Longitud <strong>{length}</strong>
        <input
          type="range"
          min="12"
          max="48"
          value={length}
          onChange={(e) => {
            const n = Number(e.target.value);
            size(n);
            refresh(n);
          }}
        />
      </label>
      <label>
        <input
          type="checkbox"
          checked={symbols}
          onChange={(e) => {
            toggle(e.target.checked);
            refresh(length, e.target.checked);
          }}
        />
        Incluir símbolos
      </label>
      <small role="status">{message}</small>
    </div>
  );
}
export default function App() {
  const [menu, toggle] = useState(false),
    [online, change] = useState(
      () => typeof navigator === "undefined" || navigator.onLine,
    );
  useEffect(() => {
    const update = () => change(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return (
    <div id="inicio" className="kr">
      <style>{styles}</style>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap">
          <Brand />
          <nav className={menu ? "expanded" : ""}>
            {links.map(([label, id]) => (
              <a key={id} href={"#" + id} onClick={() => toggle(false)}>
                {label}
              </a>
            ))}
            <a className="mobile" href={openUrl}>
              Abrir bóveda
            </a>
          </nav>
          <a className="open" href={openUrl}>
            Abrir bóveda
          </a>
          <a className="btn ink" href={createUrl}>
            Crear bóveda
          </a>
          <button
            className="mobile"
            aria-expanded={menu}
            aria-label="Menú"
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="wrap hero">
          <h1>
            Tus claves, <br />
            <span>en tu dispositivo.</span>
          </h1>
          <div>
            <p>
              Keyra es un gestor de contraseñas que cifra tus datos en el
              navegador. Sin cuenta, sin correo y sin depender de la nube.
            </p>
            <div className="actions">
              <a className="btn" href={createUrl}>
                Crear bóveda <ArrowRight />
              </a>
              <a className="btn outline" href={openUrl}>
                <FolderOpen />
                Abrir bóveda
              </a>
            </div>
          </div>
        </section>
        <div className="wrap">
          <Vault />
        </div>
        <div className="wrap facts">
          <span>
            <Database />
            Sin servidor central
          </span>
          <span>
            <LockKeyhole />
            AES-256-GCM
          </span>
          <span>
            <HardDrive />
            Almacenamiento local
          </span>
          <span>
            <FileKey />
            Formato .vault
          </span>
        </div>
        <section className="band" id="como">
          <div className="wrap block">
            <h2>Cómo funciona Keyra</h2>
            <div className="steps">
              {[
                [
                  "Crea tu bóveda",
                  "Elige un nombre y una contraseña maestra. No necesitas facilitar tu correo.",
                ],
                [
                  "Añade tus cuentas",
                  "Guarda cada usuario y contraseña en tu bóveda cifrada en el navegador.",
                ],
                [
                  "Llévala contigo",
                  "Exporta una copia cifrada en formato .vault para abrirla en otro equipo.",
                ],
              ].map(([title, desc], i) => (
                <article key={title}>
                  <b>{i + 1}</b>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Flow />
        <section className="band" id="funciones">
          <div className="wrap split block">
            <div>
              <h2>Una clave distinta para cada cuenta</h2>
              <p>
                Prueba el generador de Keyra. Ajusta la longitud y elige si
                quieres incluir símbolos. La contraseña se genera en este
                navegador.
              </p>
            </div>
            <Generator />
          </div>
        </section>
        <Comparison />
        <section className="closing">
          <h2>Tus contraseñas, solo en tus manos.</h2>
          <a className="btn" href={createUrl}>
            Crear mi bóveda <ArrowRight />
          </a>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <span>TFG de DAW · Vista previa</span>
        <a href="https://github.com/N4xv/keyra">GitHub</a>
        <span>
          {online ? (
            "En línea"
          ) : (
            <>
              <WifiOff />
              Sin conexión
            </>
          )}
        </span>
      </footer>
    </div>
  );
}
const styles = `
body{margin:0;display:block}
#root{width:100%;margin:0;padding:0;max-width:none}
.kr{--sky:#62d3ff;--sky-hover:#39c5fc;--accent:#007cb0;--ink:#0b2940;--muted:#425f73;--mist:#effaff;--line:#cfe6f2;background:#fff;color:var(--ink);font:450 16px/1.5 "Inter Variable",Arial,sans-serif;letter-spacing:-.015em;text-align:left;color-scheme:light}
.kr *{box-sizing:border-box;min-width:0}
.kr :is(h1,h2,h3,p){margin:0;color:inherit}
.kr :is(a,button){font:inherit;color:inherit;text-decoration:none;cursor:pointer;letter-spacing:inherit}
.kr button{border:0;background:transparent;padding:0;display:inline-flex;align-items:center;justify-content:center}
.kr :focus-visible{outline:3px solid #148cce;outline-offset:3px}
.kr input{font:inherit;min-width:0;color:inherit;background:transparent;border:none;accent-color:var(--accent)}
.kr .lucide{width:1.2em;height:1.2em;flex:none;stroke-width:1.85}
.kr .wrap{width:min(88%,1290px);margin-inline:auto}
.kr header{position:sticky;top:0;background:#fff;z-index:10;border-bottom:1px solid #e4f0f6}
.kr header .wrap,.kr footer,.kr nav,.kr .brand,.kr .actions,.kr .eyebrow,.kr .row,.kr .facts,.kr .facts span,.kr footer span,.kr .btn{display:flex;align-items:center}
.kr header .wrap{height:70px;gap:26px;font-size:14px;font-weight:520}
.kr .brand{gap:8px;font-size:24px;font-weight:760;letter-spacing:-1.1px;line-height:1}
.kr nav{gap:clamp(18px,2vw,34px);margin:0 auto 0 2vw}
.kr :is(nav,.open,footer) a:hover,.kr .open:hover{color:var(--accent)}
.kr .btn{display:inline-flex;justify-content:center;gap:10px;color:var(--ink);background:var(--sky);border:1px solid transparent;min-height:50px;border-radius:8px;font-weight:620;font-size:15px;padding:0 24px;transition:background .16s}
.kr .btn:hover{background:var(--sky-hover)}
.kr .btn.ink{background:var(--sky);color:var(--ink);min-height:39px;font-size:14px;padding:0 18px}
.kr .btn.ink:hover{background:var(--sky-hover)}
.kr .btn.outline{color:var(--ink);background:transparent;border-color:#81a7bc}
.kr .btn.outline:hover{background:var(--mist);border-color:var(--accent)}
.kr .mobile{display:none}
.kr section{scroll-margin-top:70px}
.kr .hero{display:grid;grid-template-columns:1.26fr 1fr;gap:5%;align-items:center;padding:clamp(56px,6vw,94px) 0}
.kr h1{font-size:clamp(54px,5.75vw,86px);line-height:1.03;letter-spacing:-.068em;font-weight:600}
.kr h1 span{color:var(--accent)}
.kr p{color:var(--muted);line-height:1.62;font-size:17px;margin-top:18px;font-weight:420}
.kr .hero p{margin:0;max-width:440px;font-size:clamp(17px,1.35vw,20px)}
.kr .actions{gap:12px;margin-top:24px;flex-wrap:wrap}
.kr .stage{position:relative;isolation:isolate;border-radius:22px;overflow:hidden;padding:54px 5%;background:#75d4fc}
.kr .engraving{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.kr .window{max-width:970px;margin:auto;background:white;border-radius:15px;box-shadow:0 12px 35px #074f812e;display:grid;grid-template-columns:21% 42% 37%;min-height:388px;font-size:14px;overflow:hidden}
.kr .locked{grid-column:1/-1;display:grid;justify-items:center;align-content:center;gap:20px}
.kr .locked>svg{font-size:30px}
.kr .rail{background:#effaff;color:var(--ink);border-right:1px solid var(--line);display:flex;flex-direction:column;padding:27px 14px;gap:6px}
.kr .rail .brand{margin:0 10px 24px;font-size:22px}
.kr .rail .brand svg{width:28px}
.kr .rail button{gap:10px;justify-content:start;padding:12px;border-radius:8px;color:#2f556a}
.kr .rail button:last-child{margin-top:auto}
.kr .rail button:hover,.kr .rail button[aria-pressed=true]{background:#c1edff;color:#064868}
.kr .list{padding:24px 20px;border-right:1px solid var(--line)}
.kr .row{justify-content:space-between;gap:10px}
.kr .list strong{font-size:20px;letter-spacing:-.04em}
.kr .list .row small{color:#006e9d;font-weight:550}
.kr .list label{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:7px;background:#f1f7fb;color:var(--muted);margin:16px 0 12px}
.kr .list input{width:100%}
.kr .list input::placeholder{color:#516c7c;opacity:1}
.kr .account{display:flex;align-items:center;padding:1px 5px 1px 12px;border-radius:9px}
.kr .account:has(button:first-child[aria-pressed=true]){background:#d8f3ff}
.kr .account:hover{background:#edf9ff}
.kr .service{width:29px;height:29px;flex:none}
.kr .account button:first-child{flex:1;justify-content:flex-start;gap:14px;padding:10px 0;text-align:left;font-weight:600}
.kr .account small{display:block;color:#466071;font-size:12px;font-weight:420;overflow:hidden;text-overflow:ellipsis}
.kr .account button:last-child{padding:10px;color:#7998aa;flex:none}
.kr .account button:last-child[aria-pressed=true] svg{color:#007bb4;fill:#45c6fa}
.kr .record{padding:34px 9%;display:flex;align-items:flex-start;flex-direction:column;justify-content:center}
.kr .record .service{width:42px;height:42px;margin-bottom:8px}
.kr .record small{color:#4c687b;margin:18px 0 4px;font-size:12px}
.kr .record strong{font-weight:500}
.kr .field{background:#f1f7fb;padding:11px 9px;border-radius:8px;width:100%;gap:6px}
.kr .field button{padding:3px;flex:none;color:#006e9d}
.kr code{margin-right:auto;white-space:nowrap;font:14px monospace}
.kr .flow{background:white;color:var(--ink)}
.kr .security-layout{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:8%}
.kr .security-copy{max-width:510px}
.kr .security-copy h2{font-size:clamp(36px,3.8vw,56px);font-weight:620;letter-spacing:-.05em;line-height:1.07}
.kr .security-copy h2 span,.kr .reminder svg{color:var(--accent)}
.kr .security-copy>p{color:var(--muted);line-height:1.7;margin-top:22px}
.kr .reminder{display:flex;align-items:flex-start;gap:15px;margin-top:32px;padding-top:26px;border-top:1px solid var(--line)}
.kr .reminder svg{margin-top:2px;font-size:18px}
.kr .reminder p{color:var(--muted);font-size:15px;margin-top:5px}
.kr .process{width:100%;max-width:540px;justify-self:center}
.kr .inputs{display:grid;grid-template-columns:1fr 1fr}
.kr .inputs>div,.kr .operation{display:flex;align-items:center;gap:16px;border:1px solid #b2dff4;background:var(--mist);border-radius:14px}
.kr .inputs>div{justify-content:center;gap:10px;margin:0 4%;min-height:80px;text-align:center;padding:12px;font-size:15px;font-weight:550}
.kr .process .lucide{color:var(--accent);width:23px;height:23px}
.kr .operation{width:77%;min-height:88px;margin:auto;padding:16px 6%}
.kr .operation>span{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:12px;background:#d0efff}
.kr .operation strong{font-size:17px;font-weight:620}
.kr .operation small{display:block;color:var(--muted);font-size:14px;margin-top:1px}
.kr .result{border-color:#53c5f8;background:#b9ebff}
.kr .result>span{background:white}
.kr .process .result svg{color:#075985}
.kr .result small{color:#144b67}
.kr .conduit{display:block;width:100%;height:50px;stroke:#92cbe5;stroke-linejoin:round;stroke-width:2}
.kr .conduit path{vector-effect:non-scaling-stroke}
.kr .light{stroke:#008dff;filter:drop-shadow(0 0 2px #28cfff) drop-shadow(0 0 5px #00c8ff)}
.kr .conduit{--offset:0s}
.kr .conduit:nth-of-type(2){--offset:1.35s}
.kr .conduit:nth-of-type(3){--offset:2.7s}
@media (prefers-reduced-motion:no-preference){
 .kr .light path:not(.tip){stroke-dasharray:100 100;animation:krIlluminate 4.8s ease-in-out var(--offset) infinite both}
 .kr .light .tip{animation:krArrow 4.8s ease-in-out var(--offset) infinite both}
}
@keyframes krIlluminate{
 0%{stroke-dashoffset:100;opacity:.3}
 23%,34%{stroke-dashoffset:0;opacity:1}
 58%,100%{stroke-dashoffset:0;opacity:0}
}
@keyframes krArrow{0%,20%,58%,100%{opacity:0}24%,34%{opacity:1}}
@media(max-width:980px){
 .kr .security-layout{gap:4%}
 .kr .inputs>div{flex-direction:column;gap:6px;padding:10px 5px}
 .kr .operation{width:90%}
}
@media(max-width:760px){
 .kr .security-layout{grid-template-columns:1fr;gap:36px}
 .kr .security-copy{max-width:none}
 .kr .security-copy h2{font-size:clamp(32px,8vw,42px)}
 .kr .conduit{height:40px}
 .kr .inputs>div{font-size:14px}
 .kr .operation{width:94%;padding:12px 5%;gap:12px;min-height:78px}
 .kr .operation small{font-size:13px}
}
.kr .facts{justify-content:space-around;gap:25px;padding:48px 0 60px;font-size:16px;font-weight:580;color:#294c61}
.kr .facts span,.kr footer span{gap:12px}
.kr .facts svg{font-size:25px;color:var(--accent)}
.kr .band{background:var(--mist)}
.kr .block{padding-block:94px}
.kr h2{font-size:clamp(32px,3vw,44px);line-height:1.15;letter-spacing:-.043em;font-weight:660}
.kr .steps,.kr .split{display:grid;grid-template-columns:repeat(3,1fr);gap:6%}
.kr .steps{margin-top:48px}
.kr article b{display:grid;place-items:center;background:#b7eaff;width:40px;height:40px;border-radius:50%;margin-bottom:20px}
.kr h3{font-size:22px;letter-spacing:-.03em}
.kr .split{grid-template-columns:1fr 1fr;align-items:center;gap:10%}
.kr .generator{border-radius:16px;padding:32px}
.kr .generator{background:white;border:1px solid var(--line)}
.kr .generator .row{border:1px solid #99baca;border-radius:8px;padding:12px;gap:14px}
.kr .generator .row input{flex:1;font-family:monospace}
.kr .generator label{display:flex;align-items:center;gap:12px;margin-top:24px}
.kr .generator input[type=range]{flex:1}
.kr .generator small{display:block;min-height:20px;margin-top:8px}
.kr .comparison{text-align:center}
.kr .comparison>p{max-width:630px;margin:16px auto 42px}
.kr .matrix{max-width:1120px;margin:auto;border:1px solid var(--line);border-radius:18px;overflow:hidden;background:white;box-shadow:0 12px 35px #0654880c}
.kr .matrix table{border-collapse:separate;border-spacing:0;width:100%;text-align:left;table-layout:fixed;font-size:15px;line-height:1.5}
.kr .matrix :is(th,td){padding:23px clamp(16px,2.1vw,36px);vertical-align:middle}
.kr .matrix th{font-weight:600;width:29%}
.kr .matrix th span{display:flex;align-items:center;gap:12px}
.kr .matrix thead th{background:#f4f9fc;letter-spacing:-.025em;font-size:17px}
.kr .matrix thead th:first-child{color:var(--muted);font-size:15px;font-weight:500}
.kr .matrix thead th:not(:first-child){width:35.5%}
.kr .matrix thead th:last-child{background:#abe7ff;color:var(--ink);font-size:22px;letter-spacing:-.04em}
.kr .matrix thead th:last-child svg{width:29px;height:29px}
.kr .matrix tbody svg{color:var(--accent)}
.kr .matrix tbody :is(td,th){border-top:1px solid #dfedf4}
.kr .matrix td{color:var(--muted)}
.kr .matrix td:last-child{background:#e4f7ff;color:#074767;font-weight:550;border-color:#c6e8f7}
@media(max-width:760px){
 .kr .comparison>p{margin-bottom:28px;font-size:16px}
 .kr .matrix{border-radius:13px}
 .kr .matrix table{font-size:14px;display:block}
 .kr .matrix :is(thead,tbody){display:block}
 .kr .matrix tr{display:grid;grid-template-columns:1fr 1fr}
 .kr .matrix thead th:first-child{position:absolute;width:1px;height:1px;clip-path:inset(50%);padding:0;overflow:hidden}
 .kr .matrix :is(th,td),.kr .matrix thead th:not(:first-child){padding:14px;width:auto}
 .kr .matrix th span{gap:8px}
 .kr .matrix thead th{font-size:14px;display:flex;align-items:center}
 .kr .matrix thead th:last-child{font-size:18px}
 .kr .matrix tbody th{grid-column:1/-1;background:#f5faff;padding:12px 14px}
 .kr .matrix td{overflow-wrap:anywhere}
}
.kr .closing{background:#dff5ff;text-align:center;color:var(--ink);padding:85px 20px}
.kr .closing h2{margin-bottom:28px}
.kr footer{gap:32px;padding:42px 0;font-size:14px;flex-wrap:wrap}
.kr footer .brand{margin-right:auto}
@media(max-width:1100px){
.kr .mobile{display:flex}.kr nav{display:none}.kr nav.expanded{display:flex;position:absolute;top:100%;inset-inline:0;padding:24px 5%;background:#fff;margin:0;flex-direction:column;align-items:start;box-shadow:0 16px 18px #0001}
.kr .open{margin-left:auto}.kr .facts{display:grid;grid-template-columns:1fr 1fr}
.kr .wrap{width:92%}.kr .stage{padding:38px 3%}.kr .rail{padding-inline:6px}.kr .record{padding:20px 6%}
.kr .actions .btn{padding-inline:14px;font-size:14px}
}
@media(max-width:920px){
.kr .hero,.kr .steps,.kr .split{grid-template-columns:1fr;gap:32px}
.kr .wrap:not(header .wrap){max-width:710px;width:90%}
.kr h1{font-size:clamp(40px,10vw,70px)}
.kr .hero{padding-block:46px;gap:22px}.kr .block{padding-block:60px}
.kr .hero p{max-width:580px}.kr .facts{padding:38px 0}
.kr .window{grid-template-columns:51% 49%}
.kr .rail{grid-column:1/-1;flex-direction:row;padding:10px;justify-content:space-between}
.kr .rail .brand{display:none}.kr .rail button{padding:8px;gap:5px}
}
@media(max-width:650px){
.kr header .wrap{height:62px;gap:14px}.kr .open{display:none}.kr header .btn{margin-left:auto;padding:0 12px;font-size:13px}
.kr .brand{font-size:21px}.kr .brand svg{width:29px}
.kr .actions{gap:8px}.kr .actions .btn{flex:1;white-space:nowrap;padding:0 4px;font-size:13px;gap:5px}
.kr .stage{padding:20px 3%;border-radius:16px}
.kr .window{display:flex;flex-direction:column}.kr .locked{min-height:410px}
.kr .rail{padding:8px 4px;gap:0}.kr .rail button{font-size:12px;padding:8px 4px}
.kr .list{padding:14px 10px;border:none}.kr .list label{margin:10px 0 6px}
.kr .account button:first-child{padding:6px 0}.kr .account{padding-left:8px}
.kr .record{padding:16px;border-top:1px solid var(--line);display:grid;grid-template-columns:auto 1fr;gap:5px 12px}
.kr .record .service{grid-row:1/3;width:30px;height:30px;margin:0}
.kr .record h3{font-size:17px}.kr .record small:first-of-type{display:none}
.kr .record strong{font-size:12px}.kr .record small,.kr .field{grid-column:1/-1;margin:4px 0}
.kr .facts{font-size:13px;gap:22px 12px}.kr .facts span{gap:8px}.kr .facts svg{font-size:18px}
.kr .generator{padding:18px}
.kr footer{gap:20px}.kr footer .brand{width:100%}
}
@media(max-width:380px){.kr .rail button svg,.kr .actions svg{display:none}.kr .actions .btn{font-size:12px}.kr .record{padding:10px}}
`;
