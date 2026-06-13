import { useState } from "react";
import Dizzle from "./assets/images/drizzle.png";
import cloud from "./assets/images/clouds.png";
import mist from "./assets/images/mist.png";
// import Header from "./header";
function imageselector() {

    const [img, setImg] = useState(Dizzle);

    function changeimg(v:any) {
        setImg(
            v == 1 ? Dizzle :
                v == 2 ? cloud :
                    v == 3 ? mist :
                        ""
        );
    }

    return (
        <>
            <div>
                <img className="main-img" src={img} alt="" />
            </div>

            <div>
                <img src={Dizzle} alt="" style={{
                    border: img == Dizzle ? "1px solid red" : "",
                    backgroundColor: img == Dizzle ? "lightgray" : ""
                }} onClick={() => changeimg(1)} />

                <img src={cloud} alt="" style={{
                    border: img == cloud ? "3px solid red" : "",
                    backgroundColor: img == cloud ? "lightgray" : ""
                }} onClick={() => changeimg(2)} />

                <img src={mist} alt="" style={{
                    border: img == mist ? "3px solid red" : "",
                    backgroundColor: img == mist ? "lightgray" : ""
                }} onClick={() => changeimg(3)} />
            </div>
            
        </>
    );
}

export default imageselector;