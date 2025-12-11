#  Testimonios App

Aplicación web interactiva para mostrar testimonios de clientes utilizando React + Vite, desarrollada siguiendo metodología SCRUM con técnicas de XP.

##  Demo en vivo

[Ver aplicación](https://thevampi.github.io/testimonios-app/)

##  Descripción

Esta aplicación muestra testimonios de clientes de forma dinámica e interactiva, permitiendo al usuario navegar entre diferentes testimonios mediante controles intuitivos. Incluye funcionalidad de autoplay que puede ser pausada y reanudada.

##  Características

-  Navegación entre testimonios (Anterior/Siguiente)
-  Selección aleatoria de testimonios
-  Autoplay automático cada 5 segundos
-  Pausa automática al interactuar manualmente
-  Diseño responsive (móvil y escritorio)
-  Accesibilidad con aria-labels
-  15 testimonios con datos reales
-  Animaciones suaves y transiciones

##  Tecnologías

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **CSS3** - Estilos y animaciones
- **GitHub Pages** - Hosting

##  Instalación

```bash
# Clonar repositorio
git clone https://github.com/TU-USUARIO/testimonios-app.git

# Entrar al directorio
cd testimonios-app

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

## ️ Estructura del Proyecto

```
testimonios-app/
├── src/
│   ├── components/
│   │   ├── Testimonial.jsx    # Componente de tarjeta de testimonio
│   │   └── Controls.jsx        # Componente de controles de navegación
│   ├── data/
│   │   └── data.js             # Datos de los 15 testimonios
│   ├── App.jsx                 # Componente principal
│   ├── App.css                 # Estilos del componente App
│   ├── index.css               # Estilos globales
│   └── main.jsx                # Punto de entrada
├── index.html
├── package.json
└── vite.config.js
```

##  Historia de Usuario (HU-01)

**Como** visitante del sitio web  
**Quiero** ver una lista de testimonios de clientes que se muestren uno a la vez con controles para avanzar, retroceder o seleccionar aleatoriamente  
**Para** conocer experiencias positivas de otros usuarios y aumentar mi confianza en el servicio

### Criterios de Aceptación Cumplidos

-  Sistema muestra un testimonio activo con foto, nombre, cargo y descripción
-  Tres controles visibles: Anterior, Siguiente y Aleatorio
-  Cambio de testimonio respeta límites (navegación circular)
-  Diseño responsive (móvil y escritorio)
-  Botones con aria-labels para accesibilidad
-  Cambio automático cada 5 segundos
-  Datos cargados desde estructura de arreglo (data.js)

##  Componentes

### `<Testimonial />`
Componente presentacional que muestra la tarjeta del testimonio.

**Props:**
- `item` (Object): Objeto con nombre, cargo, texto y foto del testimonio

### `<Controls />`
Componente de controles de navegación.

**Props:**
- `onPrev` (Function): Callback para testimonio anterior
- `onNext` (Function): Callback para siguiente testimonio
- `onRandom` (Function): Callback para testimonio aleatorio

### `<App />`
Componente principal que gestiona el estado y la lógica de navegación.

**Estado:**
- `index`: Índice del testimonio actual
- `autoplayActive`: Estado del autoplay

##  Hook useEffect

### ¿Qué es useEffect?
Hook de React que permite ejecutar efectos secundarios en componentes funcionales. Se ejecuta después del renderizado y puede realizar limpieza de recursos.

### Utilidad en este proyecto
1. **Gestión de temporizadores**: Crea y limpia `setInterval` de forma segura
2. **Autoplay**: Implementa rotación automática de testimonios cada 5 segundos
3. **Prevención de memory leaks**: La función de limpieza elimina intervalos al desmontar
4. **Reactividad**: Se re-ejecuta cuando cambia `autoplayActive`

```javascript
useEffect(() => {
  if (!autoplayActive) return;
  
  const interval = setInterval(() => {
    setIndex((prevIndex) => (prevIndex + 1) % testimonios.length);
  }, 5000);
  
  return () => clearInterval(interval); // Limpieza
}, [autoplayActive]);
```

##  Características de Accesibilidad

- Atributos `aria-label` en todos los botones
- Texto alternativo (`alt`) en imágenes
- Estructura semántica HTML (`<article>`, `<h1>`, `<h3>`)
- Navegación con teclado funcional
- Contraste de colores adecuado

##  Responsive Design

La aplicación se adapta a diferentes tamaños de pantalla:
- **Móvil**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

##  Scripts Disponibles

```bash
npm run dev       # Inicia servidor de desarrollo
npm run build     # Construye para producción
npm run preview   # Previsualiza build de producción
npm run deploy    # Despliega a GitHub Pages
```

##  Metodología SCRUM

Este proyecto fue desarrollado siguiendo SCRUM con:
- **Sprint**: 1 sprint corto
- **Estimación**: 3 Story Points
- **Prioridad**: Alta
- **Definition of Done**: Código revisado, pruebas pasadas, accesible, responsive, sin errores, desplegado

##  Testing

El proyecto cumple con:
- Pruebas de funcionalidad manual
- Validación de criterios de aceptación
- Testing en múltiples dispositivos
- Verificación de accesibilidad

##  Licencia

Este proyecto es parte de un caso práctico educativo de Ingeniería de Software.

##  Autor

**Tu Nombre**  
Ingeniería de Software - Ciclo AGO-DIC 2025

##  Enlaces

- [Repositorio GitHub](https://github.com/TheVampi/testimonios-app)
- [Aplicación en vivo](https://thevampi.github.io/testimonios-app/)
- [Documentación React](https://react.dev/)
- [Documentación Vite](https://vitejs.dev/)

---
