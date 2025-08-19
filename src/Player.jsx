import React, { useState, useEffect, useRef } from "react";
import { FaRandom, FaRedo } from "react-icons/fa"; // shuffle + repeat icons

const songsData = [
  { songName: "Jind Mahi", filePath: "/songs/1.mp3", coverPath: "/covers/1.jpg" },
  { songName: "Apna Bana Le", filePath: "/songs/2.mp3", coverPath: "/covers/2.jpg" },
  { songName: "Pyar De Pyar Le", filePath: "/songs/3.mp3", coverPath: "/covers/3.jpg" },
  { songName: "Wallian", filePath: "/songs/4.mp3", coverPath: "/covers/4.jpg" },
  { songName: "Nain Ta Heere", filePath: "/songs/5.mp3", coverPath: "/covers/5.jpg" },
  { songName: "Tu Hi Ah", filePath: "/songs/6.mp3", coverPath: "/covers/6.jpg" },
  { songName: "Meri Maa", filePath: "/songs/7.mp3", coverPath: "/covers/7.jpg" }
];

export default function Player() {
  const [songs] = useState(songsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [query, setQuery] = useState("");
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);

  const audioRef = useRef(new Audio(songs[0].filePath));

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const loadSong = (index) => {
    audioRef.current.src = songs[index].filePath;
    audioRef.current.play();
    setCurrentIndex(index);
    setIsPlaying(true);
  };

  const nextSong = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * songs.length);
      loadSong(randomIndex);
    } else {
      loadSong((currentIndex + 1) % songs.length);
    }
  };

  const prevSong = () => {
    loadSong((currentIndex - 1 + songs.length) % songs.length);
  };

  useEffect(() => {
    const audio = audioRef.current;
    const updateProgress = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    // handle end
    const handleEnd = () => {
      if (isRepeat) {
        loadSong(currentIndex); // repeat current
      } else {
        nextSong();
      }
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", handleEnd);

    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", handleEnd);
    };
  }, [currentIndex, isRepeat, isShuffle]);

  const filteredSongs = songs.filter((s) =>
    s.songName.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center mt-8">
      <div className="w-3/4 bg-black bg-opacity-70 rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Best of NCS</h2>
        <input
          type="text"
          placeholder="Search songs..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-2 rounded-xl text-black mb-4 outline-none"
        />
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {filteredSongs.map((song, i) => (
            <div
              key={i}
              className={`flex items-center justify-between bg-white text-black p-2 rounded-xl ${
                i === currentIndex ? "ring-2 ring-green-500" : ""
              }`}
            >
              <div className="flex items-center">
                <img
                  src={song.coverPath}
                  alt={song.songName}
                  className="w-12 h-12 rounded-full mr-3"
                />
                <span>{song.songName}</span>
              </div>
              <button
                onClick={() => loadSong(i)}
                className="text-xl text-gray-700 hover:text-black"
              >
                {i === currentIndex && isPlaying ? "⏸" : "▶️"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="w-full fixed bottom-0 bg-black p-4 flex flex-col items-center">
        <input type="range" min="0" max="100" value={progress} readOnly className="w-3/4 mb-3" />
        <div className="flex items-center space-x-6">
          {/* Shuffle */}
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            className={`text-2xl ${isShuffle ? "text-green-400" : "text-white"}`}
          >
            <FaRandom />
          </button>

          {/* Previous */}
          <button onClick={prevSong} className="text-3xl">⏮</button>

          {/* Play / Pause */}
          <button onClick={togglePlay} className="text-4xl bg-green-500 px-4 py-2 rounded-full">
            {isPlaying ? "⏸" : "▶️"}
          </button>

          {/* Next */}
          <button onClick={nextSong} className="text-3xl">⏭</button>

          {/* Repeat */}
          <button
            onClick={() => setIsRepeat(!isRepeat)}
            className={`text-2xl ${isRepeat ? "text-green-400" : "text-white"}`}
          >
            <FaRedo />
          </button>
        </div>
        <p className="mt-2">{songs[currentIndex].songName}</p>
      </div>
    </div>
  );
}
