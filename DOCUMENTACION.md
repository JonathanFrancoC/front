# Documentación Técnica - AutoStore

## Descripción del Proyecto

AutoStore es una aplicación web responsiva desarrollada con React que permite a los usuarios buscar, filtrar y visualizar información sobre vehículos. El proyecto demuestra el uso de componentes React, diseño responsivo con media queries, y la integración de multimedia.

## Arquitectura del Proyecto

### Estructura de Carpetas

```
front/
├── public/              # Archivos estáticos públicos
│   └── index.html      # HTML principal
├── src/                 # Código fuente
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── VideoHero.jsx
│   │   ├── SearchFilters.jsx
│   │   ├── CarCard.jsx
│   │   ├── CarGrid.jsx
│   │   └── Footer.jsx
│   ├── data/            # Datos de la aplicación
│   │   └── carsData.js
│   ├── styles/          # Estilos CSS
│   │   └── index.css
│   ├── App.jsx          # Componente principal
│   └── main.jsx         # Punto de entrada
├── package.json         # Dependencias del proyecto
├── vite.config.js      # Configuración de Vite
└── README.md           # Documentación básica
```

## Componentes React

### 1. App.jsx
Componente principal que gestiona el estado global de la aplicación. Utiliza React Hooks (`useState`, `useMemo`) para manejar los filtros y la lógica de búsqueda.

**Funcionalidades:**
- Gestiona el estado de los filtros (búsqueda, precio, ordenamiento)
- Aplica filtros y ordenamiento usando `useMemo` para optimización
- Pasa props a los componentes hijos

### 2. Header.jsx
Componente de encabezado que muestra el logo y tagline de la aplicación.

### 3. VideoHero.jsx
Componente que muestra un video de fondo en la sección hero. Incluye:
- Video HTML5 con autoplay, loop y muted
- Overlay con texto superpuesto
- Diseño responsivo que se adapta a diferentes tamaños de pantalla

### 4. SearchFilters.jsx
Componente de búsqueda y filtrado que incluye:
- Campo de búsqueda por marca o modelo
- Filtros de precio mínimo y máximo
- Selector de ordenamiento
- Botones de búsqueda y limpieza

**Props:**
- `filters`: Objeto con los valores actuales de los filtros
- `onFilterChange`: Función callback para actualizar filtros
- `onClearFilters`: Función para limpiar todos los filtros

### 5. CarCard.jsx
Componente que renderiza una tarjeta individual de auto. Muestra:
- Imagen del vehículo
- Información básica (marca, modelo, año, precio)
- Especificaciones técnicas (motor, transmisión, combustible, consumo, potencia)
- Lista de características destacadas

**Props:**
- `car`: Objeto con la información del vehículo

### 6. CarGrid.jsx
Componente que renderiza una grilla de tarjetas de autos. Incluye:
- Encabezado con contador de resultados
- Grid responsivo que se adapta al tamaño de pantalla
- Mensaje cuando no hay resultados

**Props:**
- `cars`: Array de vehículos filtrados
- `totalCars`: Número total de vehículos en la base de datos

### 7. Footer.jsx
Componente de pie de página con información de copyright.

## Sistema de Filtrado

El sistema de filtrado utiliza programación funcional y React Hooks:

1. **Filtrado por texto**: Busca en las propiedades `brand` y `model` de cada vehículo
2. **Filtrado por precio**: Filtra vehículos dentro del rango especificado
3. **Ordenamiento**: Permite ordenar por:
   - Precio (ascendente/descendente)
   - Año (más reciente primero)
   - Marca (alfabético)
   - Potencia (mayor primero)

La optimización se logra usando `useMemo` para evitar recálculos innecesarios.

## Diseño Responsivo

### Media Queries Implementadas

1. **Tablets (max-width: 1024px)**
   - Grid de búsqueda en 2 columnas
   - Grid de autos ajustado a 280px mínimo

2. **Tablets pequeñas (max-width: 768px)**
   - Grid de búsqueda en 1 columna
   - Grid de autos en 1 columna
   - Video hero reducido a 300px de altura
   - Ajustes en tipografía y espaciado

3. **Móviles grandes (max-width: 480px)**
   - Reducción de tamaños de fuente
   - Padding reducido en secciones
   - Video hero a 250px de altura

4. **Móviles pequeños (max-width: 360px)**
   - Ajustes adicionales de tipografía
   - Botones y inputs con tamaños reducidos

5. **Orientación landscape (max-height: 500px)**
   - Video hero reducido a 200px

6. **Pantallas grandes (min-width: 1400px)**
   - Grid de autos con columnas más anchas (350px mínimo)

## Multimedia

### Video Hero
El componente `VideoHero` incluye un video de fondo que:
- Se reproduce automáticamente
- Está en loop continuo
- Está silenciado por defecto
- Se adapta responsivamente al tamaño de la pantalla
- Incluye un overlay semitransparente con texto

**Fuente del video**: Pexels (video de stock de vehículos)

## Tecnologías Utilizadas

- **React 18.2.0**: Framework de JavaScript para construir la interfaz
- **Vite 5.0.8**: Herramienta de construcción y desarrollo
- **CSS3**: Estilos con Flexbox, Grid y animaciones
- **HTML5**: Estructura semántica y video nativo

## Instalación y Uso

### Requisitos Previos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Abrir en el navegador:
La aplicación estará disponible en `http://localhost:5173`

4. Construir para producción:
```bash
npm run build
```

## Funcionalidades Principales

1. **Búsqueda en tiempo real**: Los resultados se actualizan mientras el usuario escribe
2. **Filtrado múltiple**: Combinación de búsqueda por texto y rango de precios
3. **Ordenamiento dinámico**: Cambio de criterio de ordenamiento sin recargar
4. **Diseño adaptativo**: Funciona correctamente en todos los tamaños de pantalla
5. **Optimización de rendimiento**: Uso de `useMemo` para evitar recálculos innecesarios

## Mejoras Futuras

- Implementar paginación para grandes volúmenes de datos
- Agregar más filtros (año, tipo de combustible, transmisión)
- Implementar vista de detalle individual para cada vehículo
- Agregar favoritos o comparación de vehículos
- Integración con API backend para datos dinámicos

## Conclusión

Este proyecto demuestra:
- Uso de componentes React reutilizables
- Diseño responsivo con media queries
- Integración de multimedia (video)
- Estructura de proyecto organizada
- Buenas prácticas de desarrollo frontend

El código está organizado de manera modular, facilitando el mantenimiento y la escalabilidad del proyecto.

