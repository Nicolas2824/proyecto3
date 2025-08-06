import React from 'react';

import { SubHeading } from '../../components';
import { images } from '../../constants';
import './Chef.css';

const Chef = () => (
  <div className="app__bg app__wrapper section__padding">
    <div className="app__wrapper_img app__wrapper_img-reverse">
      <img src={images.chef} alt="chef" />
    </div>

    <div className="app__wrapper_info">
      <SubHeading title="Nuestro chef" />
      <h1 className="headtext__cormorant">Nuestro Jefe y Guia</h1>

  <div className="app__chef-content">
    <div className="app__chef-content_quote">
   <img src={images.quote} alt="quote" />
   <p className="p__opensans"></p>
    </div>
    <p className="p__opensans">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quo laudantium similique cupiditate molestias at temporibus mollitia reiciendis adipisci, eveniet aperiam maiores quidem amet sequi iste beatae hic exercitationem dicta veritatis?</p>
  </div>
  <div className="app__chef-sign">
    <p>Kevin Luo</p>
    <p className="p__opensans">Chef y fundador</p>
    <img src={images.sign} alt="sign" />
  </div>

    </div>
  </div>
);

export default Chef;
