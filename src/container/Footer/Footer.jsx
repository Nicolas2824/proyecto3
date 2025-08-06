import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi'

import { FooterOverlay, Newsletter } from '../../components';
import './Footer.css';
import { images } from '../../constants';

const Footer = () => (
  <div className="app__footer section__padding">
    <FooterOverlay />
    <Newsletter />

    <div className="app__footer-links">
      <div className="app__footer-links_contact">
        <h1 className="app__footer-headtext">Contactanos</h1>
        <p className="p__opensans">Av. Uruguay 15003 alfonso ugarte</p>
        <p className="p__opensans">+51 923495517</p>
        <p className="p__opensans">+51 923495517</p>
      </div>
      <div className="app__footer-links_logo">
      <img src={images.gericht} alt="footer_logo" />
      <p className="p__opensans">"Aqui se puede introducir una frase cualquiera"</p>
      <img src={images.spoon} alt="spoon" className="spoon__img" style={{ marginTop: 15 }} />
      <div className="app__footer-links_icons">
      <FiFacebook />
      <FiTwitter />
      <FiInstagram />
      </div>
      </div>
      <div className="app__footer-links_work">
      <h1 className="app__footer-headtext">Hora de atención</h1>
        <p className="p__opensans">Lunes - Viernes:</p>
        <p className="p__opensans">08:00 am - 12:00 Am</p>
        <p className="p__opensans">Sabado - Domingo:</p>
        <p className="p__opensans">07:00 am - 11:00 Pm</p>
      </div>
    </div>
    <div className="footer__copyright">
      <p className="p__opensans">2024 Gerítch. Todos los derechos reservados</p>
    </div>
  </div>
);

export default Footer;
