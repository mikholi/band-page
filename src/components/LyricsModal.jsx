import React from "react";
import "./LyricsModal.css"

// **teksti** -> lihavoitu, *teksti* -> kursiivi
function formatLyrics(text) {
    return text.split(/(\*\*[\s\S]+?\*\*|\*[\s\S]+?\*)/g).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
            return <strong key={i}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length > 1) {
            return <em key={i}>{part.slice(1, -1)}</em>;
        }
        return part;
    });
}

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
                        <p>{formatLyrics(lyrics)}</p>
                </div>
                
            </div>
        </div>
    )
}


export default LyricsModal;