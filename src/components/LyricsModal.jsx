import React from "react";
import "./LyricsModal.css"


function LyricsModal({lyrics,title, onClose}) {
    if (!lyrics) return null;
    

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="lyrics-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close window"
                >
                    
                    
                    &times;
                </button>
                <div className="lyrics-text">
                        <h2 id="modal-title">{title}</h2>
                        <p>{lyrics}</p>
                </div>
                
            </div>
        </div>
    )
}


export default LyricsModal;