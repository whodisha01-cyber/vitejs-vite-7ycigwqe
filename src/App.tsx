import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

export default function App() {
  const [page, setPage] = useState<number>(1);
  const [kisses, setKisses] = useState<number>(0);
  const [giftOpen, setGiftOpen] = useState<boolean>(false);
  const [roseGiven, setRoseGiven] = useState<boolean>(false);
  const [candleBlown, setCandleBlown] = useState<boolean>(false);
  const [cakeCut, setCakeCut] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(4);
  const [showKnife, setShowKnife] = useState<boolean>(false);

  // 🎵 Super Romantic Background Music
  const [audio] = useState<HTMLAudioElement>(new Audio('https://assets.mixkit.co/music/preview/mixkit-love-is-all-around-1135.mp3')); 

  const startSurprise = () => {
    audio.loop = true;
    audio.play().catch(e => console.log("Audio play blocked:", e));
    setPage(2);
  };

  // Continuous Confetti Shower for the Final Page
  useEffect(() => {
    if (page === 4) {
      const end = Date.now() + (10 * 1000); 
      const interval = setInterval(() => {
        if (Date.now() > end) return clearInterval(interval);
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, zIndex: 9999 });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, zIndex: 9999 });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [page]);

  // Countdown timer for blowing candle
  useEffect(() => {
    if (page === 3 && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (page === 3 && countdown === 0) {
      setCandleBlown(true);
      triggerExplosion();
    }
  }, [page, countdown]);

  const triggerExplosion = () => {
    confetti({ particleCount: 150, spread: 85, origin: { y: 0.6 }, zIndex: 9999 });
  };

  // 💋 Real Kiss Emojis Blast Function
  const sendKisses = () => {
    setKisses(kisses + 1);
    try {
      const kissShape = confetti.shapeFromText({ text: '💋', scalar: 2 });
      const heartShape = confetti.shapeFromText({ text: '❤️', scalar: 2 });
      confetti({
        shapes: [kissShape, heartShape],
        particleCount: 20,
        spread: 90,
        origin: { y: 0.65 },
        zIndex: 9999,
        scalar: 2
      });
    } catch (e) {
      confetti({ particleCount: 25, spread: 80, colors: ['#FF477E', '#FF0000'], zIndex: 9999 });
    }
  };

  // 🌹 Rose Blast Function
  const handleRoseClick = () => {
    setRoseGiven(true);
    try {
      const roseShape = confetti.shapeFromText({ text: '🌹', scalar: 2.5 });
      const heartShape = confetti.shapeFromText({ text: '💖', scalar: 2 });
      confetti({
        shapes: [roseShape, heartShape],
        particleCount: 35,
        spread: 100,
        origin: { y: 0.6 },
        zIndex: 9999,
        scalar: 2
      });
    } catch (e) {
      confetti({ particleCount: 30, spread: 90, colors: ['#FF0000', '#FF477E'], zIndex: 9999 });
    }
  };

  // 🔪 Knife Slicing Animation Handler
  const handleCutCake = () => {
    setShowKnife(true);
    setTimeout(() => {
      setCakeCut(true);
      triggerExplosion();
      setTimeout(() => {
        setPage(4);
      }, 2200);
    }, 800);
  };

  return (
    <div style={styles.bodyWrapper}>
      {/* Background Floating Hearts */}
      <div className="hearts-background">
        <div className="heart-bubble">❤️</div>
        <div className="heart-bubble">💖</div>
        <div className="heart-bubble">💋</div>
        <div className="heart-bubble">💝</div>
      </div>

      <div style={styles.mobileContainer}>
        
        {/* PAGE 1: Welcome & Photo PopUp */}
        {page === 1 && (
          <div style={styles.page} className="fade-in">
            <div className="polaroid-frame">
              <img 
                src="https://lh3.googleusercontent.com/d/1wFjtuVbutJ7PCTWm3Jp6TVrtU4MpYD_9" 
                alt="Ananya" 
                style={styles.image} 
                onError={(e: any) => { e.target.src = 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500' }}
              />
              <div style={styles.polaroidText}>The Birthday Girl ✨</div>
            </div>
            <h1 style={styles.title}>Happy Birthday <br/><span style={styles.nameHighlight}>Ananya</span></h1>
            <p style={styles.subTextNote}>A special romantic interactive surprise curated just for you... 💖</p>
            <button style={styles.button} onClick={startSurprise} className="heartbeat">
              Open Surprise 🎁
            </button>
          </div>
        )}

        {/* PAGE 2: Kisses, Rose & Secret Love Gift */}
        {page === 2 && (
          <div style={styles.page} className="fade-in">
            <h2 style={styles.sectionHeading}>Some virtual love before the cake... 😉</h2>
            
            {/* Kisses Box */}
            <div style={styles.interactionBox}>
              <button style={styles.kissButton} onClick={sendKisses}>
                Tap for Kisses 💋
              </button>
              <p style={styles.counterText}>Kisses Sent: <span style={{fontSize: '1.4rem', fontWeight: 'bold', color: '#FF477E'}}>{kisses}</span></p>
            </div>

            {/* NEW: Rose For My Rose Box */}
            <div style={styles.roseBox} onClick={handleRoseClick}>
              {!roseGiven ? (
                <div style={{cursor: 'pointer'}}>
                  <span style={{fontSize: '2.5rem', display: 'block', animation: 'bounce 1.5s infinite'}}>🌹</span>
                  <p style={styles.roseHint}>Tap to claim your flower!</p>
                </div>
              ) : (
                <div className="pop-up-gift">
                  <h4 style={{margin: '0 0 4px 0', color: '#D00000', fontSize: '1.1rem'}}>A Rose for my Rose 🌹❤️</h4>
                  <p style={{margin: 0, fontSize: '0.8rem', fontWeight: 600, color: '#5C0620', lineHeight: '1.4'}}>
                    Because no flower in the entire world is as beautiful, pure, and special as you! 💖
                  </p>
                </div>
              )}
            </div>

            {/* Coupon Box */}
            <div style={styles.giftBox} onClick={() => setGiftOpen(!giftOpen)}>
              {!giftOpen ? (
                <div style={{cursor: 'pointer'}}>
                  <span style={{fontSize: '2.5rem'}}>🎁</span>
                  <p style={styles.giftHint}>Tap to unwrap your secret gift card!</p>
                </div>
              ) : (
                <div className="pop-up-gift">
                  <h3 style={{margin: '0 0 5px 0', color: '#FF477E', fontSize: '1.2rem'}}>🎟️ Love Coupon</h3>
                  <p style={{margin: 0, fontSize: '0.85rem', fontWeight: 600, color: '#5C0620'}}>Valid for: One Infinite Hug & Lifetime of Pampering! ❤️</p>
                </div>
              )}
            </div>

            <button style={styles.nextButton} onClick={() => setPage(3)}>
              Next: Cut the Cake! 🎂
            </button>
          </div>
        )}

        {/* PAGE 3: Custom Cake Splitting & Blowing Candle */}
        {page === 3 && (
          <div style={styles.page} className="fade-in">
            {!candleBlown ? (
              <h2 style={styles.subtext}>Blow the candle & make a wish within <br/><span style={styles.timerNum}>{countdown}s</span>... 🕯️</h2>
            ) : (
              <h2 style={styles.subtext}>Yay! Now tap the button to slice the cake! 🔪</h2>
            )}

            <div style={styles.cakeWrapper}>
              {/* Animated Moving Knife */}
              {showKnife && <div className="animated-knife">🔪</div>}
              
              {!candleBlown && <div className="flame">🔥</div>}
              <div style={styles.candle}></div>
              
              {/* Splitting Cake Graphics */}
              <div className="cake-display">
                <div className={`cake-half left ${cakeCut ? 'split-left' : ''}`}>
                  <div className="cake-layer layer-top"></div>
                  <div className="cake-layer layer-middle"></div>
                  <div className="cake-layer layer-bottom"></div>
                </div>
                <div className={`cake-half right ${cakeCut ? 'split-right' : ''}`}>
                  <div className="cake-layer layer-top"></div>
                  <div className="cake-layer layer-middle"></div>
                  <div className="cake-layer layer-bottom"></div>
                </div>
              </div>
            </div>

            {candleBlown && (
              <button style={styles.knifeButton} onClick={handleCutCake} disabled={showKnife}>
                {cakeCut ? 'Successfully Cut! 🥳' : showKnife ? 'Slicing... 🔪' : 'Cut the Cake 🔪'}
              </button>
            )}
          </div>
        )}

        {/* PAGE 4: Grand Finale */}
        {page === 4 && (
          <div style={styles.page} className="fade-in" style={{...styles.page, padding: '15px'}}>
            <div className="bouncing-emojis">🎉 🥳 👑 💖 🥂</div>
            {/* Font size optimized from 4rem to 2.8rem so it fits perfectly */}
            <h1 style={styles.finalTitle}>Happy Birthday <br/>Ananya! 🎉</h1>
            
            <div style={styles.loveCard} className="pulse-card">
              <h2 style={styles.loveText}>I love you madam ji ❤️✨👑</h2>
              <p style={styles.miniLetter}>
                May this year bring you endless laughter, beautiful moments, and all the success in the world. Thank you for being the most amazing person. Stay crazy, stay blessed! 🍰🥂
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Advanced Layout and Micro-Animations CSS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Poppins:wght@400;600&display=swap');
        
        /* 🚨 GLOBAL FORCE RESET: Prevents default styles from breaking center alignment */
        * {
          box-sizing: border-box !important;
        }

        html, body, #root {
          margin: 0 !important;
          padding: 0 !important;
          width: 100vw !important;
          height: 100vh !important;
          max-width: 100vw !important;
          min-width: 100vw !important;
          overflow: hidden !important;
          background-color: #F7CAD0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        }

        .fade-in { animation: fadeIn 0.6s ease-out forwards; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

        .polaroid-frame {
          background-color: #FFF; padding: 12px 12px 22px 12px; border-radius: 8px;
          box-shadow: 0 10px 25px rgba(92, 6, 32, 0.15); transform: rotate(-3deg);
          margin-bottom: 15px; animation: popUp 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        @keyframes popUp { 0% { transform: scale(0) rotate(-15deg); opacity: 0; } 100% { transform: scale(1) rotate(-3deg); opacity: 1; } }

        .hearts-background { position: absolute; width: 100vw; height: 100vh; top: 0; left: 0; overflow: hidden; pointer-events: none; z-index: 0; }
        .heart-bubble { position: absolute; bottom: -10%; font-size: 1.6rem; animation: floatUp 6s infinite linear; opacity: 0.5; }
        .heart-bubble:nth-child(1) { left: 8%; animation-duration: 5s; }
        .heart-bubble:nth-child(2) { left: 28%; animation-duration: 7s; animation-delay: 1.5s; }
        .heart-bubble:nth-child(3) { left: 72%; animation-duration: 6s; animation-delay: 0.5s; }
        .heart-bubble:nth-child(4) { left: 88%; animation-duration: 7.5s; animation-delay: 2.5s; }
        @keyframes floatUp { 0% { transform: translateY(0) scale(0.6); opacity: 0; } 50% { opacity: 0.6; } 100% { transform: translateY(-110vh) scale(1.3); opacity: 0; } }

        .flame { font-size: 1.8rem; animation: flicker 0.2s infinite alternate; position: absolute; top: -33px; left: 50%; transform: translateX(-50%); z-index: 5; }
        @keyframes flicker { 0% { transform: translateX(-50%) scale(1) rotate(-3deg); } 100% { transform: translateX(-50%) scale(1.1) rotate(3deg); } }

        .cake-display { display: flex; width: 180px; height: 100px; justify-content: center; align-items: flex-end; position: relative; }
        .cake-half { width: 90px; height: 100px; display: flex; flex-direction: column; justify-content: flex-end; transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275); overflow: hidden; }
        .cake-half.left { border-radius: 10px 0 0 10px; }
        .cake-half.right { border-radius: 0 10px 10px 0; }
        
        .split-left { transform: translateX(-22px) rotate(-7deg); }
        .split-right { transform: translateX(22px) rotate(7deg); }

        .layer-top { height: 25px; background: #FF70A6; border-bottom: 3px dashed #FFF; }
        .layer-middle { height: 30px; background: #FF97B7; border-bottom: 3px dashed #FFF; }
        .layer-bottom { height: 35px; background: #FFB5A7; }

        .animated-knife { position: absolute; font-size: 2.5rem; top: -75px; left: 42%; z-index: 10; animation: sliceAction 0.8s ease-in forwards; }
        @keyframes sliceAction {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          40% { transform: translateY(85px) rotate(-15deg); opacity: 1; }
          100% { transform: translateY(140px) rotate(-35deg); opacity: 0; }
        }

        .bouncing-emojis { font-size: 2.2rem; animation: bounce 2s infinite; margin-bottom: 5px; }
        @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        .heartbeat { animation: beat 1.5s infinite; }
        @keyframes beat { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        .pulse-card { animation: cardPulse 3s infinite ease-in-out; }
        @keyframes cardPulse { 0%, 100% { box-shadow: 0 4px 15px rgba(255, 71, 126, 0.2); } 50% { box-shadow: 0 10px 25px rgba(255, 71, 126, 0.35); } }
        .pop-up-gift { animation: popGift 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); width: 100%; text-align: center; }
        @keyframes popGift { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      `}</style>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  bodyWrapper: {
    backgroundColor: '#F7CAD0', 
    height: '100vh',
    width: '100vw',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    left: 0,
    overflow: 'hidden'
  },
  mobileContainer: {
    width: '92%',
    maxWidth: '380px', 
    height: '88vh',    
    backgroundColor: '#FFE5EC', 
    borderRadius: '30px',
    boxShadow: '0px 20px 45px rgba(92, 6, 32, 0.22)',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: '"Poppins", sans-serif',
    color: '#5C0620', 
    border: '5px solid #FFF',
    zIndex: 2
  },
  page: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '15px',
    textAlign: 'center',
    width: '100%',
    overflowY: 'auto'
  },
  image: {
    width: '190px',
    height: '200px',
    objectFit: 'cover',
    borderRadius: '4px'
  },
  polaroidText: {
    fontFamily: '"Caveat", cursive',
    fontSize: '1.4rem',
    marginTop: '8px',
    color: '#FF477E'
  },
  title: {
    fontFamily: '"Caveat", cursive',
    fontSize: '2.8rem',
    color: '#5C0620',
    lineHeight: '1.1',
    margin: '8px 0 3px 0'
  },
  nameHighlight: {
    fontSize: '3.6rem',
    color: '#FF477E',
    textShadow: '2px 2px 0px #FFF'
  },
  subTextNote: {
    fontSize: '0.85rem',
    color: '#8A5A67',
    maxWidth: '260px',
    marginBottom: '20px',
    fontWeight: 500
  },
  button: {
    backgroundColor: '#FF477E',
    color: '#FFF',
    border: 'none',
    padding: '12px 35px',
    fontSize: '1rem',
    borderRadius: '30px',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: '0 6px 20px rgba(255, 71, 126, 0.4)',
  },
  sectionHeading: {
    fontSize: '1.3rem',
    color: '#5C0620',
    marginBottom: '15px',
    fontFamily: '"Caveat", cursive',
    letterSpacing: '0.5px'
  },
  interactionBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '12px 20px',
    borderRadius: '20px',
    width: '85%',
    boxShadow: '0 4px 15px rgba(0,0,0,0.03)',
    marginBottom: '12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  kissButton: {
    backgroundColor: '#FF477E',
    color: '#FFF',
    border: 'none',
    padding: '8px 22px',
    borderRadius: '20px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '0.95rem',
    boxShadow: '0 4px 10px rgba(255, 71, 126, 0.3)'
  },
  counterText: {
    margin: '6px 0 0 0',
    fontSize: '0.9rem',
    fontWeight: 500,
    color: '#5C0620'
  },
  roseBox: {
    backgroundColor: '#FFF',
    border: '2px dashed #FF0000',
    borderRadius: '20px',
    padding: '12px 15px',
    width: '85%',
    minHeight: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '12px',
    boxShadow: '0 5px 15px rgba(255, 0, 0, 0.05)',
    cursor: 'pointer'
  },
  roseHint: {
    margin: '3px 0 0 0',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#D00000'
  },
  giftBox: {
    backgroundColor: '#FFF',
    border: '2px dashed #FF70A6',
    borderRadius: '20px',
    padding: '12px 15px',
    width: '85%',
    minHeight: '80px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '20px',
    boxShadow: '0 5px 15px rgba(255, 112, 166, 0.08)',
    cursor: 'pointer'
  },
  giftHint: {
    margin: '3px 0 0 0',
    fontSize: '0.8rem',
    fontWeight: 600,
    color: '#8A5A67'
  },
  nextButton: {
    backgroundColor: '#5C0620',
    color: '#FFF',
    border: 'none',
    padding: '10px 25px',
    borderRadius: '25px',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer'
  },
  subtext: {
    fontSize: '1.2rem',
    fontWeight: '600',
    lineHeight: '1.4',
    color: '#5C0620',
    maxWidth: '280px'
  },
  timerNum: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#FF477E'
  },
  cakeWrapper: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    margin: '40px 0 30px 0',
    width: '100%',
    justifyContent: 'center'
  },
  candle: {
    width: '8px',
    height: '35px',
    backgroundColor: '#FFF',
    border: '2px solid #FF477E',
    borderRadius: '4px',
    position: 'absolute',
    top: '-33px',
    zIndex: 3
  },
  knifeButton: {
    backgroundColor: '#5C0620',
    color: '#FFF',
    border: 'none',
    padding: '11px 30px',
    fontSize: '1rem',
    borderRadius: '30px',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: '0 5px 15px rgba(92, 6, 32, 0.25)'
  },
  finalTitle: {
    fontFamily: '"Caveat", cursive',
    fontSize: '2.8rem', 
    color: '#FF477E',
    lineHeight: '1.1',
    textShadow: '1px 1px 0px #FFF',
    width: '100%',
    textAlign: 'center',
    wordWrap: 'break-word'
  },
  loveCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    padding: '18px',
    borderRadius: '24px',
    marginTop: '15px',
    border: '2px dashed #FF97B7',
    width: '90%',
    boxSizing: 'border-box'
  },
  loveText: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#5C0620',
    margin: '0 0 8px 0',
    fontFamily: '"Caveat", cursive'
  },
  miniLetter: {
    fontSize: '0.85rem',
    color: '#4A1525',
    lineHeight: '1.5',
    margin: 0,
    fontWeight: 500
  }
};