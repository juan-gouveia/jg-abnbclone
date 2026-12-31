# Staybnb

[![CI](https://github.com/juan-gouveia/jg-abnbclone/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/juan-gouveia/jg-abnbclone/actions/workflows/ci.yml)

Web para buscar alojamientos en Miami, inspirada en Airbnb. Permite filtrar estancias, ordenarlas por precio, situarlas en un mapa y calcular el coste de una reserva.

<!-- DEMO (opcional): si publicas la web, sustituye este comentario por **[Ver la demo](https://...)** -->

![Recorrido por Staybnb: buscar un apartamento, abrir su ficha y volver al catálogo sin perder la búsqueda](docs/demo.gif)

> Es un proyecto de práctica de frontend, sin relación con Airbnb. Los alojamientos y anfitriones son ficticios, y no se procesan reservas.

## Qué se puede hacer

- **Buscar** alojamientos por título, con resultados que cambian mientras escribes en la página de inicio.
- **Filtrar** por categoría: playa, apartamento, habitación o montaña.
- **Ordenar** el catálogo por precio y ver los resultados en un mapa de Google.
- **Compartir una búsqueda**: los filtros y el orden se guardan en la dirección de la página, por ejemplo `/catalog?query=loft&category=Apartment`.
- **Consultar el detalle** de cada alojamiento: galería de fotos, valoración, anfitrión y servicios.
- **Calcular el total** según las noches elegidas en el calendario, con un selector de 1 a 4 huéspedes que no modifica el precio.
- **Simular una reserva** y ver un resumen con las fechas, los huéspedes y el total.
- **Volver a los resultados** sin perder la búsqueda, la categoría ni el orden.

![Catálogo de Staybnb ordenado por precio, con el aviso «Map unavailable» en el lugar del mapa](docs/catalogo.png)

> En las imágenes aparece «Map unavailable» porque se hicieron sin una clave de Google Maps. Para ver el mapa, [añade la tuya](#mapa-opcional).

![Detalle de un alojamiento en Staybnb, con cuatro noches elegidas en el calendario y su total](docs/detalle.png)

<img src="docs/detalle-movil.png" alt="Detalle de un alojamiento de Staybnb en el móvil" width="280">

## Tecnologías

Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS 4. El calendario usa React DayPicker; los iconos, Lucide; y el mapa, la API de Google Maps.

## Cómo ejecutarlo

Necesitas Node.js 20.9 o posterior.

```bash
git clone https://github.com/juan-gouveia/jg-abnbclone.git
cd jg-abnbclone
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Mapa (opcional)

Para activarlo, crea un archivo `.env.local` en la raíz con una clave que tenga acceso a la Maps JavaScript API:

```env
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu_clave
```

La clave es visible en el navegador, así que conviene limitarla a tu dominio y a esa API en Google Cloud. Sin ella, el resto de la web funciona y el catálogo muestra un aviso en lugar del mapa.

### Pruebas

```bash
npm test
```

Usan Vitest y Testing Library, y necesitan Node.js 22.22.2 o posterior. GitHub Actions las ejecuta, junto con el lint y el build, en cada pull request.

## Cómo está organizado

| Carpeta | Contenido |
|---|---|
| `app/` | Las páginas: inicio, `/catalog` y `/rooms/[id]` |
| `components/` | Buscador, filtros, tarjetas, mapa, galería y reserva |
| `data/` | Los 10 alojamientos y 3 anfitriones de ejemplo |
| `lib/` | Filtros, URL de búsqueda y cálculo de noches |
| `types/` | Tipos de TypeScript compartidos |

## Decisiones técnicas

- **La búsqueda y el orden viven en la URL.** Así se conservan al recargar la página y al volver de un alojamiento, y se pueden enviar en un enlace.
- **Cada ficha sabe de dónde vienes.** La tarjeta añade el origen a la dirección del detalle, y la página lo valida: el botón de volver solo puede llevar al inicio o al catálogo, nunca a una web externa.
- **El mapa es opcional.** El proyecto se puede probar sin crear una cuenta en Google Cloud.

## Retos y aprendizajes

- **El botón de volver perdía la búsqueda.** Decidía el destino con `document.referrer`, que no cambia al navegar dentro de la aplicación, así que podía llevar al catálogo sin filtros. Ahora el origen viaja en la URL. *Aprendizaje: en una SPA, el navegador no registra cada cambio de página como una visita nueva.*
- **Una dirección mal formada rompía la ficha.** La página comprobaba que el destino de regreso fuera interno, pero un valor como `?from=http://` provocaba un error antes de llegar a esa comprobación. Ahora se descarta y se vuelve al catálogo. *Aprendizaje: antes de validar un dato externo, hay que asegurarse de que se puede leer.*

## Cómo se hizo

Desarrollé el proyecto con un agente de programación. Antes de crear cada página, escribí en [`context.md`](context.md) sus requisitos y las reglas del código. El historial de commits refleja ese orden: primero las instrucciones y después el desarrollo.

## Limitaciones

- La reserva es simulada: muestra una confirmación, pero no se procesa nada.
- El menú de usuario todavía no realiza ninguna acción.
- Los datos son locales y la carga del inicio y del detalle está simulada: no hay backend.
- Las pruebas automáticas cubren los filtros, las URL, las noches y la reserva, no la interfaz completa.

## Autor

Juan Gouveia · [GitHub](https://github.com/juan-gouveia)
