# Promociones — página propia + banda en el home

Sitio público de marketing (`app/(marketing)`). Dos piezas: destino linkeable para WhatsApp y una banda compacta en el home. Sin fecha de vencimiento automática: se retira a mano (decisión del usuario).

## Specs

- S1. El folleto (`C:/Users/Daryhen/Desktop/enoeda/promocion.jpeg`) dice literalmente: `PAGANDO UN MES`, `RECIBES EL SEGUNDO`, `TOTALMENTE GRATIS`, `ENTRENA, APRENDE Y CRECE CON NOSOTROS`, `#TEAMENOEDA`, y lista las disciplinas: `KARATE SHOTOKAN / KIHON, KATA Y KUMITE`, `CINTURONES Y GRADOS`, `DEFENSA PERSONAL`, `CONDICIÓN FÍSICA`, `CONCENTRACIÓN Y DISCIPLINA`, `MEDITACIÓN Y ZEN`.
- S2. Nueva ruta `/promociones` (página `app/(marketing)/promociones/page.tsx`) con `metadata` exportada, envolviendo un componente `MarketingPromociones`, igual que `karate`/`kickboxing`/`legado`.
- S3. La página reescribe la oferta en HTML con la identidad del sitio (navy `#02142a`, rojo `#e63946`, Bebas Neue / Archivo Narrow), no embebe el JPEG como contenido. Titular con las líneas de S1, lista de disciplinas de S1, CTA a WhatsApp con mensaje propio de la promoción, y cierre con link a `/#sedes` (patrón de cierre de `karate`/`legado`, verificado en `karate.test.tsx:161-170`).
- S4. El JPEG se sirve como pieza descargable para compartir por WhatsApp: copiar a `public/media/promociones/segundo-mes-gratis.jpg` y ofrecer link de descarga. No se publica ningún precio: el usuario no lo dio y los precios son dato de base por sucursal (`PRODUCT.md`).
- S5. Banda en el home entre `MarketingPaths` y `MarketingDojoStories` (después de las dos disciplinas, antes de los videos) en `app/(marketing)/page.tsx:19-24`: anuncio corto de la oferta + link interno a `/promociones`. Sin CTA externo.
- S6. Nueva entrada en `components/marketing/shell/navigation.ts`: `{ href: "/promociones", label: "Promociones" }`. Actualizar `components/marketing/shell/navigation.test.ts:6-27` (asserts exactos de hrefs y labels).
- S7. `/promociones` debe ser ruta pública: agregar a `PUBLIC_PATHS` en `lib/auth/authorize.ts:62-78` (si no, el middleware redirige a `/login`). No tocar otras entradas ni el comportamiento del resto del guard.
- S8. La promoción se retira a mano cuando el usuario lo indique. No implementar `startsAt`/`endsAt` ni ocultamiento por fecha (descartado por el usuario: "Sin fecha, la saco a mano después").
- S9. Sin precios, sin testimonios, sin métricas inventadas (`PRODUCT.md`: "No product analytics, usage metrics, or user testimonials exist; do not fabricate them").
- S10. Piso de calidad Impeccable (`reference/craft-floor.md` + `reference/mode-persuade.md`, cargados en sesión): **sin kicker/eyebrow sobre el título** (ban explícito, no heredar `heroTriangleLabel` de `karate.tsx`); oferta y acción primaria dentro del primer viewport; sin tarjetas iguales icono+título+texto como estructura; sin texto con gradiente; respetar `prefers-reduced-motion`; contraste AA; foco visible. La identidad de marketing heredada (bordes 2px, `hardShadow`) sí es canon del sitio, no neobrutalismo importado.
- S11. Registro de la dirección en un surface brief de Impeccable para `app/(marketing)/promociones/page.tsx` vía `impeccable surface-brief write` (extension dentro del mundo de marketing ya establecido; `DESIGN.md` de la app no se toca). Cierre con `impeccable detect --json` sobre los archivos cambiados y capturas desktop/mobile en `.impeccable/review/`.

## Tasks

- T1. Asset descargable + WhatsApp de promoción (S4). Ruta: inline. Estado: hecho. Commit: e1f75a2.
- T2. Dirección + surface brief (S10,S11). Ruta: inline. Estado: en curso.
- T3. Página `/promociones` + componente + CSS module + test (S1,S2,S3,S4,S10). Ruta: worker `gentle-ai-worker` + correcciones inline del padre. Estado: hecho (13 tests).
- T4. Banda en el home + test (S5). Ruta: inline. Estado: hecho (4 tests).
- T5. Nav + allowlist pública + tests de ambos (S6,S7). Ruta: inline. Estado: hecho.
- T6. Verificación: `pnpm lint`, `pnpm test`, `pnpm build`, `impeccable detect --json`. Ruta: inline. Estado: hecho, con revisión visual pendiente (ver L14).

## Log

- L1. Solicitud original: "quiero hacer un apartado de promociones C:\Users\Daryhen\Desktop\enoeda\promocion.jpeg leela y necesito crear un apartado de la promocion quiero primero sugerencias y luego tomamos una decision a ver si creamos una nueva pagina o debe estar en el home."
- L2. Decisión del usuario (questionnaire): "Página /promociones + banda en el home (recomendada)".
- L3. Decisión del usuario (questionnaire): "Sin fecha, la saco a mano después".
- L4. Decisión del agente, explicada antes de escribir: el JPEG (1024×1024, texto grande para impresión/stories) no se usa como contenido de la página; se reconstruye en HTML y queda como descarga para WhatsApp.
- L5. Hallazgo técnico: `middleware.ts:39-41` delega en `isPublicPath`; `PUBLIC_PATHS` (`lib/auth/authorize.ts:62-78`) lista `/`, `/el-camino`, `/karate`, `/kickboxing`, `/legado`… sin `/promociones` la ruta nueva redirigiría a `/login`.
- L6. Usuario: "deberiamos usar impecable". Se cargó `.agents/skills/impeccable/SKILL.md`, se corrió `impeccable context --target "app/(marketing)/promociones/page.tsx"`, se leyó `DESIGN.md` completo (su sección "Scope note" excluye explícitamente el sitio de marketing: identidad separada, navy/rojo, Bebas Neue/Archivo Narrow), `reference/new-work.md`, `reference/craft-floor.md` y `reference/mode-persuade.md`.
- L7. Dirección (extensión dentro del mundo de marketing ya establecido, modo Persuade; no hay concept-seed porque no es un mundo nuevo): el primer viewport es la mecánica de la oferta — `PAGÁS UN MES.` / `EL SEGUNDO` / `VA GRATIS.` en Bebas Neue con `VA GRATIS.` en rojo, acción de WhatsApp y descarga del folleto en el mismo viewport; abajo disciplinas del folleto y cierre a `/#sedes`. Se descarta el kicker heredado de `karate.tsx` por el ban explícito de craft-floor.
- L8. T1 ejecutado: copiado `public/media/promociones/segundo-mes-gratis.jpg` (311034 bytes); agregados `MARKETING_WHATSAPP_PROMOCIONES_URL` y `MARKETING_PROMOCION_FLYER_PATH` en `components/marketing/shared/contact.ts`.
- L9. Worker `gentle-ai-worker` entregó T3 (RED por imports inexistentes → GREEN 12 tests) con tres desviaciones declaradas: sin etiquetas de sección en acento (contraste insuficiente como texto pequeño), numerales del índice en `--marketing-menu-border`, hero sin foto ni glow.
- L10. Correcciones del padre sobre T3, test-first (3 tests en RED → 13 en GREEN): eliminados los numerales `01..06` del índice (craft-floor prohíbe números de sección cuando la secuencia no aporta información); reemplazado el titular de cierre `LAS TRES SEDES / ENTRAN.` porque afirmaba una cobertura que el folleto nunca declaró. Nuevo cierre: `ELEGÍ TU SEDE / Y CONSULTA.` + "Consulta por la promoción en la que te quede más cerca…". Test nuevo: "claims no branch coverage the flyer never stated".
- L11. T4 y T5: banda `MarketingPromo` en home (fondo `--marketing-accent`, solo display grande por contraste, un único link interno a `/promociones`); entrada `Promociones` en nav tras `Kickboxing`; `/promociones` agregada a `PUBLIC_PATHS` con test previo en RED (`isPublicPath`).
- L12. Evidencia T6: `pnpm vitest run lib/auth middleware.test.ts components/marketing` → 28 archivos, 222 tests en verde. `pnpm test` completo → 179 archivos pasados, 1 skipped; 1761 tests pasados, 1 skipped. `pnpm build` → exit 0, `/promociones` prerenderizada estática (○). ESLint sobre los 10 archivos tocados → 0 problemas.
- L13. Lint global: 48 errores y 234 warnings preexistentes, todos en scripts vendorizados de skills (`.agents/skills/impeccable/scripts/live-browser.js`, `.claude/skills/...`). No son de este cambio y no se tocaron.
- L14. `impeccable detect --json` sobre los 3 archivos de UI nuevos: solo 2 advisories `design-system-font-size` (1.75/2.5rem y 0.875rem) por comparación contra la rampa de `DESIGN.md`, que explícitamente excluye al sitio de marketing; ambos valores ya existen en `karate.module.css` y `marketing.module.css`. Sin hallazgos mecánicos. **Revisión visual pendiente**: no hay Playwright instalado (no se agregaron dependencias) y el modelo de esta sesión no inspecciona imágenes, así que no hay capturas desktop/mobile ni finish-reviewer. El usuario debe revisar el render.
- L15. Verificación independiente `gentle-ai-verify` sobre el commit e1f75a2 (se tocó el guard de auth, ítem de riesgo 2/3): APROBADO S3, S4, S6, S7, S9; sin regresión de seguridad. `PUBLIC_PATHS` difiere en exactamente 1 línea, sin colisiones de prefijo; el focus trap móvil del header deriva de `MARKETING_NAVIGATION.length`, nada hardcodeado a 7. Único advisory: cualquier futura ruta `/promociones/*` sería pública por prefijo (hoy no existen descendientes).
- L16. Commit de unidad: e1f75a2 en rama `feat/promociones` (creada desde `main`), con código, tests, specs y brief juntos. Sin push ni PR: decisión del usuario.
