import React from "react";
import "./Band.css"
import matteo from "../assets/matteo.png"
import gabriel from "../assets/gabriel.png"
import juliana from "../assets/juliana.png"
import lorenzo from "../assets/lorenzo.png"
import luciano from "../assets/luciano.png"
import luigi from "../assets/luigi.png"




function Band () {

    return (
        <div className="container">
            <div className="members">
                <img className="matteo" src={matteo}></img>
                <img className="gabriel" src={gabriel}></img>
                <img className="juliana" src={juliana}></img>
                <img className="lorenzo" src={lorenzo}></img>
                <img className="luciano" src={luciano}></img>
                <img className="luigi" src={luigi}></img>
            </div>
        </div>
    )
}

export default Band