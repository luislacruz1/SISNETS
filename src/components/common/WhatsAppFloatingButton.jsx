import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/JuUE97nTCbkBODNWfDYp6m?s=sw&p=a&iam=2';

export default function WhatsAppFloatingButton() {
  const { user } = useAuth();
  const [showTooltip, setShowTooltip] = useState(true);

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
            className="relative bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 px-3.5 py-2.5 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold max-w-[210px] flex items-center justify-between gap-2"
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

      {/* Botón flotante circular principal */}
      <motion.a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] flex items-center justify-center shadow-lg shadow-[#25D366]/35 hover:shadow-xl hover:shadow-[#25D366]/50 transition-all duration-300 relative group"
        title="Unirse al Grupo Oficial de WhatsApp de SISNETS"
        aria-label="Unirse al Grupo de WhatsApp"
      >
        {/* Efecto de pulso radiante */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        {/* Logo oficial de WhatsApp */}
        <img
          src="/logo-wsp.png"
          alt="WhatsApp"
          className="w-10 h-10 object-contain relative z-10 drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
        />
      </motion.a>
    </aside>
  );
}
