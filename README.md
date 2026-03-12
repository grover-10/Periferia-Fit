# Periferia Fit — Monitor de Actividad Física
> Ionic 6 + Angular 15

## Paleta de colores
| Variable | Hex |
|---|---|
| `--color1` | `#ff548f` |
| `--color2` | `#9061c2` |
| `--color3` | `#be80ff` |
| `--color4` | `#63d3ff` |
| `--color5` | `#02779e` |

---

## Instalación y ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Instalar Ionic CLI (si no está instalado)
```bash
npm install -g @ionic/cli
```

### 3. Ejecutar en el navegador
```bash
ionic serve
# ó
ng serve
```

La app se ejecutará en `http://localhost:8100`

### 4. Build para producción
```bash
ionic build --prod
```

---

## Estructura del proyecto

```
src/
├── app/
│   ├── models/
│   │   └── routine.model.ts        # Interfaces TypeScript
│   ├── services/
│   │   └── fitness.service.ts      # Servicio con datos JSON simulados
│   ├── home/                       # Pantalla Inicio
│   ├── routines/                   # Módulo Rutinas
│   ├── routine-detail/             # Detalle de Rutina
│   ├── activity/                   # Módulo Actividad
│   ├── stats/                      # Módulo Estadísticas (Chart.js)
│   └── tabs/                       # NavBar inferior (ion-tabs)
├── theme/
│   └── variables.scss              # Variables Ionic + colores Periferia Fit
└── global.scss                     # Estilos globales
```

## Pantallas

| Ruta | Pantalla |
|---|---|
| `/home` | Inicio con bienvenida y acceso rápido |
| `/routines` | Lista de rutinas con filtros |
| `/routine-detail/:id` | Detalle + ejercicios de la rutina |
| `/activity` | Actividad del día (métricas simuladas) |
| `/stats` | Estadísticas + gráficas Chart.js |

## Tecnologías
- **Ionic 6** — Componentes UI móviles
- **Angular 15** — Framework frontend
- **Chart.js 4** — Gráficas de barras y dona
- **RxJS** — Observables para el servicio de datos
- **SCSS** — Estilos con variables CSS personalizadas
