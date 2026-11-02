import React, { useState } from "react";
import "react-h5-audio-player/lib/styles.css";
import "./Musicplayer.css";
import H5AudioPlayer from "react-h5-audio-player";
import albumcover from '../assets/legend_of_esterial_pt1.png'

const TRACKS = [
    { 
        title: "Intro", 
        src: "/Intro.mp3",
        lyrics: `In the beginning… there was balance.
        Light… and shadow… bound as one.


        But the Eternals…
        they turned against themselves.


        From divinity came division—
        the pure… and the fallen.
        Their war scorched the skies of Esterial,
        and the cries of mortals filled the silence of the gods.


        The darkness was cast out…
        banished beyond the veil of time.


        And for a thousand years…
        the world believed it was over.

        But shadows never die…
        They wait.

        Now… the darkness rises again.


        What will become… of Esterial`
    },
    { title: "Tears of Eternals", src: "/Tears of Eternals.mp3" },
    { title: "Chosen One", src: "/Chosen one.mp3" },    
    { title: "Awaken", src: "/Awaken.mp3"},
    {title: "Words in The Wind", src: "/Words in the Wind.mp3"},
    {title: "The Seeking", src: "/The Seeking.mp3"},
    {title: "The Trial", src:"/The Trial.mp3"},
    {title: "Warrior's Cry", src:"/WarriorsCry.mp3"},
    {title: "Dwarves of Teramdir", src:"/Dwarves of the Teramdir.mp3"},
    {title: "The Final Battle", src: "/The Final Battle.mp3"},
    {title: "Victorious", src:"/Victorious.mp3"},
    {title: "Farewell...", src:"/Farewell.mp3"},
];

function MusicPlayer() {
    const [currentTrack, setCurrentTrack] = useState(0);
    const [showLyrics, setShowLyrics] = useState(false);
    const playTrack = (index) => {
        setCurrentTrack(index);
        setShowLyrics(false);
    };
    const playNext = () => {
        setCurrentTrack((i) => (i + 1) % TRACKS.length);
        setShowLyrics(false);
    };

    const playPrevious = () => {
        setCurrentTrack((i)=> (i - 1 +TRACKS.length) % TRACKS.length);
        setShowLyrics(false);
    };

    const track = TRACKS[currentTrack];
    return (
    <div className="container">
        <div className="container-musicplayer">
            <h1 className="player-title">Our debut album "LEGEND OF ESTERIAL, PT 1", now available for streaming!</h1>
            <img className="album-cover" src={albumcover}></img>
            <H5AudioPlayer
                className="embed-player"
                src={track.src}
                autoPlayAfterSrcChange={true}
                header={
                    <div className="now-playing">
                        {track.title}
                    </div>
                }
                volume={0.5}
                onEnded={playNext}
                onClickNext={playNext}
                
                onClickPrevious={playPrevious}
                showSkipControls
    
/>
           <ul className="playlist">
                    {TRACKS.map((track, index) => (
                        <li
                            key={track.src}
                            className={
                                index === currentTrack
                                    ? "playlist-item active"
                                    : "playlist-item"
                            }
                            onClick={() => playTrack(index)}
                        >
                            {track.title}
                        </li>
                    ))}
                </ul>

                {/* Lyrics section */}

                <div className="lyrics-section">

                    <button
                        className="lyrics-button"
                        onClick={() => setShowLyrics(!showLyrics)}
                    >
                        {showLyrics ? "HIDE LYRICS" : "SHOW LYRICS"}
                    </button>

                    {showLyrics && (
                        <div className="lyrics-container">

                            <h2>{track.title}</h2>

                            {track.lyrics ? (
                                <p>{track.lyrics}</p>
                            ) : (
                                <p>No lyrics available for this track.</p>
                            )}

                        </div>
                    )}

                </div>

            </div>
        </div>
    );
}

export default MusicPlayer;
