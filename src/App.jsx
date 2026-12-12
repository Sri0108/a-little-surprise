import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  Camera,
  Check,
  Heart,
  HeartHandshake,
  Mail,
  Music2,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import { birthdayContent, birthdayCopy } from "./data/birthdayContent.js";
import ammaadiTrack from "./song/Ammaadi.mp3";

const assetUrl = (src) => {
  if (!src) return "";
  if (/^(https?:|data:)/i.test(src)) return src;
  if (src.startsWith(import.meta.env.BASE_URL)) return src;
  return `${import.meta.env.BASE_URL}${src.replace(/^\/+/, "")}`;
};

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds)) return "0:00";
  const wholeSeconds = Math.floor(seconds);
  return `${Math.floor(wholeSeconds / 60)}:${String(wholeSeconds % 60).padStart(2, "0")}`;
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay }}
    >
      {children}
    </motion.div>
  );
}

function PhotoFrame({ photo, index, className = "", onClick, label }) {
  const [failed, setFailed] = useState(false);
  const src = assetUrl(photo?.src);
  const available = src && !failed;

  return (
    <button
      className={`photo-frame ${className}`}
      onClick={available ? onClick : undefined}
      type="button"
      disabled={!available}
      aria-label={available ? `View photograph: ${photo.caption}` : label}
      aria-disabled={!available}
    >
      {available ? (
        <img
          src={src}
          alt={photo.alt || photo.caption || label}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="photo-empty" aria-hidden="true">
          <Camera size={24} strokeWidth={1.4} />
          <span>{label}</span>
          <span className="photo-empty-heart">♡</span>
        </span>
      )}
      <span className="photo-caption">{photo?.caption}</span>
      {available && <span className="photo-zoom">tap to remember</span>}
      {index === 0 && <span className="photo-tape" aria-hidden="true" />}
    </button>
  );
}

function FloatingHearts({ burst }) {
  return (
    <AnimatePresence>
      {burst && (
        <div className="heart-burst" aria-hidden="true">
          {Array.from({ length: 9 }, (_, index) => (
            <motion.span
              key={`${burst}-${index}`}
              initial={{ opacity: 0, y: 8, x: 0, scale: 0.55, rotate: -10 }}
              animate={{
                opacity: [0, 1, 0],
                y: -70 - ((index * 19) % 70),
                x: (index - 4) * 16,
                scale: [0.55, 1, 0.75],
                rotate: (index % 2 ? 1 : -1) * (12 + index * 3),
              }}
              transition={{ duration: 1.35, delay: index * 0.035 }}
            >
              {index % 3 === 0 ? "♡" : "♥"}
            </motion.span>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

function EnvelopeIntro({ onEnter, onBurst }) {
  const [opened, setOpened] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="intro-screen"
      initial={{ opacity: 1 }}
      animate={leaving ? { opacity: 0, y: -20, pointerEvents: "none" } : { opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.65 }}
      onAnimationComplete={() => {
        if (leaving) onEnter();
      }}
      aria-label="Birthday surprise opening"
    >
      <div className="intro-sparkle sparkle-one">✳</div>
      <div className="intro-sparkle sparkle-two">♡</div>
      <p className="eyebrow">A LITTLE BIRTHDAY SURPRISE</p>
      <h1>
        Hey {birthdayContent.name}
        <span className="handwritten">...</span>
      </h1>
      <p className="intro-subtitle">Your girl has been planning something for you.</p>

      <div className="envelope-wrap">
        <div className={`envelope ${opened ? "is-open" : ""}`}>
          <div className="envelope-letter">
            <span>For my favourite person</span>
            <Heart size={20} fill="currentColor" />
          </div>
          <div className="envelope-flap" />
          {!opened && <span className="wax-seal">♡</span>}
        </div>
      </div>
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.button
            className="button button-primary intro-button"
            key="open"
            onClick={() => {
              setOpened(true);
              onBurst();
            }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            OPEN YOUR SURPRISE <Heart size={16} />
          </motion.button>
        ) : (
          <motion.div
            className="intro-reveal"
            key="note"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.25 }}
          >
            <span className="handwritten">{birthdayContent.introNote}</span>
            <button className="text-button" onClick={() => setLeaving(true)}>
              Come on in <ArrowDown size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <span className="intro-footnote">made with all my love, and a tiny bit of drama</span>
    </motion.section>
  );
}

function BirthdayHero({ onPhotoOpen }) {
  return (
    <section className="hero-section section-pad" id="home">
      <div className="hero-copy">
        <p className="eyebrow">A DAY FOR MY FAVOURITE PERSON</p>
        <h1>
          Happy Birthday,
          <br />
          <em>My Favourite Human!</em>
        </h1>
        <p className="hero-description">{birthdayCopy.hero}</p>
        <div className="hero-note">
          <span className="handwritten">December 14</span>
          <span className="note-heart">♡</span>
        </div>
        <a className="text-button hero-link" href="#little-collection">
          Come see what I made <ArrowDown size={16} />
        </a>
      </div>
      <Reveal className="hero-art">
        <div className="hero-sticker sticker-top">birthday boy</div>
        <PhotoFrame
          photo={birthdayContent.heroPhoto}
          label="A portrait of my favourite human"
          className="hero-photo"
          onClick={() => onPhotoOpen(birthdayContent.heroPhoto)}
        />
        <div className="hero-sticker sticker-bottom">
          <Heart size={14} fill="currentColor" /> loved beyond words
        </div>
        <span className="hero-flower" aria-hidden="true">✿</span>
      </Reveal>
      <span className="hero-index">01 <span /> 12</span>
    </section>
  );
}

function PhotoGallery({ onPhotoOpen }) {
  return (
    <section className="section-pad gallery-section" id="little-collection">
      <Reveal className="section-heading">
        <p className="eyebrow">A LITTLE COLLECTION OF YOU</p>
        <h2>My camera roll&apos;s <em>favourite subject.</em></h2>
        <p>Twelve little pieces of my favourite person, gathered in one place.</p>
      </Reveal>
      <div className="gallery-grid">
        {birthdayContent.gallery.map((photo, index) => (
          <Reveal className={`gallery-item gallery-item-${index + 1}`} key={`${photo.caption}-${index}`} delay={index * 0.045}>
            <PhotoFrame
              photo={photo}
              index={index}
              label={`A favourite photo: ${photo.caption}`}
              onClick={() => onPhotoOpen(photo)}
            />
          </Reveal>
        ))}
        <span className="gallery-scribble handwritten">a face worth keeping ♡</span>
      </div>
    </section>
  );
}

function CutiepieGame({ onBurst }) {
  const [attempts, setAttempts] = useState(0);
  const [accepted, setAccepted] = useState(false);
  const [position, setPosition] = useState(null);
  const [wiggling, setWiggling] = useState(false);
  const gameArea = useRef(null);
  const noButton = useRef(null);

  const dodge = (countAttempt = true) => {
    if (!gameArea.current || !noButton.current) return;
    const area = gameArea.current.getBoundingClientRect();
    const button = noButton.current.getBoundingClientRect();
    const maxX = Math.max(0, area.width - button.width);
    const maxY = Math.max(0, area.height - button.height);
    setPosition({
      x: Math.round(Math.random() * maxX),
      y: Math.round(Math.random() * maxY),
    });
    const shouldWiggle = Math.random() < 0.45;
    setWiggling(shouldWiggle);
    if (shouldWiggle) window.setTimeout(() => setWiggling(false), 400);
    if (countAttempt) setAttempts((count) => count + 1);
  };

  return (
    <section className="section-pad game-section" id="cutiepie">
      <Reveal className="game-card">
        <span className="card-kicker">A VERY IMPORTANT QUESTION</span>
        <div className="game-icon"><HeartHandshake size={27} /></div>
        <p className="eyebrow">EXCUSE ME, HUSBAND...</p>
        <h2>Am I your <em>cutiepie?</em> <span>🥺</span></h2>
        <p className="game-subtext">Think carefully. Your wife is watching.</p>
        <div className="answer-zone" ref={gameArea}>
          <button
            className="button button-primary yes-button"
            onClick={() => {
              setAccepted(true);
              onBurst();
            }}
          >
            YES, OBVIOUSLY! <Heart size={16} fill="currentColor" />
          </button>
          <button
            ref={noButton}
            className={`button button-quiet no-button${position ? " no-button-dodging" : ""}${wiggling ? " no-button-wiggle" : ""}`}
            style={position ? { "--no-x": `${position.x}px`, "--no-y": `${position.y}px` } : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") dodge();
            }}
            onPointerDown={(event) => {
              if (event.pointerType === "touch") window.setTimeout(() => dodge(false), 220);
            }}
            onClick={() => setAttempts((count) => count + 1)}
            aria-label="No, but this is still a safe answer"
          >
            NO 😏
          </button>
        </div>
        <AnimatePresence mode="wait">
          {accepted ? (
            <motion.p className="game-response handwritten" key="yes" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Correct! You are officially the luckiest husband because you have ME. 😌💕
            </motion.p>
          ) : attempts > 0 ? (
            <motion.p className="game-response" key={attempts} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}>
              {birthdayContent.teasingMessages[(attempts - 1) % birthdayContent.teasingMessages.length]}
            </motion.p>
          ) : (
            <p className="game-response game-response-hint">No pressure. (There is a little pressure.)</p>
          )}
        </AnimatePresence>
        <span className="game-doodle" aria-hidden="true">♡</span>
      </Reveal>
    </section>
  );
}

function BengaluruMemory({ onPhotoOpen }) {
  return (
    <section className="section-pad memory-section" id="december-memory">
      <Reveal className="memory-card">
        <div className="memory-topline">
          <span className="eyebrow">FROM THE LITTLE ARCHIVE</span>
          <span className="stamp">BENGALURU<br />14 DEC</span>
        </div>
        <div className="memory-content">
          <div className="memory-copy">
            <span className="memory-date handwritten">December 14, last year ♡</span>
            <h2>One little trip.<br /><em>A forever memory.</em></h2>
            <div className="memory-letter">
              {birthdayCopy.memory.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <span className="handwritten memory-signoff">I&apos;d choose it all over again.</span>
          </div>
          <div className="memory-photos">
            {birthdayContent.decemberPhotos.map((photo, index) => (
              <PhotoFrame
                photo={photo}
                index={index}
                key={`${photo.caption}-${index}`}
                className={`memory-photo memory-photo-${index + 1}`}
                label={`A memory from our Bengaluru birthday trip: ${photo.caption}`}
                onClick={() => onPhotoOpen(photo)}
              />
            ))}
            <span className="memory-film-label">BENGALURU • 12.14</span>
          </div>
        </div>
        <span className="memory-bottom-note handwritten">some days stay with you ♡</span>
      </Reveal>
    </section>
  );
}

const loveResponse = (value) => {
  if (value === 100) return birthdayContent.loveMeterResponses[4];
  if (value >= 75) return birthdayContent.loveMeterResponses[3];
  if (value >= 50) return birthdayContent.loveMeterResponses[2];
  if (value >= 20) return birthdayContent.loveMeterResponses[1];
  return birthdayContent.loveMeterResponses[0];
};

function LoveMeter({ onBurst }) {
  const [value, setValue] = useState(75);
  const [upgraded, setUpgraded] = useState(false);
  return (
    <section className="section-pad meter-section" id="love-meter">
      <Reveal className="meter-card">
        <div className="meter-decoration" aria-hidden="true">♥</div>
        <p className="eyebrow">OKAY, SERIOUS QUESTION...</p>
        <h2>How much do you<br /><em>love your wife?</em></h2>
        <div className="meter-reading">
          <span className="meter-heart" aria-hidden="true">♡</span>
          <span className="meter-value">{value}<small>%</small></span>
        </div>
        <label className="sr-only" htmlFor="love-range">How much do you love your wife? {value} percent</label>
        <input
          id="love-range"
          className="love-range"
          type="range"
          min="0"
          max="100"
          value={value}
          style={{ "--range-progress": `${value}%` }}
          onChange={(event) => {
            setValue(Number(event.target.value));
            setUpgraded(false);
          }}
        />
        <div className="range-labels"><span>just a little</span><span>all the way</span></div>
        <AnimatePresence mode="wait">
          <motion.p
            className="meter-response"
            key={value === 100 ? "max" : Math.floor(value / 10)}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {loveResponse(value)}
          </motion.p>
        </AnimatePresence>
        {value === 100 && (
          <motion.div className="forever-offer" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
            <Sparkles size={16} />
            <strong>LOVE METER OVERLOADED.</strong>
            <span>Please upgrade your subscription to FOREVER.</span>
            <button
              className="button button-primary"
              onClick={() => {
                setUpgraded(true);
                onBurst();
              }}
            >
              {upgraded ? <><Check size={16} /> FOREVER, IT IS</> : <>UPGRADE TO FOREVER <Heart size={15} /></>}
            </button>
            {upgraded && (
              <p className="upgrade-note">
                Lifetime subscription activated. Includes unlimited hugs, kisses, love, random drama and your wife forever. Cancellation is not available. 😂
              </p>
            )}
          </motion.div>
        )}
      </Reveal>
    </section>
  );
}

function KissDelivery() {
  const [kisses, setKisses] = useState([]);
  const [counter, setCounter] = useState(0);
  const sendKiss = () => {
    const id = Date.now() + Math.random();
    const message = birthdayContent.kissMessages[counter % birthdayContent.kissMessages.length];
    setKisses((items) => [...items.slice(-5), { id, message }]);
    setCounter((count) => count + 1);
    window.setTimeout(() => setKisses((items) => items.filter((item) => item.id !== id)), 1800);
  };
  return (
    <section className="section-pad kiss-section" id="kiss-delivery">
      <Reveal className="kiss-card">
        <div className="kiss-orbit" aria-hidden="true"><span>♡</span><span>♥</span><span>♡</span></div>
        <p className="eyebrow">EXPRESS DELIVERY, FROM YOUR GIRL</p>
        <h2>Since I can&apos;t kiss you <em>today...</em></h2>
        <p className="kiss-caption">I found a way to send a few anyway.</p>
        <button className="button button-primary kiss-button" onClick={sendKiss}>
          SEND ME A KISS <span aria-hidden="true">💋</span>
        </button>
        <div className="kiss-result" aria-live="polite">
          <AnimatePresence>
            {kisses.map((kiss) => (
              <motion.span
                key={kiss.id}
                className="kiss-float"
                initial={{ opacity: 0, y: 22, scale: 0.8 }}
                animate={{ opacity: 1, y: -35, scale: 1 }}
                exit={{ opacity: 0, y: -92 }}
                transition={{ duration: 1.55 }}
              >
                <span>♥</span> {kiss.message}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}

function SongDedication() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");
  const progress = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  const togglePlayback = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }

    setError("");
    try {
      await audio.play();
    } catch (playbackError) {
      console.error("Could not play Ammaadi.", playbackError);
      setIsPlaying(false);
      setError("This song couldn't be played. Please try again.");
    }
  };

  return (
    <section className="section-pad song-section" id="song-dedication">
      <Reveal className="song-content">
        <p className="eyebrow">A LITTLE SONG, A LOT OF YOU ♡</p>
        <h2>Every time this <em>song plays...</em></h2>
        <p className="song-dedication-copy">
          I don&apos;t know how you managed to do it, Kanna, but somehow this song always takes me back to you.
          No matter when or where I hear it, a little part of my heart starts thinking about you.
        </p>
        <div className="song-player">
          <audio
            ref={audioRef}
            src={ammaadiTrack}
            preload="metadata"
            hidden
            aria-hidden="true"
            onLoadedMetadata={(event) => {
              const { duration: audioDuration } = event.currentTarget;
              setDuration(Number.isFinite(audioDuration) ? audioDuration : 0);
            }}
            onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={(event) => {
              setIsPlaying(false);
              setCurrentTime(event.currentTarget.duration);
            }}
            onError={() => {
              setIsPlaying(false);
              setError("This song couldn't be loaded. Please try again later.");
            }}
          />
          <div className="song-player-row">
            <span className={`song-record ${isPlaying ? "song-record-playing" : ""}`} aria-hidden="true">
              <span />
            </span>
            <div className="song-track-info">
              <Music2 size={14} aria-hidden="true" />
              <span className="song-track-title">Ammaadi</span>
            </div>
            <button
              className="song-play-button"
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Pause Ammaadi" : "Play Ammaadi"}
              aria-pressed={isPlaying}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
          <div className="song-timeline">
            <div
              className="song-progress"
              role="progressbar"
              aria-label="Song progress"
              aria-valuemin={0}
              aria-valuemax={duration || 1}
              aria-valuenow={Math.min(currentTime, duration || 1)}
            >
              <span className="song-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="song-times" aria-live="off">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
          {error && <p className="song-error" role="alert">{error}</p>}
        </div>
        <p className="song-closing handwritten">This one&apos;s always going to remind me of you. ♡</p>
      </Reveal>
    </section>
  );
}

function HandwrittenLetter() {
  const [opened, setOpened] = useState(false);
  const paragraphs = birthdayContent.letter.split("\n\n");
  return (
    <section className="section-pad letter-section" id="letter">
      <Reveal className="letter-wrap">
        <div className="letter-heading">
          <span className="eyebrow">THE PART I REALLY WANT YOU TO READ</span>
          <h2>A little letter <em>from your girl.</em></h2>
        </div>
        <button
          className={`letter-paper ${opened ? "letter-open" : ""}`}
          onClick={() => setOpened((value) => !value)}
          aria-expanded={opened}
          aria-label={opened ? "Fold the letter" : "Open the handwritten letter"}
        >
          <span className="letter-ribbon" aria-hidden="true">♡</span>
          {!opened ? (
            <span className="letter-closed">
              <Mail size={28} strokeWidth={1.3} />
              <span className="handwritten">a note for you</span>
              <span className="letter-open-hint">tap to unfold</span>
            </span>
          ) : (
            <motion.span className="letter-content" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {paragraphs.map((paragraph, index) => (
                <span className={`letter-paragraph ${index === 0 ? "letter-salutation" : ""}`} key={`${paragraph}-${index}`}>
                  {paragraph}
                </span>
              ))}
            </motion.span>
          )}
          <span className="letter-stamp" aria-hidden="true">♥</span>
        </button>
        <p className="letter-hint">A little note to keep, for whenever you miss me.</p>
      </Reveal>
    </section>
  );
}

function FinalSurprise({ onBurst }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <section className="section-pad final-section" id="last-surprise">
      <Reveal className="final-card">
        <div className="final-decoration" aria-hidden="true">✿</div>
        <p className="eyebrow">ONE LAST THING, BIRTHDAY BOY...</p>
        <h2>For the days when<br /><em>you need a little reminder.</em></h2>
        {!revealed ? (
          <button
            className="button button-primary"
            onClick={() => {
              setRevealed(true);
              onBurst();
            }}
          >
            OPEN YOUR LAST SURPRISE <Heart size={16} />
          </button>
        ) : (
          <motion.div
            className="final-message"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {birthdayCopy.final.split("\n\n").map((paragraph, paragraphIndex, allParagraphs) => (
              <p className={paragraphIndex === allParagraphs.length - 1 ? "final-signoff" : undefined} key={paragraph}>
                {paragraph.split(/(ME\. YOUR VAGULU\.|No refunds\. No exchanges\.|Lifetime subscription\.|My laddduuuu!)/g).map((part, index) => (
                  ["ME. YOUR VAGULU.", "No refunds. No exchanges.", "Lifetime subscription.", "My laddduuuu!"].includes(part)
                    ? <strong className="final-emphasis" key={index}>{part}</strong>
                    : part
                ))}
              </p>
            ))}
          </motion.div>
        )}
      </Reveal>
      {revealed && <div className="confetti" aria-hidden="true">{Array.from({ length: 32 }, (_, index) => <i key={index} style={{ "--confetti-delay": `${index * 22}ms`, "--confetti-left": `${(index * 37 + 13) % 100}%`, "--confetti-hue": `${(index * 19 + 330) % 360}` }} />)}</div>}
    </section>
  );
}

function SecretHeart({ onFound }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="secret-heart" onClick={() => setOpen(true)} aria-label="A tiny secret">
        <Heart size={13} fill="currentColor" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div className="secret-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.div
              className="secret-note"
              role="dialog"
              aria-modal="true"
              aria-label="A secret note"
              initial={{ scale: 0.92, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="icon-button secret-close" onClick={() => setOpen(false)} aria-label="Close secret"><X size={19} /></button>
              <span className="secret-doodle">♡</span>
              <p className="eyebrow">PSST... I HAVE A SECRET.</p>
              <p className="handwritten">If I had to choose my favourite person in every lifetime, I&apos;d still find you.</p>
              <p className="secret-last">Now come here and give me a hug. ♡</p>
              <button
                className="text-button"
                onClick={() => {
                  setOpen(false);
                  onFound();
                }}
              >
                hug received <Heart size={15} fill="currentColor" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PhotoViewer({ photo, onClose }) {
  useEffect(() => {
    if (!photo) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [photo, onClose]);
  if (!photo?.src) return null;
  return (
    <motion.div className="viewer-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="viewer-card"
        role="dialog"
        aria-modal="true"
        aria-label={photo.caption || "Photograph"}
        initial={{ scale: 0.94, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="icon-button viewer-close" onClick={onClose} aria-label="Close photograph"><X size={20} /></button>
        <img src={assetUrl(photo.src)} alt={photo.alt || photo.caption || "A favourite memory"} />
        <p className="handwritten">{photo.caption}</p>
      </motion.div>
    </motion.div>
  );
}

function App() {
  const [entered, setEntered] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [heartBurst, setHeartBurst] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25, mass: 0.3 });

  const burst = () => setHeartBurst((count) => count + 1);

  return (
    <div className="site-shell">
      <div className="grain" aria-hidden="true" />
      {!entered && <EnvelopeIntro onEnter={() => setEntered(true)} onBurst={burst} />}
      {entered && (
        <>
          <motion.div className="scroll-progress" style={{ scaleX: progress }} />
          <header className="site-header">
            <a className="brand" href="#home" aria-label="Back to the beginning">
              <span className="brand-heart">♡</span>
              <span>a little love for {birthdayContent.name}</span>
            </a>
            <a className="header-date" href="#last-surprise">{birthdayContent.birthday} <Heart size={13} /></a>
          </header>
          <main>
            <BirthdayHero onPhotoOpen={setPhoto} />
            <PhotoGallery onPhotoOpen={setPhoto} />
            <CutiepieGame onBurst={burst} />
            <BengaluruMemory onPhotoOpen={setPhoto} />
            <LoveMeter onBurst={burst} />
            <KissDelivery />
            <SongDedication />
            <HandwrittenLetter />
            <FinalSurprise onBurst={burst} />
          </main>
          <footer className="site-footer">
            <span className="handwritten">made with love, just for you</span>
            <Heart size={14} fill="currentColor" />
            <span>from your girl</span>
            <SecretHeart onFound={burst} />
          </footer>
          <a className="back-top" href="#home" aria-label="Back to top">
            <ArrowUp size={17} />
          </a>
          <AnimatePresence>
            {photo && <PhotoViewer photo={photo} onClose={() => setPhoto(null)} />}
          </AnimatePresence>
        </>
      )}
      <FloatingHearts burst={heartBurst} />
      {!reduceMotion && <span className="page-heart page-heart-one" aria-hidden="true">♡</span>}
    </div>
  );
}

export default App;
