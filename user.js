import React from "react";
import { useParams } from "react-router-dom";
 export const User=()=>{
  const {id} = useParams();
  return(
    <>
    {id == 16 &&
      <div>
          <img src="https://inspireonline.in/cdn/shop/files/iPhone_16_Pro_Desert_Titanium_PDP_Image_Position_1__en-IN_ff26d245-e29b-4ec3-9758-f292311e8e5c.jpg?v=1727250112&width=823"></img>
          <h1>Iphone 16 Pro</h1>
      </div>
    }
    {id ==17 &&
    
<div>
          <img src="https://www.mobileana.com/wp-content/uploads/2025/06/Apple-iPhone-17-Pro-Max-Cosmic-Orange.webp"></img>
          <h1>Iphone 17 pro</h1>
</div>
    }
    </>
  )
}