import { useState, useEffect } from 'react';
import Testimonial from './components/Testimonial';
import Controls from './components/Controls';
import testimonios from './data/data';
import './App.css';

/**
 * Componente App - Componente principal de la aplicación
 *
 * Este componente maneja toda la lógica de estado y navegación de los testimonios.
 * Responsabilidades:
 * - Gestionar el índice actual del testimonio mostrado
 * - Proporcionar funciones de navegación (anterior, siguiente, aleatorio)
 * - Implementar autoplay con rotación automática cada 5 segundos
 * - Pausar autoplay cuando el usuario interactúa manualmente
 *
 * Patrón de diseño: "Container Component" - maneja lógica y pasa datos a componentes presentacionales
 */
function App() {
    // Estado: índice del testimonio actual (comienza en 0)
    const [index, setIndex] = useState(0);

    // Estado: controla si el autoplay está activo
    const [autoplayActive, setAutoplayActive] = useState(true);

    /**
     * Navega al testimonio anterior
     * Usa operador módulo (%) para crear navegación circular
     * Si está en el primero (0), va al último
     */
    const handlePrev = () => {
        setIndex((prevIndex) =>
            prevIndex === 0 ? testimonios.length - 1 : prevIndex - 1
        );
        setAutoplayActive(false); // Pausa autoplay al interactuar
    };

    /**
     * Navega al siguiente testimonio
     * Usa operador módulo (%) para volver al inicio después del último
     */
    const handleNext = () => {
        setIndex((prevIndex) => (prevIndex + 1) % testimonios.length);
        setAutoplayActive(false); // Pausa autoplay al interactuar
    };

    /**
     * Selecciona un testimonio aleatorio diferente al actual
     * Garantiza que siempre se muestre un testimonio diferente
     */
    const handleRandom = () => {
        let newIndex;
        do {
            newIndex = Math.floor(Math.random() * testimonios.length);
        } while (newIndex === index && testimonios.length > 1);

        setIndex(newIndex);
        setAutoplayActive(false); // Pausa autoplay al interactuar
    };

    /**
     * Hook useEffect para implementar autoplay
     *
     * ¿Qué es useEffect?
     * - Hook que permite ejecutar efectos secundarios en componentes funcionales
     * - Se ejecuta después de que el componente se renderiza
     * - Puede limpiar recursos cuando el componente se desmonta o antes de re-ejecutarse
     *
     * En este caso, useEffect sirve para:
     * 1. Crear un intervalo que cambia automáticamente al siguiente testimonio cada 5 segundos
     * 2. Respetar el estado de autoplayActive (solo si está activo)
     * 3. Limpiar el intervalo cuando:
     *    - El componente se desmonta
     *    - Cambia el valor de autoplayActive o index
     *
     * Sintaxis: useEffect(() => { ... }, [dependencias])
     * - Función de efecto: el código que se ejecuta
     * - Array de dependencias: cuando cambien estos valores, el efecto se re-ejecuta
     * - Función de limpieza (return): se ejecuta antes de re-ejecutar o al desmontar
     */
    useEffect(() => {
        if (!autoplayActive) return; // Si autoplay está pausado, no hacer nada

        // Crear intervalo que avanza automáticamente cada 5000ms (5 segundos)
        const interval = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % testimonios.length);
        }, 5000);

        // LIMPIEZA: función que se ejecuta antes de que el efecto se vuelva a ejecutar
        // o cuando el componente se desmonte
        // Es CRÍTICO limpiar intervalos para evitar memory leaks
        return () => clearInterval(interval);
    }, [autoplayActive]); // Se re-ejecuta solo cuando cambia autoplayActive

    return (
        <div className="app">
            <h1>Testimonios de Clientes</h1>

            {/* Componente presentacional que muestra el testimonio actual */}
            <Testimonial item={testimonios[index]} />

            {/* Componente de controles con callbacks para navegación */}
            <Controls
                onPrev={handlePrev}
                onNext={handleNext}
                onRandom={handleRandom}
            />

            {/* Contador de posición (UX improvement) */}
            <p className="counter">
                {index + 1} / {testimonios.length}
                {!autoplayActive && <span> (Autoplay pausado)</span>}
            </p>

            {/* Botón para reactivar autoplay */}
            {!autoplayActive && (
                <button
                    onClick={() => setAutoplayActive(true)}
                    className="resume-btn"
                >
                    ▶ Reanudar autoplay
                </button>
            )}
        </div>
    );
}

export default App;

/**
 * DOCUMENTACIÓN ADICIONAL SOBRE useEffect:
 *
 * Utilidad en este caso específico:
 * 1. Gestión de temporizadores: Permite crear y limpiar setInterval de forma segura
 * 2. Efectos secundarios: El cambio automático de testimonios es un efecto secundario
 *    que no debe estar en el render directo
 * 3. Prevención de memory leaks: La función de limpieza asegura que no queden
 *    intervalos activos cuando el componente se desmonte
 * 4. Reactividad: Al depender de autoplayActive, el intervalo se crea/destruye
 *    automáticamente según el estado
 *
 * Sin useEffect, tendríamos problemas:
 * - Múltiples intervalos corriendo simultáneamente
 * - Imposibilidad de pausar/reanudar el autoplay
 * - Memory leaks cuando el componente se desmonte
 * - Comportamiento impredecible del autoplay
 */