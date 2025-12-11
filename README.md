# AutoStore - Tienda de Autos Responsiva

Proyecto web responsivo desarrollado con React que permite buscar y filtrar vehículos.

## Características

- **Framework Frontend**: React 18 con componentes reutilizables
- **Diseño Responsivo**: Media queries para adaptabilidad en diferentes dispositivos
- **Multimedia**: Video hero en la sección principal
- **Estructura Organizada**: Carpetas separadas para componentes, estilos y datos
- **Funcionalidades**:
  - Búsqueda por marca o modelo
  - Filtrado por rango de precios
  - Ordenamiento por diferentes criterios
  - Visualización de tarjetas de autos con información detallada

## Estructura del Proyecto

```
front/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── VideoHero.jsx
│   │   ├── SearchFilters.jsx
│   │   ├── CarCard.jsx
│   │   ├── CarGrid.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── carsData.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Construir para producción:
```bash
npm run build
```

## Componentes

- **Header**: Encabezado de la aplicación
- **VideoHero**: Sección hero con video de fondo
- **SearchFilters**: Componente de búsqueda y filtros
- **CarCard**: Tarjeta individual de cada auto
- **CarGrid**: Grid responsivo de autos
- **Footer**: Pie de página

## Media Queries

El proyecto incluye media queries para:
- Tablets (max-width: 1024px)
- Tablets pequeñas (max-width: 768px)
- Móviles grandes (max-width: 480px)
- Móviles pequeños (max-width: 360px)
- Orientación landscape
- Pantallas muy grandes (min-width: 1400px)

## Tecnologías Utilizadas

- React 18.2.0
- Vite 5.0.8
- CSS3 con Flexbox y Grid
- HTML5 Video

## Autor

Proyecto desarrollado para el curso de desarrollo web.

