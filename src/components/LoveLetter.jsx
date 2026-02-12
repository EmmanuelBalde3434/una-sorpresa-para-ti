import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
// --- 1. IMPORTS DE FIREBASE ---
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

// --- ICONOS ---
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import MovieIcon from '@mui/icons-material/Movie';
import SpaIcon from '@mui/icons-material/Spa';
import FlightIcon from '@mui/icons-material/Flight';
import LocalBarIcon from '@mui/icons-material/LocalBar';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EmailIcon from '@mui/icons-material/Email';
import BrushIcon from '@mui/icons-material/Brush';

// Mapeo de íconos fijos para los cupones
const ICON_MAP = [
  <RestaurantIcon />, // Cupón 0
  <MovieIcon />,      // Cupón 1
  <SpaIcon />,        // Cupón 2
  <FlightIcon />,     // Cupón 3
  <LocalBarIcon />,   // Cupón 4
  <CardGiftcardIcon />// Cupón 5
];

export default function LoveLetter() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  
  // Estados UI
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [redeemed, setRedeemed] = useState([]);

  // --- 2. LÓGICA CORREGIDA PARA LEER DE FIREBASE ---
  useEffect(() => {
    const fetchLetter = async () => {
      const id = searchParams.get('id');
      if (id) {
        try {
          // Buscamos el documento en la colección "sorpresas" usando el ID del link
          const docRef = doc(db, "sorpresas", id);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setData(docSnap.data());
          } else {
            console.log("No se encontró la carta");
            navigate('/'); // Si el ID no existe, vuelve al inicio
          }
        } catch (e) {
          console.error("Error recuperando carta:", e);
          navigate('/');
        }
      } else {
        navigate('/');
      }
    };
    
    fetchLetter();
  }, []);

  const toggleCoupon = (id) => {
    if (redeemed.includes(id)) return;
    setRedeemed([...redeemed, id]);
  };

  if (!data) return null;

  // Aseguramos que existan cupones para mostrar
  const displayCoupons = data.coupons || [];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#fdf2f8] p-4 font-sans relative overflow-x-hidden">
      <div className="fixed inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>
      
      {/* FASE 1: SOBRE DE REGALO */}
      <AnimatePresence>
        {!envelopeOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="z-50 cursor-pointer"
            onClick={() => setEnvelopeOpen(true)}
          >
            <motion.div 
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="relative w-80 h-56 bg-gradient-to-br from-rose-400 to-rose-600 rounded-xl shadow-2xl flex items-center justify-center text-white"
            >
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                 <div className="w-8 h-full bg-white/20"></div>
                 <div className="h-8 w-full bg-white/20 absolute"></div>
              </div>
              
              <div className="text-center z-10 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                 <EmailIcon style={{ fontSize: 40 }} className="mb-2" />
                 <p className="font-serif italic text-lg">Para: {data.name}</p>
                 <p className="text-[10px] font-bold tracking-widest uppercase mt-2">Un detalle especial</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FASE 2: CARTA Y CUPONES */}
      {envelopeOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full max-w-2xl relative z-10 py-8"
        >
           {/* CARTA */}
           <div 
             className="relative bg-[#fffcf5] p-8 md:p-16 shadow-[0_10px_40px_rgba(0,0,0,0.1)] mx-auto mb-16 transform hover:rotate-1 transition-transform duration-500"
             style={{
               backgroundImage: `
                 linear-gradient(to bottom, transparent 33%, rgba(0,0,0,0.03) 33%, rgba(0,0,0,0.03) 33.5%, transparent 33.5%),
                 linear-gradient(to bottom, transparent 66%, rgba(0,0,0,0.03) 66%, rgba(0,0,0,0.03) 66.5%, transparent 66.5%),
                 url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E")
               `,
               backgroundSize: '100% 100%, 100% 100%, 200px 200px'
             }}
           >
              {/* Sello Postal */}
              <div className="absolute top-8 right-8 flex items-center gap-2 opacity-70 rotate-[-5deg]">
                <div className="w-16 h-20 bg-rose-100 border-4 border-dotted border-rose-300 flex flex-col items-center justify-center p-1 shadow-sm">
                  <FavoriteIcon className="text-rose-400" fontSize="small" />
                  <span className="text-[8px] font-bold text-rose-800 uppercase mt-1">Air Mail</span>
                  <span className="text-xs font-bold text-rose-800 uppercase">{data.stampDate || '14 FEB'}</span>
                </div>
                <div className="text-rose-800/50">
                   <BrushIcon style={{ fontSize: 40, transform: 'rotate(-90deg) scaleX(1.5)' }} />
                </div>
              </div>

              <div className="mt-12">
                <h2 className="font-serif text-4xl text-[#2c1a1d] font-bold mb-8 leading-tight">
                  Para: <span className="border-b-2 border-[#2c1a1d] border-dashed font-medium">{data.name}</span>
                </h2>
                
                <div className="prose max-w-none">
                  <p className="font-serif text-xl text-[#3d2b2e] leading-[1.8] whitespace-pre-wrap" style={{ fontFamily: '"Playfair Display", serif' }}>
                    {data.letter || "Aquí iría tu carta..."}
                  </p>
                </div>
                
                <div className="mt-12 pt-6 flex flex-col items-end">
                  <p className="font-serif text-[#3d2b2e] text-lg font-bold mb-2">{data.dedication || 'Con todo mi amor,'}</p>
                  <div className="w-32 h-1 bg-[#3d2b2e] opacity-10 rotate-3 rounded-full"></div>
                </div>
              </div>
           </div>

           {/* CUPONES */}
           <div className="text-center mb-8 relative z-20">
              <h3 className="font-serif text-2xl font-bold text-gray-800 mb-2">Cupones de Amor</h3>
              <p className="text-xs text-rose-400 font-bold uppercase tracking-widest">Toca para canjear</p>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-20 pb-12">
            {displayCoupons.map((coupon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                onClick={() => toggleCoupon(index)}
                className={`relative overflow-hidden cursor-pointer group transition-all duration-300 ${
                  redeemed.includes(index) ? 'bg-gray-100 border-gray-200 grayscale opacity-60' : 'bg-white border-rose-100 hover:shadow-lg hover:-translate-y-1'
                } border rounded-2xl p-4 flex items-center gap-4 shadow-sm`}
              >
                <div className={`p-3 rounded-full ${redeemed.includes(index) ? 'bg-gray-200' : 'bg-rose-50 text-rose-500'}`}>
                  {/* Usamos el mapa de íconos por índice para asegurar que se vean bonitos */}
                  {ICON_MAP[index] || <CardGiftcardIcon />}
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-gray-800">{coupon.title}</h4>
                  <p className="text-xs text-gray-500">{coupon.desc}</p>
                </div>
                {redeemed.includes(index) && (
                   <div className="absolute inset-0 flex items-center justify-center bg-white/60 font-bold text-rose-500 text-sm tracking-widest border-2 border-rose-500 m-2 rounded-lg -rotate-6">
                      CANJEADO
                   </div>
                )}
              </motion.div>
            ))}
           </div>
        </motion.div>
      )}
    </div>
  );
}