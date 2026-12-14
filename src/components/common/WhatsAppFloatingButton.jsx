import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/JuUE97nTCbkBODNWfDYp6m?s=sw&p=a&iam=2';

export default function WhatsAppFloatingButton() {
  const { user } = useAuth();
  const [showTooltip, setShowTooltip] = useState(true);

  // Auto-ocultar el globo informativo después de 6 segundos para despejar la vista
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  // Si el usuario es administrador, no mostramos el botón flotante en su panel
  if (user && user.rol === 'admin') {
    return null;
  }

  return (
    <aside aria-label="Comunidad de WhatsApp" className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-2 select-none">
      {/* Tooltip / Globo informativo emergente */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 px-2.5 py-1.5 sm:px-3.5 sm:py-2.5 rounded-2xl shadow-xl border border-slate-200/80 dark:border-slate-800 text-[11px] sm:text-xs font-semibold max-w-[175px] sm:max-w-[210px] flex items-center justify-between gap-1.5 sm:gap-2"
          >
            <a
              href={WHATSAPP_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#128C7E] dark:hover:text-[#25D366] transition-colors leading-tight"
            >
              👋 ¡Únete a nuestro <strong className="text-[#128C7E] dark:text-[#25D366]">Grupo de WhatsApp</strong>!
            </a>
            <button
              type="button"
              onClick={() => setShowTooltip(false)}
              className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg shrink-0"
              title="Cerrar aviso"
            >
              <X size={13} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botón flotante principal */}
      <motion.a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/45 transition-all duration-300 relative group"
        title="Unirse al Grupo Oficial de WhatsApp de SISNETS"
        aria-label="Unirse al Grupo de WhatsApp"
      >
        {/* Efecto de pulso radiante */}
        <span className="absolute inset-0 rounded-2xl bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        {/* Logo oficial de WhatsApp */}
        <img
          src="/logo-wsp.png"
          alt="WhatsApp"
          className="w-14 h-14 rounded-2xl object-cover relative z-10 drop-shadow-sm transition-transform duration-300 group-hover:scale-105"
        />
      </motion.a>
    </aside>
  );
}
