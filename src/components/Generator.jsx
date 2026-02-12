import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// --- SOLO BASE DE DATOS (Lo que sí tienes configurado) ---
import { db } from '../firebase'; 
import { collection, addDoc } from 'firebase/firestore';

// ICONOS
import PlaceIcon from '@mui/icons-material/Place';
import PersonIcon from '@mui/icons-material/Person';
import EditIcon from '@mui/icons-material/Edit';
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';
import FavoriteIcon from '@mui/icons-material/Favorite';
import EmailIcon from '@mui/icons-material/Email';
import NoteAltIcon from '@mui/icons-material/NoteAlt';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import CodeIcon from '@mui/icons-material/Code';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import DeleteIcon from '@mui/icons-material/Delete';
import AddLinkIcon from '@mui/icons-material/AddLink';
import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const DEFAULT_COUPONS = [
  { id: 0, title: "Cena Romántica", desc: "Donde tú elijas" },
  { id: 1, title: "Noche de Pelis", desc: "Yo pongo las palomitas" },
  { id: 2, title: "Masaje Relajante", desc: "Sin límite de tiempo" },
  { id: 3, title: "Escapada", desc: "Un fin de semana juntos" },
  { id: 4, title: "Noche de Tragos", desc: "Yo invito la primera ronda" },
  { id: 5, title: "Deseo Libre", desc: "Válido por lo que quieras" },
];

export default function Generator() {
  const [giftType, setGiftType] = useState('proposal'); 
  const [showCouponEditor, setShowCouponEditor] = useState(false); 
  const [currentPhotoLink, setCurrentPhotoLink] = useState(''); 

  const [data, setData] = useState({
    name: '',
    date: '',
    time: '',
    location: '',
    question: '¿Quieres ser mi San Valentín?',
    letter: '',
    stampDate: '14 FEB',
    dedication: 'Con todo mi amor,', 
    coupons: DEFAULT_COUPONS,
    includePhotos: false,
    photos: [] 
  });
  
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleCouponChange = (index, field, value) => {
    const newCoupons = [...data.coupons];
    newCoupons[index] = { ...newCoupons[index], [field]: value };
    setData({ ...data, coupons: newCoupons });
  };

  const addPhoto = () => {
    if (!currentPhotoLink) return;
    const newPhoto = {
      id: Date.now(),
      url: currentPhotoLink,
      caption: 'Momento especial'
    };
    setData({ ...data, photos: [...data.photos, newPhoto] });
    setCurrentPhotoLink(''); 
  };

  const removePhoto = (id) => {
    setData({ ...data, photos: data.photos.filter(p => p.id !== id) });
  };

  const generateLink = async () => {
    if (!data.name) return;
    setIsSaving(true);
    try {
      const docRef = await addDoc(collection(db, "sorpresas"), data);
      const shortId = docRef.id;
      const baseUrl = window.location.origin + '/' + giftType;
      setGeneratedLink(`${baseUrl}?id=${shortId}`);
      setCopied(false);
    } catch (e) {
      console.error("Error al guardar:", e);
      alert("Error al conectar con la base de datos.");
    } finally {
      setIsSaving(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans">
      <div className="fixed inset-0 bg-[#fdf2f8] z-0"></div>
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-200 rounded-full mix-blend-multiply filter blur-[100px] opacity-60 animate-blob animation-delay-2000"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-white/80 backdrop-blur-2xl rounded-[2.5rem] shadow-xl p-6 sm:p-8 border border-white/60 relative z-10 max-h-[90vh] overflow-y-auto"
      >
        <div className="text-center mb-8">
            <h1 className="text-3xl font-serif font-bold text-gray-800 tracking-tight">Studio Love</h1>
            <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest font-bold">Personaliza cada detalle</p>
        </div>

        <div className="flex bg-gray-100 p-1 rounded-2xl mb-8 relative">
           <motion.div 
             className="absolute top-1 bottom-1 bg-white rounded-xl shadow-sm z-0"
             initial={false}
             animate={{ left: giftType === 'proposal' ? '4px' : '50%', width: 'calc(50% - 4px)' }}
             transition={{ type: "spring", stiffness: 300, damping: 30 }}
           />
           <button onClick={() => { setGiftType('proposal'); setGeneratedLink(''); }} className={`flex-1 py-3 text-xs sm:text-sm font-bold relative z-10 transition-colors flex items-center justify-center gap-2 ${giftType === 'proposal' ? 'text-rose-500' : 'text-gray-400'}`}>
             <FavoriteIcon fontSize="small" /> Cita
           </button>
           <button onClick={() => { setGiftType('letter'); setGeneratedLink(''); }} className={`flex-1 py-3 text-xs sm:text-sm font-bold relative z-10 transition-colors flex items-center justify-center gap-2 ${giftType === 'letter' ? 'text-rose-500' : 'text-gray-400'}`}>
             <EmailIcon fontSize="small" /> Carta
           </button>
        </div>

        <div className="space-y-5">
          <div className="group relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors">
                <PersonIcon />
              </div>
              <input type="text" placeholder="Nombre de ella/él" className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border-2 border-transparent focus:border-rose-200 focus:bg-white focus:ring-4 focus:ring-rose-50 outline-none transition-all font-serif placeholder-gray-300 text-gray-700"
                value={data.name} onChange={(e) => setData({...data, name: e.target.value})} />
          </div>

          <AnimatePresence mode="wait">
            {giftType === 'proposal' ? (
              <motion.div key="proposal" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-5 overflow-hidden">
                <div className="group relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors"><QuestionMarkIcon fontSize="small"/></div>
                    <input type="text" placeholder="Pregunta (Ej: ¿Quieres ser mi novia?)" className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border-2 border-transparent focus:border-rose-200 focus:bg-white focus:ring-4 focus:ring-rose-50 outline-none transition-all font-serif placeholder-gray-300 text-gray-700"
                      value={data.question} onChange={(e) => setData({...data, question: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="Fecha" className="w-full p-4 rounded-2xl bg-white text-sm" value={data.date} onChange={(e) => setData({...data, date: e.target.value})} />
                    <input type="text" placeholder="Hora" className="w-full p-4 rounded-2xl bg-white text-sm" value={data.time} onChange={(e) => setData({...data, time: e.target.value})} />
                </div>
                <div className="group relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-rose-500 transition-colors"><PlaceIcon /></div>
                    <input type="text" placeholder="Lugar..." className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border-2 border-transparent focus:border-rose-200 focus:bg-white focus:ring-4 focus:ring-rose-50 outline-none transition-all font-medium placeholder-gray-300 text-gray-700"
                      value={data.location} onChange={(e) => setData({...data, location: e.target.value})} />
                </div>

                {/* TOGGLE FOTOS */}
                <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-rose-100 cursor-pointer" onClick={() => setData({...data, includePhotos: !data.includePhotos})}>
                    <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors ${data.includePhotos ? 'bg-rose-500 border-rose-500' : 'border-gray-300'}`}>
                        {data.includePhotos && <CheckCircleIcon style={{ color: 'white', fontSize: 16 }} />}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 font-medium select-none">
                        <PhotoLibraryIcon fontSize="small" className="text-gray-400"/> Incluir Galería de Fotos
                    </div>
                </div>

                {/* INPUT DE LINKS (SIN STORAGE) */}
                <AnimatePresence>
                  {data.includePhotos && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 space-y-4">
                         
                         <div className="flex gap-2">
                            <div className="relative flex-1">
                               <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><AddLinkIcon fontSize="small" /></div>
                               <input 
                                 type="text" 
                                 placeholder="Pega el link de la foto..." 
                                 className="w-full pl-9 pr-3 py-3 rounded-xl border border-gray-200 text-sm focus:border-rose-400 outline-none"
                                 value={currentPhotoLink}
                                 onChange={(e) => setCurrentPhotoLink(e.target.value)}
                               />
                            </div>
                            <button onClick={addPhoto} className="bg-rose-500 text-white p-3 rounded-xl hover:bg-rose-600 transition-colors">
                               <AddIcon fontSize="small" />
                            </button>
                         </div>
                         
                         <p className="text-[10px] text-gray-400 ml-1">
                           Tip: Puedes usar <a href="https://imgbb.com" target="_blank" className="text-rose-500 font-bold underline">imgbb.com</a> para copiar la dirección de la img.
                         </p>

                         {/* LISTA PREVIA */}
                         {data.photos.length > 0 && (
                           <div className="grid grid-cols-3 gap-2">
                              {data.photos.map(photo => (
                                <div key={photo.id} className="relative group aspect-square bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
                                   <img 
                                     src={photo.url} 
                                     alt="preview" 
                                     className="w-full h-full object-cover" 
                                     onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = "https://via.placeholder.com/150/f3f4f6/9ca3af?text=Link+Roto";
                                     }}
                                   />
                                   <button 
                                     onClick={() => removePhoto(photo.id)}
                                     className="absolute top-1 right-1 bg-red-500 text-white w-5 h-5 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                                   >
                                      <DeleteIcon style={{ fontSize: 12 }} />
                                   </button>
                                </div>
                              ))}
                           </div>
                         )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            ) : (
              <motion.div key="letter" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="space-y-5 overflow-hidden">
                {/* CAMPOS CARTA (Igual que antes) */}
                <div className="grid grid-cols-2 gap-4">
                     <div className="group relative">
                        <label className="text-[10px] uppercase font-bold text-gray-400 ml-2">Fecha Sello</label>
                        <input type="text" placeholder="Ej: 14 FEB" className="w-full p-3 rounded-2xl bg-white text-sm font-bold text-gray-600 border-2 border-transparent focus:border-rose-200"
                          value={data.stampDate} onChange={(e) => setData({...data, stampDate: e.target.value})} />
                     </div>
                     <div className="group relative">
                        <label className="text-[10px] uppercase font-bold text-gray-400 ml-2">Despedida</label>
                        <input type="text" placeholder="Con amor," className="w-full p-3 rounded-2xl bg-white text-sm font-serif border-2 border-transparent focus:border-rose-200"
                          value={data.dedication} onChange={(e) => setData({...data, dedication: e.target.value})} />
                     </div>
                </div>
                <div className="group relative">
                    <div className="absolute left-4 top-8 text-gray-400 group-focus-within:text-rose-500 transition-colors"><NoteAltIcon /></div>
                    <textarea placeholder="Escribe tu carta..." className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border-2 border-transparent focus:border-rose-200 focus:bg-white focus:ring-4 focus:ring-rose-50 outline-none transition-all font-serif placeholder-gray-300 text-gray-700 min-h-[150px] resize-none"
                      value={data.letter} onChange={(e) => setData({...data, letter: e.target.value})} />
                </div>
                <div className="bg-white rounded-2xl border border-rose-100 overflow-hidden">
                   <button onClick={() => setShowCouponEditor(!showCouponEditor)} className="w-full p-4 flex justify-between items-center bg-rose-50 text-rose-600 font-bold text-sm hover:bg-rose-100 transition-colors">
                      <span className="flex items-center gap-2"><CardGiftcardIcon fontSize="small"/> Personalizar Cupones</span>
                      <KeyboardArrowDownIcon className={`transform transition-transform ${showCouponEditor ? 'rotate-180' : ''}`} />
                   </button>
                   <AnimatePresence>
                     {showCouponEditor && (
                       <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                         <div className="p-4 space-y-4 bg-gray-50">
                            {data.coupons.map((coupon, index) => (
                              <div key={index} className="bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                                 <p className="text-xs font-bold text-gray-300 uppercase mb-2">Cupón {index + 1}</p>
                                 <div className="space-y-2">
                                    <input type="text" className="w-full p-2 text-sm font-bold text-gray-700 border-b border-gray-100 focus:border-rose-400 outline-none" placeholder="Título" value={coupon.title} onChange={(e) => handleCouponChange(index, 'title', e.target.value)} />
                                    <input type="text" className="w-full p-2 text-xs text-gray-500 border-b border-gray-100 focus:border-rose-400 outline-none" placeholder="Descripción" value={coupon.desc} onChange={(e) => handleCouponChange(index, 'desc', e.target.value)} />
                                 </div>
                              </div>
                            ))}
                         </div>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.button 
            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={generateLink} 
            disabled={!data.name || isSaving} 
            className="w-full py-4 mt-4 bg-gray-900 text-white rounded-2xl font-bold shadow-xl hover:bg-black transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isSaving ? <span className="flex items-center gap-2">Guardando...</span> : <><EditIcon fontSize="small" /> {giftType === 'proposal' ? 'Generar Cita' : 'Generar Carta'}</>}
          </motion.button>

          <AnimatePresence>
            {generatedLink && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                <div className="mt-6 p-1 bg-gradient-to-r from-rose-200 to-indigo-200 rounded-2xl">
                  <div className="bg-white rounded-xl p-5">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">Link Listo</p>
                    <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100 mb-4">
                      <input readOnly value={generatedLink} className="w-full text-xs text-gray-500 bg-transparent outline-none font-mono" />
                    </div>
                    <button onClick={copyToClipboard} className={`w-full py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${copied ? 'bg-green-100 text-green-700' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'}`}>
                      {copied ? "Copiado" : "Copiar Link"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
        <div className="mt-8 text-center">
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-1 opacity-50 hover:opacity-100 transition-opacity cursor-default">
               <CodeIcon style={{ fontSize: 12 }} /> Creado por Emma
            </p>
        </div>

      </motion.div>
    </div>
  );
}