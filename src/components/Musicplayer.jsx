import React, { useState } from "react";
import "react-h5-audio-player/lib/styles.css";
import "./Musicplayer.css";
import H5AudioPlayer from "react-h5-audio-player";
import albumcover from '../assets/legend_of_esterial_pt1.png'
import LYRICS from "../data/lyrics";
import LyricsModal from "./LyricsModal";
import showlyricsbutton from "../assets/showlyrics.png"

const TRACKS = [
    { id: "intro", title: "Intro", src: "/Intro.mp3",},
    { id: "tearsOfEternals",title: "Tears of Eternals", src: "/Tears of Eternals.mp3" },
    { id: "chosenOne",title: "Chosen One", src: "/Chosen one.mp3" },    
    { id: "awaken", title: "Awaken", src: "/Awaken.mp3"},
    {id: "wordsInTheWind", title: "Words in The Wind", src: "/Words in the Wind.mp3"},
    {id: "theSeeking", title: "The Seeking", src: "/The Seeking.mp3"},
    {id: "theTrial", title: "The Trial", src:"/The Trial.mp3"},
    {id: "warriorsCry", title: "Warrior's Cry", src:"/WarriorsCry.mp3"},
    {id: "dwarvesOfTeramdir", title: "Dwarves of Teramdir", src:"/Dwarves of the Teramdir.mp3"},
    {id: "theFinalBattle", title: "The Final Battle", src: "/The Final Battle.mp3"},
    {id: "victorious", title: "Victorious", src:"/Victorious.mp3"},
    {id: "farewell", title: "Farewell...", src:"/Farewell.mp3"},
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
    const lyrics = LYRICS[track.id];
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
    <button 
        className="show-lyrics-button"
        type="button"
        onClick={() => setShowLyrics(true)}
    >
        {/* <img src={showlyricsbutton}></img> */}
                    
    </button>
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
                <LyricsModal
                    title={track.title}
                    lyrics={showLyrics ? lyrics : null}
                    onClose={() => setShowLyrics(false)}
                />
            </div>
        </div>
    );
}

export default MusicPlayer;
