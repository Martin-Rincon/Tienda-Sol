import "./helpPage.css"
import { useState } from "react";

const preguntas = [
    {
        pregunta: "¿Quiénes somos?",
        respuesta: "Somos el grupo 2."
    },
    {
        pregunta: "¿Voy a recibir una confirmación de compra?",
        respuesta: "No."
    },
    {
        pregunta: "¿Cuál es el costo de envío?",
        respuesta: "El costo de envío será mostrado en base al total de la compra y ubicación en el momento previo a la compra."
    }
];


const HelpPage = () => {
    const [activeIndex, setActiveIndice] = useState(null);

    const toggleFAQ = (index) => {
        if (activeIndex === index) {
            setActiveIndice(null);
        } else {
            setActiveIndice(index);
        }
    };

    return (
        <div className="faq-container">
            {preguntas.map((item, indice) => (
                <div
                    className={`faq-item ${activeIndex === indice ? "active" : ""}`}>
                    <div
                        className="faq-question"
                        onClick={() => toggleFAQ(indice)}>
                        {item.pregunta}
                    </div>
                    {activeIndex === indice && (
                        <div
                            className="faq-answer">
                            {item.respuesta}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default HelpPage;
