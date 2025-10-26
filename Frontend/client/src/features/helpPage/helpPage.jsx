import '../helpPage/helpPage.css'


const preguntas = [
    {
        pregunta: "¿Quiénes somos?",
        respuesta: "Somos el grupo 2"
    },
    {
        pregunta: "¿Voy a recibir una confirmación de compra?",
        respuesta: "Sí, una vez finalizada la compra recibirás una notificación de la confirmación..."
    }
];

const HelpPage = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        if (activeIndex === index) {
            setActiveIndex(null);
        } else {
            setActiveIndex(index);
        }
    };
    
    return (
        <div className="faq-container">
            {preguntas.map((pregunta, index) => (
                <div
                    className={`faq-item ${activeIndex === index ? "active" : ""}`}>
                    <div
                        className="faq-question"
                        onClick={() => toggleFAQ(index)}>
                        {faq.question}
                    </div>
                    <div className="faq-answer">
                        {faq.answer}
                    </div>
                </div>
            ))}
        </div>
    );
}


export default HelpPage;