import React from 'react';

import SubHeading from '../SubHeading/SubHeading';
import './Newsletter.css';

const Newsletter = () => (
  <div className="app__newsletter">
    <div className="app__newsletter-heading">
    <SubHeading title="Newsletter" />
    <h1 className="headtext__cormorant">Suscribete aqui</h1>
    <p className="p__opensans">Y no te pierdas nuestras ofertas</p>
    </div>
    <div className="app__newsletter-input flex__center">
     <input type="email" placeholder="Introduzca su correo" />
     <button className="custom__button">Suscribete</button>
    </div>
  </div>
);

export default Newsletter;
