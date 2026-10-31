import React from "react";
import "./MemberModal.css"

function MemberModal({member, onClose}) {
    if (!member) return null;


    return (
        <div className="modal-overlay" onClick={onclose}>
            <div
                className="member-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={(event) => event.stopPropagation}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close window"
                >
                    &times;
                </button>

                <img
                    className="modal-image"
                    src={member.image}
                    alt={member.name}
                />

                <div className="modal-content">
                    <h2 id="modal-title">{member.name}</h2>
                    <h3>{member.role}</h3>
                    <p>{member.bio}</p>
                </div>
            </div>
        </div>
    )
}

export default MemberModal;