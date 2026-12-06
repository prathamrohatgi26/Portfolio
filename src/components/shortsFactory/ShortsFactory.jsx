import React from "react";
import "./shortsFactory.css";

const CHANNELS = [
  {
    name: "GTA 6 Lore & Clips",
    handle: "@gta6loreclips",
    blurb: "GTA 6 secrets, hidden locations, lore and \"what if\" takes, posted daily.",
    link: "https://www.youtube.com/channel/UCco6K4FxldFhtcl0EL4DWiw",
  },
  {
    name: "Ink of Kings",
    handle: "@inkofkings",
    blurb:
      "Big ideas from great books (The 48 Laws of Power, Tuesdays with Morrie) told through real stories of emperors, con men and legends.",
    link: "https://www.youtube.com/@inkofkings",
  },
];

const STEPS = [
  { icon: "bx bx-code-curly", title: "Script", text: "A JSON script: hook, scenes, highlights" },
  { icon: "bx bx-image", title: "Visuals", text: "Local AI images + credited official art" },
  { icon: "bx bx-microphone", title: "Voice", text: "Kokoro TTS voiceover" },
  { icon: "bx bx-captions", title: "Captions", text: "Whisper word timings, animated captions" },
  { icon: "bx bx-movie-play", title: "Edit", text: "ffmpeg camera moves, music, loudness" },
  { icon: "bx bxl-youtube", title: "Publish", text: "YouTube API upload & scheduling" },
];

const STATS = [
  { value: "$0", label: "per video, runs fully local" },
  { value: "4–5", label: "Shorts a day" },
  { value: "~1 min", label: "re-render after a script edit" },
];

const ShortsFactory = () => {
  return (
    <section className="shorts section" id="shorts-factory">
      <h2 className="section__title">Shorts Factory</h2>
      <span className="section__subtitle">An automated YouTube Shorts pipeline</span>

      <div className="shorts__container container">
        <p className="shorts__intro">
          A Python pipeline I built that turns a JSON script into a finished vertical Short:
          AI visuals, voiceover, word-by-word captions, camera moves, music and upload. It runs
          entirely on a MacBook, with no paid APIs, and powers two faceless channels.
        </p>

        <ol className="shorts__steps">
          {STEPS.map((s, i) => (
            <li className="shorts__step" key={s.title}>
              <i className={`${s.icon} shorts__step-icon`}></i>
              <span className="shorts__step-num">0{i + 1}</span>
              <h3 className="shorts__step-title">{s.title}</h3>
              <p className="shorts__step-text">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="shorts__stats">
          {STATS.map((s) => (
            <div className="shorts__stat" key={s.label}>
              <span className="shorts__stat-value">{s.value}</span>
              <span className="shorts__stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="shorts__channels">
          {CHANNELS.map((c) => (
            <a className="shorts__channel" href={c.link} target="_blank" rel="noreferrer" key={c.name}>
              <i className="bx bxl-youtube shorts__channel-icon"></i>
              <div>
                <h3 className="shorts__channel-name">{c.name}</h3>
                <span className="shorts__channel-handle">{c.handle}</span>
                <p className="shorts__channel-blurb">{c.blurb}</p>
              </div>
              <i className="bx bx-right-arrow-alt shorts__channel-arrow"></i>
            </a>
          ))}
        </div>

        <p className="shorts__tech">
          Python · ffmpeg · Z-Image-Turbo (MLX) · Kokoro TTS · Whisper · YouTube Data API
        </p>
      </div>
    </section>
  );
};

export default ShortsFactory;
