import React from 'react';

const Img = (props) => {

return(
<>
    <img src={process.env.REACT_APP_SERVER+props.src} className={props.className} />
</>

)};

export default Img;


