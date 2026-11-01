import React from "react";
import "./Home.css"
import bandPose from "../assets/band_pose.png"



function Home () {

    return (
        <div className="container">
            <img className="band-pose" src={bandPose}></img>
            <div className="band-description"><b>ENTER THE WORLD OF MYTHUS AERTERNUS.</b>
            <p></p>
A world of ancient legends, forgotten kingdoms and battles fought beneath eternal skies.
Combining powerful metal riffs, soaring melodies and cinematic fantasy storytelling, Mythus Aeternus creates music for those who dare to walk beyond the known.<p>
    Band just released their debut album "Legend of Esterial pt. 1, which is available for streaming through this website.</p>
    <p>
        <b>PROUD WARRIORS WORLDWIDE, WITNESS THE POWER OF THE SWORD OF LORDS AND THE UNITY OF BRAVE WARRIORS ACROSS THE ESTERIAL!</b></p></div>
        </div>
    )
}


export default Home