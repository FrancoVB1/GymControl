# GymControl

GymControl es una aplicación web SaaS orientada a la gestión
y control de gimnasios, diseñada para centralizar la administración
de clientes, membresías, sedes y registros de asistencia.

El sistema busca facilitar la gestión diaria de los gimnasios
mediante una interfaz moderna, intuitiva, responsive y personalizable.

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React
- Fontsource
- Oxlint
- Git y GitHub

## Funcionalidades del sistema

- Gestión de clientes.
- Control de asistencia mediante códigos QR.
- Administración de membresías.
- Gestión de múltiples sedes.
- Visualización de métricas e indicadores.
- Personalización visual por gimnasio.
- Gestión de usuarios según sus roles.

## Roles del sistema

| Rol | Descripción |
| --- | --- |
| Cliente | Consulta sus membresías, asistencias y métricas personales. |
| Administrador | Gestiona clientes, membresías y asistencias del gimnasio. |
| Propietario | Administra el gimnasio y tiene acceso a funciones adicionales de gestión. |
| Superadministrador | Gestiona los gimnasios registrados en GymControl. |

## Estado del desarrollo

- [x] Landing Page.
- [x] Diseño responsive.
- [x] Interfaces de inicio de sesión y recuperación de contraseña.
- [x] Configuración de rutas y layouts.
- [x] Layout administrativo.
- [x] Sidebar y Header reutilizables.
- [x] Sidebar móvil con animaciones y mejoras de accesibilidad.
- [x] Componentes de interfaz reutilizables.
- [x] Personalización de colores mediante variables CSS.
- [x] Tarjetas de métricas administrativas.
- [x] Visualización del aforo.
- [x] Listado de membresías próximas a vencer.
- [x] Gráfico de miembros por sede.

## Arquitectura del frontend

El proyecto utiliza una arquitectura basada en componentes,
layouts y módulos organizados por funcionalidades.

```text
src/
├── assets/
├── components/
│   ├── layout/
│   └── ui/
├── layouts/
├── pages/
│   ├── landing/
│   ├── auth/
│   └── management/
├── routes/
├── App.tsx
├── index.css
└── main.tsx
```

### Principios de desarrollo

- Reutilización de componentes.
- Separación de responsabilidades.
- Composición de componentes.
- Tipado estático con TypeScript.
- Diseño responsive y mobile-first.
- Accesibilidad web.
- Separación entre datos y presentación.
- Personalización mediante variables CSS.
- Código legible y mantenible.

## Instalación y ejecución

### Requisitos

- Node.js
- npm
- Git

### Instalar dependencias

```bash
npm install
```

### Ejecutar el entorno de desarrollo

```bash
npm run dev
```

### Generar la compilación de producción

```bash
npm run build
```

### Visualizar la compilación de producción

```bash
npm run preview
```

## Diseño de interfaz

Las interfaces de GymControl están diseñadas en Figma
y se implementan utilizando Tailwind CSS y componentes reutilizables.

El sistema cuenta con una identidad visual propia y está
preparado para incorporar la personalización de colores
según cada gimnasio.

## Estado del proyecto

Actualmente, GymControl se encuentra en desarrollo.

El frontend utiliza datos simulados para construir y validar
las interfaces antes de realizar la integración con el backend.

---

GymControl | Software de gestión para gimnasios.