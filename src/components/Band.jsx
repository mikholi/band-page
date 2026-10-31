import React, { useState } from "react";
import "./Band.css"
import matteo from "../assets/matteo.png"
import gabriel from "../assets/gabriel.png"
import juliana from "../assets/juliana.png"
import lorenzo from "../assets/lorenzo.png"
import luciano from "../assets/luciano.png"
import luigi from "../assets/luigi.png"
import MemberModal from "./MemberModal";

const bandMembers = [

    {
        id: 1,
        name: "Matteo",
        image: matteo,
        role: "Singer",
        bio: "Kirjota myöhemmin"

    },

    {
        id: 2,
        name: "Gabriel",
        image: gabriel,
        role: "Bass",
        bio: "Kirjoita myöhemmin",

    },

    {
        id: 3,
        name: "Juliana",
        image: juliana,
        role: "Singer",
        bio: "Kirjoita myöhemmin",
    },

    {
        id: 4,
        name: "Lorenzo",
        image: lorenzo,
        role: "Guitar",
        bio: "Kirjoita myöhemmin",

    },

    {
        id: 5,
        name: "Luciano",
        image: luciano,
        role: "Keyboards",
        bio: "Kirjoita myöhemmin",
    },

    {
        id: 6,
        name: "Luigi",
        image: luigi,
        role: "Drums",
        bio: "Kirjoita myöhemmin",
    },
]




function Band () {

    const [selectedMember, setSelectedMember] = useState(null);
    return (
        <div className="container">
            <div className="members-title">MEMBERS</div>    
            <div className="members">
                {bandMembers.map((member) =>(
                    <button
                        className="member-card"
                        key={member.id}
                        onClick={()=> setSelectedMember(member)}
                        aria-label={`Näytä ${member.name} tiedot`}
                    >
                        <img src={member.image} alt={member.name} />
                    </button>
                ))}
                
            </div>
            <MemberModal
                member={selectedMember}
                onClose={() => setSelectedMember(null)}
            />
        </div>
    )
}

export default Band