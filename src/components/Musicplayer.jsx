import React, { useState } from "react";
import "react-h5-audio-player/lib/styles.css";
import "./Musicplayer.css";
import H5AudioPlayer from "react-h5-audio-player";
import albumcover from '../assets/legend_of_esterial_pt1.png'

const TRACKS = [
    { title: "Intro", src: "/Intro.mp3" },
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

    const playTrack = (index) => setCurrentTrack(index);
    const playNext = () => setCurrentTrack((i) => (i + 1) % TRACKS.length);

    return (
    <div className="container">
        <div className="container-musicplayer">
            <h1 className="player-title">Our debut album "LEGEND OF ESTERIAL, PT 1", now available for streaming!</h1>
            <img className="album-cover" src={albumcover}></img>
            <H5AudioPlayer
                className="embed-player"
                src={TRACKS[currentTrack].src}
                autoPlayAfterSrcChange={true}
                header={
                    <div className="now-playing">
                        {TRACKS[currentTrack].title}
                    </div>
                }
                volume={0.5}
                onEnded={playNext}
                onClickNext={playNext}
                showSkipControls
                onClickPrevious={() =>
                    setCurrentTrack((i) => (i - 1 + TRACKS.length) % TRACKS.length)
    }
/>
            <ul className="playlist">
                {TRACKS.map((track, index) => (
                    <li
                        key={track.src}
                        className={index === currentTrack ? "playlist-item active" : "playlist-item"}
                        onClick={() => playTrack(index)}
                    >
                        {track.title}
                    </li>
                ))}
            </ul>
        </div>
    </div>
    )
}

export default MusicPlayer;
