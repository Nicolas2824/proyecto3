import React from 'react';

import './Header.css';
import { SubHeading } from '../../components';
import { images } from '../../constants';

const Header = () => (
  <div className="app__header app__wrapper section__padding" id="home">
    <div className="app__wrapper_info">
    <SubHeading title="Disfruta un nuevo sabor" />
    <h1 className="app__header-h1">Bienvenido a Gerítch</h1>
    <p className="p__opensans" style={{ margin: '2rem 0' }}>Aca se introduce cualquier texto</p>
    <button type="button" className="custom__button">Saber más</button>
    </div>

      <div className="app__wrapper_img">
       <img src={images.welcome} alt="header img" />
      </div>

  </div>
);

export default Header;
