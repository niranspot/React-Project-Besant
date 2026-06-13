// import { faCircleInfo, faDoorClosed } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './Home.css';
// import clouds  from "./assets/images/clouds.png";
// import Login from "./Login";
import { useState } from 'react';
import Imageselectors from './Imageselector.tsx';
function Home() {
    // const [name, setName] = useState('Niranjan');
    // const [status, setStatus] = useState(true);
     const [btnstatus, setBtntstatus] = useState(true);
    // const myfun =()=>{
    //     alert("Hello")
    // }
    // const changestate =()=>{
    //     setName("Primary")
    // }
    // const changestatus =()=>{
    //     setStatus(!status)
    // }
    const changebtnstatus =()=>{
        setBtntstatus(!btnstatus)
    }
    return (
        <>
    {/* <h1 className='home'>Home</h1>
    <div className='clouds1'>
        <img src={clouds} alt="" />
    </div>
    <button className='btn btn-primary' onClick={()=>myfun()}>Hello</button>
    <FontAwesomeIcon icon={faDoorClosed} />
    <FontAwesomeIcon icon={faCircleInfo} />
    <Login /> */}
    {/* <h1>{name}</h1>
    <button className='btn btn-primary' onClick={()=>changestate()}>Change name</button>
    <h1>{status ? "Success" : "Try again"}</h1>
    <button className={`btn ${status? 'btn-danger' : 'btn-warning'}`} onClick={()=>changestatus()}>Change status</button> */}
    <button className={`btn ${btnstatus? 'btn-success' : 'btn-danger'}`} onClick={()=>changebtnstatus()}>{btnstatus?'Subscribe':'UnSubscribe'}</button>

    <Imageselectors />
    </>
    )
}

export default Home