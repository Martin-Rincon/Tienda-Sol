import "./Footer.css";

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="footer-container">
                <p>Argentina</p>
            </div>

            <div className="footer-section">
                <h3>Contacto</h3>
                <p>Email: jmartinez@tiendasol.com</p>
                <p>Tel: 11 22334455</p>
            </div>

            <div className="footer-section">
                <h3>Encuéstranos en</h3>
                <p>Facebook | Instagram | Twitter | Pinterest</p>
            </div>

            <div className="footer-section">
                <h3>Aceptamos</h3>
                <div className="payment-cards">
                    <img src="/assets/visa.webp" alt="Visa" />
                    <img src="/assets/master.webp" alt="Mastercard" />
                    <img src="/assets/maestro.webp" alt="Maestro" />
                    <img src="/assets/american_express.webp" alt="American Express" />
                    <img src="/assets/mercadopago.webp" alt="Mercado Pago" />
                    <img src="/assets/paypal.webp" alt="PayPal" />
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 TiendaSol. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
}

export default Footer;