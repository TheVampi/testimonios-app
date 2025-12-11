/**
 * Componente Controls
 *
 * Componente presentacional que renderiza los botones de control de navegación.
 * No contiene lógica de navegación - solo comunica las acciones del usuario al componente padre
 * mediante callbacks (patrón "lifting state up").
 *
 * Los botones incluyen aria-label para accesibilidad, permitiendo que lectores de pantalla
 * describan correctamente la función de cada botón.
 *
 * @param {Object} props - Propiedades del componente
 * @param {Function} props.onPrev - Callback para ir al testimonio anterior
 * @param {Function} props.onNext - Callback para ir al siguiente testimonio
 * @param {Function} props.onRandom - Callback para seleccionar un testimonio aleatorio
 *
 * @returns {JSX.Element} Controles de navegación renderizados
 */
export default function Controls({ onPrev, onNext, onRandom }) {
    return (
        <div className="controls">
            {/* Botón Anterior */}
            <button
                onClick={onPrev}
                aria-label="Anterior"
            >
                ◀ Anterior
            </button>

            {/* Botón Siguiente */}
            <button
                onClick={onNext}
                aria-label="Siguiente"
            >
                Siguiente ▶
            </button>

            {/* Botón Aleatorio */}
            <button
                onClick={onRandom}
                aria-label="Aleatorio"
            >
                🎲 Aleatorio
            </button>
        </div>
    );
}

/**
 * NOTA IMPORTANTE SOBRE aria-label:
 *
 * aria-label es un atributo de accesibilidad (WAI-ARIA) que proporciona un nombre
 * accesible a elementos interactivos, especialmente botones con íconos o texto no descriptivo.
 *
 * ¿Por qué es importante?
 * - Los usuarios con discapacidad visual usan lectores de pantalla (NVDA, JAWS, VoiceOver)
 * - Estos lectores necesitan describir el propósito del botón al usuario
 * - Sin aria-label, el lector podría decir "Botón, triángulo negro" en lugar de "Botón, Siguiente"
 *
 * Estándar WCAG:
 * - WCAG 2.1 (Web Content Accessibility Guidelines) requiere que todos los controles
 *   interactivos tengan nombres accesibles
 * - Nivel AA de conformidad (requerido para la mayoría de sitios web profesionales)
 *
 * En resumen: aria-label hace que nuestra aplicación sea usable para TODOS los usuarios.
 */