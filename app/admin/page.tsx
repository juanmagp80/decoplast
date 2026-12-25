"use client";

import { useState, useEffect, useCallback } from "react";

export const dynamic = "force-static";

const ADMIN_PASSWORD = "admin123";

export type FieldType = "text" | "textarea" | "select" | "boolean" | "image" | "gallery";

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  description?: string;
  options?: { label: string; value: string }[];
  required?: boolean;
};

export type Schema = {
  name: string;
  label: string;
  icon: string;
  fields: Field[];
  initial: any;
};

const settingsSchema: Schema = {
  name: "settings",
  label: "Configuración",
  icon: "⚙",
  fields: [
    { name: "phone", label: "Teléfono", type: "text" },
    { name: "email", label: "Email", type: "text" },
    { name: "zone", label: "Zona de trabajo", type: "text" },
    { name: "hours", label: "Horario", type: "text" },
    { name: "formName", label: "Nombre del cliente", type: "text" },
    { name: "formPhone", label: "Teléfono del cliente", type: "text" },
    { name: "formEmail", label: "Email del cliente", type: "text" },
    { name: "formRequired", label: "Campo requerido", type: "text" },
    { name: "whatsappCta", label: "CTA de WhatsApp", type: "text" },
    { name: "directo", label: "Directo", type: "text" },
    { name: "zonaTrabajo", label: "Zona de trabajo", type: "text" },
    { name: "horario", label: "Horario", type: "text" },
    { name: "photoCta", label: "CTA de fotos", type: "text" },
    { name: "callCta", label: "Llamar ahora", type: "text" },
    { name: "callNote", label: "De 8:00 a 18:00, de lunes a viernes.", type: "textarea" },
  ],
  initial: {
    phone: "+34 600 000 000",
    email: "hola@decoplast.es",
    zone: "Málaga y provincia",
    hours: "Lun–Vie · 08:00–18:00",
    formName: "Nombre",
    formPhone: "Teléfono",
    formEmail: "Email",
    formRequired: "Completa nombre y un teléfono o email.",
    whatsappCta: "Hablemos por WhatsApp",
    directo: "Directo",
    zonaTrabajo: "Málaga y provincia",
    horario: "Horario",
    photoCta: "¿Tienes fotos? Envíalas por WhatsApp",
    callCta: "Llamar ahora",
    callNote: "De 8:00 a 18:00, de lunes a viernes.",
  },
};

const heroSchema: Schema = {
  name: "hero",
  label: "Hero",
  icon: "◈",
  fields: [
    { name: "eyebrow", label: "Eyebrow", type: "text" },
    { name: "title1", label: "Título 1", type: "textarea" },
    { name: "title2", label: "Título 2", type: "textarea" },
    { name: "sub", label: "Subtítulo", type: "textarea" },
    { name: "primary", label: "CTA principal", type: "text" },
    { name: "secondary", label: "CTA secundario", type: "text" },
    { name: "badge", label: "Badge", type: "text" },
    { name: "hint", label: "Pista", type: "text" },
  ],
  initial: {
    eyebrow: "Techos · Tabiques · Aislamiento — Málaga",
    title1: "Techos, tabiques y aislamiento.",
    title2: "Hechos bien y a tiempo.",
    sub:
      "Reformas y obra comercial en Málaga. Medimos, cerramos el precio y entregamos la obra limpia, sin plazos eternos.",
    primary: "Cuéntanos tu obra",
    secondary: "Ver obras",
    badge: "Respuesta en 24 h",
    hint: "Arrastra la línea para ver el resultado de una obra real.",
  },
};

const servicesSchema: Schema = {
  name: "services",
  label: "Servicios",
  icon: "▤",
  fields: [
    { name: "services", label: "Servicios ofrecidos", type: "textarea", description: "Un servicio por línea" },
  ],
  initial: {
    services:
      "01: Techos continuos\n02: Techos desmontables\n03: Tabiquería\n04: Trasdosados\n05: Autoportante\n06: Enlucido de paredes\n07: Insonorización y aislamientos",
  },
};

const faqSchema: Schema = {
  name: "faq",
  label: "Preguntas frecuentes",
  icon: "?",
  fields: [
    { name: "items", label: "Preguntas y respuestas", type: "textarea", description: "q1: pregunta / a1: respuesta" },
  ],
  initial: {
    items:
      "q1: ¿Cuánto tarda la obra?\na1: Un techo o un tabique de vivienda suele resolverse en 2–4 días de trabajo.\nq2: ¿Puedo seguir viviendo en casa?\na2: En la mayoría de trabajos, sí.",
  },
};

const worksSchema: Schema = {
  name: "works",
  label: "Obras y fotos",
  icon: "▣",
  fields: [
    { name: "gallery", label: "Galería de fotos", type: "gallery", description: "Sube, mira y elimina las fotos de tus obras" },
    { name: "titles", label: "Títulos de proyectos", type: "textarea" },
  ],
  initial: {
    gallery: [] as string[],
    titles: "",
  },
};

const schemas: Record<string, Schema> = {
  settings: settingsSchema,
  hero: heroSchema,
  services: servicesSchema,
  faq: faqSchema,
  works: worksSchema,
};

type FormData = Record<string, any>;

function useData(tab: string) {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/${tab}`)
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [tab]);

  return { data, loading };
}

const saveData = async (tab: string, formData: FormData): Promise<boolean> => {
  const resp = await fetch(`/api/${tab}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      password: ADMIN_PASSWORD,
      data: formData,
    }),
  });
  const result = await resp.json();
  return result.success === true;
};

function SchemaForm({
  schema,
  data,
  loading,
}: {
  schema: Schema;
  data: any;
  loading: boolean;
}) {
  const [fields, setFields] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    schema.fields.forEach((f) => {
      initial[f.name] = data?.[f.name] ?? schema.initial[f.name];
    });
    return initial;
  });

  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");

  const handleChange = useCallback((name: string, value: any) => {
    setFields((prev) => ({ ...prev, [name]: value }));
    setSaveStatus("idle");
  }, []);

  const handleSave = async () => {
    setSaveStatus("saving");
    const ok = await saveData(schema.name, fields);
    setSaveStatus(ok ? "saved" : "error");
  };

  const fileToDataUrl = (file: File, cb: (url: string) => void) => {
    const reader = new FileReader();
    reader.onload = (e: any) => cb(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  if (loading) {
    return <p className="admin-muted">Cargando {schema.label.toLowerCase()}…</p>;
  }

  return (
    <div className="admin-form">
      {schema.fields.map((field) => {
        const value = fields[field.name];

        if (field.type === "gallery") {
          const images: string[] = Array.isArray(value) ? value : [];
          return (
            <div className="admin-field admin-gallery" key={field.name}>
              <div className="admin-gallery__head">
                <div>
                  <div className="admin-label">{field.label}</div>
                  {field.description && (
                    <p className="admin-hint">{field.description}</p>
                  )}
                </div>
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  onClick={() => {
                    const input = document.createElement("input");
                    input.type = "file";
                    input.accept = "image/*";
                    input.multiple = true;
                    input.onchange = (e: any) => {
                      const files = e.target?.files;
                      if (!files) return;
                      Array.from(files).forEach((file: any) => {
                        fileToDataUrl(file, (url) => {
                          setFields((prev) => {
                            const gallery = prev[field.name] || [];
                            return { ...prev, [field.name]: [...gallery, url] };
                          });
                        });
                      });
                    };
                    input.click();
                  }}
                >
                  + Añadir fotos
                </button>
              </div>

              {images.length > 0 ? (
                <div className="admin-gallery__grid">
                  {images.map((img, i) => (
                    <div className="admin-gallery__item" key={i}>
                      <img src={img} alt={`Foto ${i + 1}`} />
                      <button
                        type="button"
                        className="admin-gallery__remove"
                        title="Eliminar foto"
                        onClick={() =>
                          setFields((prev) => ({
                            ...prev,
                            [field.name]: prev[field.name].filter(
                              (_: string, idx: number) => idx !== i
                            ),
                          }))
                        }
                      >
                        ✕
                      </button>
                      <span className="admin-gallery__num">{i + 1}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="admin-gallery__empty">
                  <span className="admin-gallery__empty-icon">▣</span>
                  <p>Aún no hay fotos.</p>
                  <p className="admin-hint">Pulsa «Añadir fotos» para subir las primeras imágenes.</p>
                </div>
              )}
            </div>
          );
        }

        if (field.type === "textarea") {
          return (
            <div className="field admin-field" key={field.name}>
              <label htmlFor={`f-${field.name}`}>{field.label}</label>
              <textarea
                id={`f-${field.name}`}
                className="textarea"
                value={value ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
              {field.description && (
                <p className="admin-hint">{field.description}</p>
              )}
            </div>
          );
        }

        if (field.type === "text") {
          return (
            <div className="field admin-field" key={field.name}>
              <label htmlFor={`f-${field.name}`}>{field.label}</label>
              <input
                id={`f-${field.name}`}
                className="input"
                type="text"
                value={value ?? ""}
                onChange={(e) => handleChange(field.name, e.target.value)}
              />
              {field.description && (
                <p className="admin-hint">{field.description}</p>
              )}
            </div>
          );
        }

        if (field.type === "boolean") {
          return (
            <div className="admin-field admin-check" key={field.name}>
              <label htmlFor={`f-${field.name}`}>
                <input
                  id={`f-${field.name}`}
                  type="checkbox"
                  checked={value === true}
                  onChange={(e) => handleChange(field.name, e.target.checked)}
                />
                {field.label}
              </label>
            </div>
          );
        }

        return null;
      })}

      <div className="admin-form__actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={handleSave}
          disabled={saveStatus === "saving"}
        >
          {saveStatus === "saving" ? "Guardando…" : `Guardar cambios en ${schema.label}`}
        </button>
        {saveStatus === "saved" && (
          <span className="admin-save-ok">✓ Cambios guardados correctamente</span>
        )}
        {saveStatus === "error" && (
          <span className="admin-save-error">✕ No se pudo guardar. Inténtalo de nuevo.</span>
        )}
      </div>
    </div>
  );
}

export default function AdminPanel() {
  const [tab, setTab] = useState<string>("settings");
  const [passwordInput, setPasswordInput] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState("");

  const doLogin = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Contraseña incorrecta. Inténtalo de nuevo.");
    }
  };

  const { data: settingsData, loading: settingsLoading } = useData("settings");
  const { data: heroData, loading: heroLoading } = useData("hero");
  const { data: servicesData, loading: servicesLoading } = useData("services");
  const { data: faqData, loading: faqLoading } = useData("faq");
  const { data: worksData, loading: worksLoading } = useData("works");

  const currentJSONs: Record<string, any> = {
    settings: settingsData || settingsSchema.initial,
    hero: heroData || heroSchema.initial,
    services: servicesData || servicesSchema.initial,
    faq: faqData || faqSchema.initial,
    works: worksData || worksSchema.initial,
  };

  const loadingMap: Record<string, boolean> = {
    settings: settingsLoading,
    hero: heroLoading,
    services: servicesLoading,
    faq: faqLoading,
    works: worksLoading,
  };

  if (!authenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login__card">
          <div className="admin-login__mark">D</div>
          <h1 className="admin-login__title">Panel de administración</h1>
          <p className="admin-login__sub">Decoplast · Málaga</p>
          <div className="field">
            <label htmlFor="admin-pass">Contraseña</label>
            <input
              id="admin-pass"
              className="input"
              type="password"
              placeholder="Introduce la contraseña"
              value={passwordInput}
              onChange={(e) => {
                setPasswordInput(e.target.value);
                setLoginError("");
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") doLogin();
              }}
            />
          </div>
          {loginError && (
            <p className="admin-login__error">{loginError}</p>
          )}
          <button
            type="button"
            className="btn btn--primary admin-login__btn"
            onClick={doLogin}
          >
            Entrar al panel
          </button>
          <p className="admin-hint admin-login__hint">Acceso reservado al equipo de Decoplast.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand__mark">D</span>
          <div>
            <strong>Decoplast</strong>
            <small>Panel de contenido</small>
          </div>
        </div>
        <nav className="admin-nav">
          {Object.values(schemas).map((s) => (
            <button
              key={s.name}
              type="button"
              className={`admin-nav__item ${tab === s.name ? "is-active" : ""}`}
              onClick={() => setTab(s.name)}
            >
              <span className="admin-nav__icon">{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </nav>
        <div className="admin-sidebar__foot">
          <button
            type="button"
            className="admin-nav__item"
            onClick={() => {
              setAuthenticated(false);
              setPasswordInput("");
            }}
          >
            <span className="admin-nav__icon">↪</span>
            <span>Cerrar sesión</span>
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="admin-eyebrow">EDITANDO CONTENIDO</span>
            <h1 className="admin-title">{schemas[tab].label}</h1>
          </div>
          <span className="admin-badge">Guardado local</span>
        </header>
        <div className="admin-content">
          <SchemaForm
            schema={schemas[tab]}
            data={currentJSONs[tab]}
            loading={loadingMap[tab]}
          />
        </div>
      </main>
    </div>
  );
}