import React from "react";
import "./Band.css"
import members from "../assets/members.png"



function Band () {

    return (

        <div className="members">
            <img className="members-pic" src={members}></img>
        </div>
    )
}

export default Band