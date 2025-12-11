/**
 * Componente Testimonial
 *
 * Componente presentacional que muestra la información de un testimonio individual.
 * Este componente es "puro" - solo se encarga de mostrar datos, no maneja lógica de estado.
 *
 * @param {Object} props - Propiedades del componente
 * @param {Object} props.item - Objeto con los datos del testimonio
 * @param {number} props.item.id - ID único del testimonio
 * @param {string} props.item.nombre - Nombre de la persona
 * @param {string} props.item.cargo - Cargo o posición de la persona
 * @param {string} props.item.texto - Texto del testimonio
 * @param {string} props.item.foto - URL de la foto de la persona
 *
 * @returns {JSX.Element} Tarjeta de testimonio renderizada
 */
export default function Testimonial({ item }) {
    // Desestructuración del objeto item para acceder a sus propiedades
    // Esto mejora la legibilidad y evita repetir "item." en todo el código
    const { nombre, cargo, texto, foto } = item;

    return (
        // article: elemento semántico para contenido independiente
        <article className="testimonial-card">
            {/* Imagen del testimonio con texto alternativo para accesibilidad */}
            <img
                src={foto}
                alt={`Foto de ${nombre}`}
                className="testimonial-photo"
            />

            {/* h3: Nombre de la persona (jerarquía correcta de encabezados) */}
            <h3 className="testimonial-name">{nombre}</h3>

            {/* Cargo o posición de la persona */}
            <p className="testimonial-role">{cargo}</p>

            {/* Texto del testimonio rodeado de comillas para estilo de cita */}
            <p className="testimonial-text">"{texto}"</p>
        </article>
    );
}