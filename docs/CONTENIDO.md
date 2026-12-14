# Cómo cambiar el contenido

El texto del sitio público vive en **datos**, no en los componentes. Cambiar una cifra o un párrafo es editar un JSON; la página se actualiza sola.

| Qué cambiar | Dónde |
|---|---|
| Nombre, rol, WhatsApp, correo, LinkedIn y foto | `app/data/contenido.json` → `perfil` |
| Las 4 cifras de la portada | `contenido.json` → `cifras_portada` |
| Casos (texto, cifras, imágenes y pies de foto) | `contenido.json` → `casos[]` |
| Imagen, dato clave y etiqueta del visor de la portada | `contenido.json` → `casos[].visor` |
| Servicios y sub-servicios | `contenido.json` → `servicios[]` |
| Otros proyectos | `contenido.json` → `otros_proyectos[]` |
| Pasos, incidentes y fases del método | `contenido.json` → `metodo` |
| Parámetros de la simulación | `contenido.json` → `simulacion` |
| Bloques propios de cada página que no estaban en el JSON original | `app/data/*-extra.json` |

## Añadir un caso nuevo

1. Copia uno de los objetos de `casos[]` y cambia el `slug`: la página nace sola en `/casos/<slug>`.
2. Pon sus imágenes en `public/img/` y nómbralas en `imagenes[]` y `visor.imagen`.
3. Ajusta `n` (numeración) y `group` (`gobierno` o `startup`).

## Imágenes

- Las imágenes públicas van en `public/img/` y se enlazan como `/img/archivo.jpg`.
- **No subas capturas con datos reales de clientes** sin autorización. Las 10 capturas retenidas (`sirumatek-01` a `09` y `datax-03`) siguen solo en el zip del diseño. Cuando haya permiso, o versiones con las cifras difuminadas, cópialas a `public/img/` y añádelas al caso.

## Pendientes de contenido

Estos textos llevan la marca `[confirmar]` o `[N]` y siguen así en el sitio. Hay que resolverlos antes de publicar (lista completa en `contenido.json → pendientes`):

- Fechas reales de cada caso (SENIAT, SIRUMATEK y DataX).
- SIRONT v1: confirmar 15 módulos y 43 M de planillas.
- Cifras de impacto que hoy aparecen como `[N]`.
- 1 o 2 testimonios.
- Decidir si el sitio se firma como «Cristian Brito · Datax».
- Una foto rectangular de buena resolución: la actual es un recorte circular de 284 px.

Para encontrarlos todos:

```bash
grep -rn "\[confirmar\|\[N\]" app/data
```

## Tema claro y oscuro

Los colores son variables CSS al inicio de `app/assets/css/diseno.css`: `.page` para el tema oscuro y `.page.light` para el claro. La elección del visitante se guarda en la cookie `cb-theme`.
