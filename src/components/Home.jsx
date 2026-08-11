import React from "react";
import "./Home.css"
import bandPose from "../assets/band_pose.png"



function Home () {

    return (
        <div className="container">
            <img className="band-pose" src={bandPose}></img>
            <div className="band-description">In the times of darken times of Esterial...</div>
        </div>
    )
}


export default Home