import React from "react";
import "./Hero.css"
import bandPose from "../assets/band_pose.png"
import logo from "../assets/logo.png"


function Home () {

    return (
        <div className="container">
            <img className="logo" src={logo}></img>
            <img className="band-pose" src={bandPose}></img>
        </div>
    )
}


export default Home