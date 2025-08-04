import './App.css'
import { useState, useEffect } from 'react';

const audioClips = [
  { key: 'Q', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3', desc: 'Heater 1' },
  { key: 'W', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3', desc: 'Heater 2' },
  { key: 'E', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3', desc: 'Heater 3' },
  { key: 'A', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3', desc: 'Heater 4' },
  { key: 'S', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3', desc: 'Heater 6' },
  { key: 'D', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3', desc: 'Dsc Oh' },
  { key: 'Z', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3', desc: 'Kick n Hat' },
  { key: 'X', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3', desc: 'RP4 Kick 1' },
  { key: 'C', src: 'https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3', desc: 'Cev H2' },
];

function App() {
  const [display, setDisplay] = useState('');
  const [isPowerOn, setIsPowerOn] = useState(true);
  const [volume, setVolume] = useState(1);

  const togglePower = () => {
    setIsPowerOn(prev => !prev);
  };

  const handleClick = (event) => {
    const audio = event.currentTarget.querySelector('audio');
    if (!isPowerOn) {
      setDisplay('Power is off');
      return;
    }
    if (audio) {
      const key = event.currentTarget.textContent.trim();
      const buttonId = `drum-pad-${key}`;
      const drumPad = document.getElementById(buttonId);

      if (drumPad) {
        drumPad.classList.remove('active');
        setTimeout(() => {
          drumPad.classList.add('active');
        }, 10);

        audio.currentTime = 0;
        audio.play();
        const clip = audioClips.find(c => c.key === key);
        if (clip) setDisplay(clip.desc);

        setTimeout(() => {
          drumPad.classList.remove('active');
        }, 100);
      }
    }
  };

  useEffect(() => {
    const keyTriggered = (event) => {
      if (!isPowerOn) {
        setDisplay('Power is off');
        return;
      }
      const key = event.key.toUpperCase();
      const clip = audioClips.find(clip => clip.key === key);
      if (clip) {
        const audio = document.getElementById(clip.key);
        const drumPad = document.getElementById(`drum-pad-${clip.key}`);
        if (audio && drumPad) {
          drumPad.classList.add('active');
          audio.currentTime = 0;
          audio.play();
          setDisplay(clip.desc);
          setTimeout(() => {
            drumPad.classList.remove('active');
          }, 100);
        }
      }
    };
    document.addEventListener('keydown', keyTriggered);
    return () => {
      document.removeEventListener('keydown', keyTriggered);
    };
  }, [isPowerOn]);

  const handleVolumeChange = (event) => {
    setVolume(parseFloat(event.target.value));
  };
  useEffect(() => {
    audioClips.forEach(clip => {
      const audio = document.getElementById(clip.key);
      if (audio) {
        audio.volume = volume
      }
    })
  }, [volume]);
  return (
    <div id='drum-machine' className="inner-container">
      <div className="pads-bank">
        
        {audioClips.map(clip => (
          <button className='drum-pad' id={`drum-pad-${clip.key}`} key={clip.key} onClick={handleClick}>
            {clip.key}
            <audio className='clip' id={clip.key} src={clip.src}></audio>
          </button>
        ))}
      </div>
      <div id='display'>
        {display}
        
        <div className={`power-btn ${isPowerOn ? 'on' : 'off'}`} onClick={togglePower}>
          <span className="power-switch"></span>

        </div>
        <div className="volume-btn">
          
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
          />
        </div>
      </div>
    </div>
  )
}

export default App
