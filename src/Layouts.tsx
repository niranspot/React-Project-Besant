// import Header from "./Header";
import Nav from "./Nav";
import { Outlet } from "react-router-dom";

export default function Layouts() {
    return (
        <>
            {/* <Header></Header> */}
            <div style={{display:'flex'}}>
                <div style={{borderRight:'1px solid red',padding:'10px',height:'100vh',width:'200px',boxSizing:'border-box',backgroundColor:'lightgray',display:'flex',flexDirection:'column',gap:'10px'}}>
                    <Nav></Nav>
                </div>
                <div style={{padding:'10px',width:'100%',boxSizing:'border-box'}}>
                    <Outlet></Outlet>
                </div>
            </div>
        </>
    )
}