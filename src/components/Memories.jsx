import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

// ICONOS
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import PublicIcon from '@mui/icons-material/Public';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import BrokenImageIcon from '@mui/icons-material/BrokenImage';

// --- COMPONENTE POLAROID INTELIGENTE ---
const Polaroid = ({ photo, index }) => {
  const [isError, setIsError] = useState(false);

  // Detectamos si es un link de red social conocido
  const isInstagram = photo.url.includes('instagram.com');
  const isFacebook = photo.url.includes('facebook.com');
  
  // Si es red social O si la imagen falló al cargar, lo mostramos como TARJETA DE LINK
  const showAsLink = isInstagram || isFacebook || isError;

  return (
    <motion.div
      drag
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      whileHover={{ scale: 1.1, zIndex: 10 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 50, rotate: Math.random() * 20 - 10 }}
      animate={{ opacity: 1, y: 0, rotate: Math.random() * 20 - 10 }}
      transition={{ delay: index * 0.1 }}
      className="absolute bg-white p-3 pb-8 shadow-xl rounded-sm w-44 sm:w-60 cursor-grab active:cursor-grabbing transform"
      style={{ 
        left: `${10 + Math.random() * 60}%`, 
        top: `${10 + Math.random() * 60}%` 
      }}
    >
      <div className="w-full aspect-square bg-gray-100 overflow-hidden mb-3 relative group border border-gray-100">
        
        {showAsLink ? (
          // --- MODO TARJETA (Link) ---
          <a 
            href={photo.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-white text-gray-400 hover:text-rose-500 transition-colors"
            onPointerDown={(e) => e.stopPropagation()} // Para poder hacer click sin arrastrar
          >
            {isInstagram ? <InstagramIcon style={{ fontSize: 40 }} className="text-pink-600"/> : 
             isFacebook ? <FacebookIcon style={{ fontSize: 40 }} className="text-blue-600"/> : 
             <PublicIcon style={{ fontSize: 40 }} />}
            
            <span className="text-[10px] font-bold uppercase tracking-widest mt-2 flex items-center gap-1">
              {isError ? "Ver Imagen" : "Ver Post"} <OpenInNewIcon style={{ fontSize: 10 }}/>
            </span>
          </a>
        ) : (
          // --- MODO FOTO NORMAL ---
          <img 
            src={photo.url} 
            alt={photo.caption} 
            className="w-full h-full object-cover pointer-events-none" 
            onError={() => setIsError(true)} // Si falla, cambiamos a modo Link automáticamente
          />
        )}

      </div>
      <p className="font-serif text-gray-600 text-center font-bold text-xs sm:text-sm transform -rotate-1 handwritten px-1 truncate">
        {photo.caption || 'Un recuerdo ❤️'}
      </p>
    </motion.div>
  );
};

export default function Memories() {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true); // Estado de carga

  useEffect(() => {
    const fetchPhotos = async () => {
      const id = searchParams.get('id');
      if (id) {
        try {
          const docRef = doc(db, "sorpresas", id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            if (data.photos && data.photos.length > 0) {
              setPhotos(data.photos);
            }
          }
        } catch (e) {
          console.error("Error cargando fotos:", e);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    fetchPhotos();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen w-full bg-[#fdf2f8] overflow-hidden relative touch-none">
      {/* Fondo Texturizado */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      {/* Botón Volver */}
      <button onClick={() => navigate(-1)} className="absolute top-6 left-6 z-50 p-3 bg-white rounded-full shadow-lg hover:bg-gray-50 text-gray-700 transition-transform hover:scale-110">
        <ArrowBack />
      </button>

      {/* Título */}
      <div className="text-center pt-12 relative z-10 pointer-events-none px-4">
        <motion.h1 
          initial={{ y: -50, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }}
          className="font-serif text-3xl sm:text-4xl text-gray-800 font-bold"
        >
          Nuestros Momentos
        </motion.h1>
        <p className="text-rose-400 text-xs font-bold tracking-widest uppercase mt-2">
          Arrastra las fotos por la pantalla
        </p>
      </div>

      {/* Área de Fotos */}
      <div className="w-full h-[75vh] relative flex items-center justify-center">
        
        {loading && (
          <div className="text-rose-400 animate-pulse font-bold">Cargando recuerdos...</div>
        )}

        {!loading && photos.length > 0 && photos.map((photo, index) => (
          <Polaroid key={photo.id || index} photo={photo} index={index} />
        ))}
        
        {!loading && photos.length === 0 && (
           <div className="text-gray-400 font-serif italic mt-20 text-center px-6">
             <BrokenImageIcon style={{ fontSize: 48, opacity: 0.2 }} className="mb-2"/>
             <p>No se encontraron fotos en esta historia.</p>
             <p className="text-xs mt-2">(Quizás olvidaste agregarlas en el generador)</p>
           </div>
        )}
      </div>
    </div>
  );
}