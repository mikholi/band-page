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
        role: "SINGER",
        bio: "Blessed with fierce and beautiful voice where every melody tells a tale and every battle leaves a mark upon eternity. His vocals soars like a eagle in the sky, flying above the Kingdoms forgotten, towards to Forgotten Shores. "

    },

    {
        id: 2,
        name: "Gabriel",
        image: gabriel,
        role: "BASS",
        bio: "The keeper of the deepest tones. With his bass, he commands the heartbeat of Mythus Aeternus. Like a distant rumble of an approaching storm, his sound gives strengh and courage to those who still stand against the darkness. ",

    },

    {
        id: 3,
        name: "Juliana",
        image: juliana,
        role: "SINGER",
        bio: "Voice of and angel and blessed with ancient powers. Her powerful vocals carry the sorrow of fallen kingdoms, the fury of ancient battles and hopes of those who refuse to surrender.",
    },

    {
        id: 4,
        name: "Lorenzo",
        image: lorenzo,
        role: "GUITAR",
        bio: "With fingers moving faster than eye, Lorenzo commands the strings like a master of ancient magic. Through blazing solos, lightning-fast arpeggios he unleashes storm of melodies that cuts through every foe.",

    },

    {
        id: 5,
        name: "Luciano",
        image: luciano,
        role: "KEYBOARDS",
        bio: "From the depths of ancient kingdoms, Luciano summons the sounds of forgotten worlds. With his keyboards, he weaves grand orchestral melodies and majestic harmonies.",
    },

    {
        id: 6,
        name: "Luigi",
        image: luigi,
        role: "DRUMS",
        bio: "When the armies of darkness march and the earth trembles beneath their feet, Luigi stands as the keeper of the battle rhythm. He is one man's unstoppable army, thunderous beats and relentless power, which moves forward like and unstoppable army.",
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