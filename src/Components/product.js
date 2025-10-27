import React from "react";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";


const product = () => {

    return(
        <div>
            <Name/>
            <Image/>

            <Price/>
            <Description/>
        </div>
    )
}



export default product;