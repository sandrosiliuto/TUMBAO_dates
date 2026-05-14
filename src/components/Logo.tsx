/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Heart, Waves } from "lucide-react";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-2 ${className}`}
    >
      <div className="relative flex items-center justify-center">
        <Waves className="w-8 h-8 text-coral absolute -top-1 -left-1 opacity-50" />
        <Heart className="w-8 h-8 text-ocean relative z-10 fill-current" />
      </div>
      <span className="font-display text-2xl font-bold tracking-tight">
        TUMBAO<span className="text-coral">_</span>dates
      </span>
    </motion.div>
  );
}
