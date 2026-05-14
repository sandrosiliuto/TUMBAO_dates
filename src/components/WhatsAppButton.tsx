/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/34666667542?text=Hola%2C+quiero+informaci%C3%B3n+sobre+TUMBAO_dates"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 bg-coral text-white-broken p-4 rounded-full shadow-2xl flex items-center gap-2 font-display font-bold group overflow-hidden"
    >
      <MessageCircle size={24} />
      <span className="max-w-0 group-hover:max-w-xs transition-all duration-300 overflow-hidden whitespace-nowrap">
        Reservar
      </span>
    </motion.a>
  );
}
