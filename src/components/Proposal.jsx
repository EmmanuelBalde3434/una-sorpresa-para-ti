import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

import FavoriteIcon from '@mui/icons-material/Favorite';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PlaceIcon from '@mui/icons-material/Place';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmailIcon from '@mui/icons-material/Email';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);
const randomFloat = (min, max) => Math.random() * (max - min) + min;

const Typewriter = ({ text, delay = 50 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);
  return <span>{currentText}</span>;
};

export default function Proposal() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [yesPressed, setYesPressed] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  useEffect(() => {
    const fetchProposal = async () => {
      const id = searchParams.get('id');
      if (id) {
        try {
          const docRef = doc(db, "sorpresas", id);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            const result = docSnap.data();
            if (!result.question) result.question = "¿Quieres ser mi San Valentín?";
            setData(result);
          } else {
            console.log("No se encontró la cita");
            navigate('/'); 
          }
        } catch (e) {
          console.error("Error recuperando cita:", e);
          navigate('/');
        }
      } else {
        navigate('/');
      }
    };
    fetchProposal();
  }, []);

  function drawHeart(ctx, x, y, size, color, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-size / 2, -size / 2, -size, size / 3, 0, size);
    ctx.bezierCurveTo(size, size / 3, size / 2, -size / 2, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  useEffect(() => {
    if (!envelopeOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let w, h;
    const resizeCanvas = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
      constructor() {
        this.x = Math.random() * w; this.y = h + Math.random() * 100;
        this.size = randomInt(5, 12); this.speed = randomFloat(0.5, 2); 
        this.rotation = randomFloat(0, Math.PI * 2); this.rotationSpeed = randomFloat(-0.02, 0.02);
        const colors = ['#fecdd3', '#fda4af', '#fb7185'];
        this.color = colors[randomInt(0, colors.length - 1)];
      }
      update() { this.y -= this.speed; this.rotation += this.rotationSpeed; if (this.y < -50) { this.y = h + 50; this.x = Math.random() * w; } }
      draw() { drawHeart(ctx, this.x, this.y, this.size, this.color, this.rotation); }
    }
    const particlesCount = 100;
    let particles = [];
    for (let i = 0; i < particlesCount; i++) particles.push(new Particle());
    const animate = () => { ctx.clearRect(0, 0, w, h); particles.forEach(p => { p.update(); p.draw(); }); animationFrameId = requestAnimationFrame(animate); };
    animate();
    return () => { window.removeEventListener('resize', resizeCanvas); cancelAnimationFrame(animationFrameId); };
  }, [envelopeOpen]);

  const handleAccept = () => {
    setYesPressed(true);
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#e11d48', '#fb7185'] });
  };

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100; const y = Math.random() * 200 - 100;
    setNoPosition({ x, y });
  };

  const goToMemories = () => {
    navigate(`/memories?id=${searchParams.get('id')}`);
  };

  if (!data) return null;

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden p-4">
      <AnimatePresence>
        {!envelopeOpen && (
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }} transition={{ duration: 0.8 }} className="z-50 cursor-pointer" onClick={() => setEnvelopeOpen(true)}>
            <motion.div whileHover={{ scale: 1.05, rotate: 2 }} whileTap={{ scale: 0.95 }} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }} className="relative w-80 h-52 bg-white rounded-lg shadow-2xl flex items-center justify-center border border-gray-100">
              <div className="absolute inset-0 border-4 border-rose-100 m-2 rounded pointer-events-none"></div>
              <div className="text-center">
                 <div className="w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-2 text-rose-400"><EmailIcon style={{ fontSize: 30 }} /></div>
                 <p className="font-serif text-gray-600 italic text-lg">Para: {data.name}</p>
                 <p className="text-[10px] text-rose-300 font-bold tracking-widest uppercase mt-4 animate-pulse">Toca para abrir</p>
              </div>
              <div className="absolute -top-3 right-10 w-8 h-8 bg-rose-500 rounded-full border-2 border-white shadow-md flex items-center justify-center text-white"><FavoriteIcon style={{ fontSize: 14 }} /></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {envelopeOpen && (
        <div className="relative w-full h-full flex items-center justify-center z-10">
          <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" />
          <motion.div initial={{ y: 100, opacity: 0, rotateX: 20 }} animate={{ y: 0, opacity: 1, rotateX: 0 }} transition={{ duration: 1, type: "spring", bounce: 0.3 }} className="w-full max-w-md bg-white/90 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] shadow-[0_20px_50px_rgba(225,29,72,0.15)] border border-white relative overflow-hidden">
            <div className="absolute top-0 left-0 w-20 h-20 bg-rose-100 rounded-full blur-2xl -translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 right-0 w-20 h-20 bg-purple-100 rounded-full blur-2xl translate-x-10 translate-y-10"></div>

            {!yesPressed ? (
              <div className="text-center relative z-10">
                <div className="mb-6 inline-block"><FavoriteIcon className="text-rose-500 drop-shadow-lg" style={{ fontSize: 48 }} /></div>
                <div className="mb-8 space-y-4">
                  <p className="font-sans text-xs font-bold text-rose-400 tracking-[0.3em] uppercase">CONFIDENCIAL</p>
                  <h1 className="font-serif text-4xl md:text-5xl text-gray-800 leading-tight min-h-[60px]"><Typewriter text={`Hola, ${data.name}`} delay={70} /></h1>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}>
                    <p className="font-serif text-xl text-gray-600 italic leading-relaxed">Hay algo importante que quiero preguntarte... <br/><span className="font-medium text-rose-500 not-italic block mt-2">{data.question}</span></p>
                  </motion.div>
                </div>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5 }} className="flex flex-col gap-3">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={handleAccept} className="w-full py-4 rounded-xl bg-gray-900 text-white font-sans font-bold shadow-lg hover:bg-black transition-all flex items-center justify-center gap-2">
                    <FavoriteIcon className="text-rose-500" fontSize="small" /> ¡Sí, claro que sí!
                  </motion.button>
                  <motion.button animate={{ x: noPosition.x, y: noPosition.y }} onHoverStart={moveNoButton} onClick={moveNoButton} className="w-full py-4 rounded-xl text-gray-400 font-medium hover:bg-gray-50 transition-colors text-sm">Lo pensaré... (No)</motion.button>
                </motion.div>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 text-center relative z-10">
                <motion.div initial={{ rotate: -180, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: "spring", stiffness: 200 }} className="inline-block p-4 bg-green-50 rounded-full text-green-600 mb-2"><CheckCircleIcon style={{ fontSize: 50 }} /></motion.div>
                <h2 className="font-serif text-3xl font-bold text-gray-900">¡Nos vemos pronto!</h2>
                
                <div className="bg-white/60 p-6 rounded-2xl border border-rose-100 shadow-sm text-left">
                  <div className="flex items-start gap-4 mb-4 border-b border-gray-100 pb-4">
                     <div className="p-2 bg-rose-50 rounded-lg text-rose-500"><CalendarMonthIcon /></div>
                     <div><p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Cuándo</p><p className="font-serif text-lg text-gray-800">{data.date} a las {data.time}</p></div>
                  </div>
                  <div className="flex items-start gap-4">
                     <div className="p-2 bg-rose-50 rounded-lg text-rose-500"><PlaceIcon /></div>
                     <div><p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Dónde</p><p className="font-serif text-lg text-gray-800">{data.location}</p></div>
                  </div>
                </div>

                {data.includePhotos && (
                  <motion.button initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} onClick={goToMemories} className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-bold shadow-lg shadow-rose-200 hover:scale-105 transition-transform flex items-center justify-center gap-2">
                     <PhotoLibraryIcon /> Ver Nuestra Historia
                  </motion.button>
                )}
                
                <p className="text-xs text-gray-400 font-serif italic">Guarda este ticket como recuerdo</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}