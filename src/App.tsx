/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  Music, 
  Users, 
  MessageSquare, 
  MessageCircle,
  Heart,
  ChevronDown,
  ExternalLink,
  Instagram,
  Mail,
  CheckCircle2,
  Ticket,
  Zap,
  Coffee
} from "lucide-react";
import { useState } from "react";
import Navbar from "./components/Navbar";
import WhatsAppButton from "./components/WhatsAppButton";

// FAQ Data
const faqs = [
  {
    q: "¿Es solo para buscar pareja?",
    a: "No, muchas personas vienen para hacer amigos. Es un espacio seguro y sin presión diseñado para ampliar tu círculo social en un ambiente relajado."
  },
  {
    q: "¿Puedo venir con mi grupo de amigos?",
    a: "¡Claro! Podéis venir juntos, pero tened en cuenta que las dinámicas están diseñadas para que os mezcléis con otros asistentes y conozcáis gente nueva."
  },
  {
    q: "¿Qué pasa si no tengo match?",
    a: "Te llevarás una tarde genial, habrás conocido a 12 personas en profundidad y muchas más en el bingo inicial. ¡La experiencia en sí ya vale la pena y siempre puedes repetir el próximo mes!"
  },
  {
    q: "¿Hay límite de edad?",
    a: "Recomendamos una edad de entre 25 y 45 años para asegurar intereses comunes, pero no somos excluyentes. ¡Lo importante es la actitud!"
  },
  {
    q: "¿Si reservo y no voy, qué ocurre?",
    a: "Agradecemos profundamente que nos avises con tiempo por WhatsApp. Así podremos liberar tu plaza para alguien en lista de espera y ajustar los grupos."
  },
  {
    q: "¿Puedo cancelar el mismo día?",
    a: "Entendemos perfectamente que surjan imprevistos. Te pedimos que nos escribas en cuanto lo sepas para poder reorganizar las rotaciones del Speed Connecting."
  }
];

export default function App() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen selection:bg-coral selection:text-white-broken">
      <Navbar />
      <WhatsAppButton />

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-ocean/40 to-ocean/80 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000" 
            alt="Tenerife Sunset" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-20 container mx-auto px-6 text-center text-white-broken">
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-accent text-3xl md:text-5xl mb-4 text-arena"
          >
            Donde las copas se convierten en conexiones
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-bold mb-8 leading-tight tracking-tight"
          >
            Tardeo TUMBAO<br/>
            <span className="text-coral italic font-display">Conexiones</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90 font-light"
          >
            El primer miércoles de cada mes, vive un tardeo diferente donde conocer gente nunca fue tan fácil.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <a href="https://wa.me/34666667542?text=Hola%2C+quiero+informaci%C3%B3n+sobre+TUMBAO_dates" className="btn-primary w-full md:w-auto h-16 text-xl">
              <MessageSquare size={24} />
              Reservar por WhatsApp
            </a>
            
            <div className="glass px-6 py-4 rounded-2xl flex flex-col items-start gap-1 border border-white-broken/20 text-left">
              <span className="text-xs uppercase tracking-widest font-bold text-arena">Próximo Evento</span>
              <span className="font-display font-semibold text-lg flex items-center gap-2">
                <Calendar size={18} className="text-coral" />
                Miércoles 4 de Junio
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white-broken/50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Concept Section */}
      <section id="concepto" className="py-24 bg-white-broken">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-6xl mb-8">Mucho más que un <span className="text-coral">tardeo</span></h2>
                <div className="space-y-6 text-lg text-ocean/80 leading-relaxed">
                  <p>
                    TUMBAO_dates es el plan perfecto para después de la playa: un tardeo con copas, buena música y una dinámica pensada para que amplíes tu círculo social.
                  </p>
                  <p>
                    Tanto si vienes solo como con amigos, nuestra metodología guiada te asegura que acabarás la tarde conociendo un montón de gente nueva, sin presión y con la esencia de una cita a ciegas… pero en grupo.
                  </p>
                  <p className="font-bold text-ocean">
                    Aforo máximo: 38 personas. Así garantizamos un ambiente íntimo y conexiones reales.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-8 mt-12">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-arena/30 flex items-center justify-center text-coral">
                      <Music size={24} />
                    </div>
                    <span className="font-display font-medium">Música Chill</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-arena/30 flex items-center justify-center text-coral">
                      <Users size={24} />
                    </div>
                    <span className="font-display font-medium">Solo o acompañado</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-arena/30 flex items-center justify-center text-coral">
                      <MessageSquare size={24} />
                    </div>
                    <span className="font-display font-medium">Temas guiados</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-arena/30 flex items-center justify-center text-coral">
                      <Clock size={24} />
                    </div>
                    <span className="font-display font-medium">3h de inmersión</span>
                  </div>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-3xl overflow-hidden shadow-2xl rotate-3"
              >
                <img 
                  src="https://images.unsplash.com/photo-1510626398611-c7d27c7ca71a?auto=format&fit=crop&q=80&w=1000" 
                  alt="Conversación en la playa" 
                />
              </motion.div>
              <div className="absolute -bottom-6 -left-6 bg-coral text-white-broken p-8 rounded-3xl shadow-xl -rotate-6 hidden md:block">
                <Heart size={40} className="mb-2" />
                <p className="font-display font-bold text-2xl">Conexiones<br/>Reales</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="funcionamiento" className="py-24 bg-ocean text-white-broken overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl mb-4">¿Cómo <span className="text-arena">funciona</span>?</h2>
            <p className="text-xl opacity-70">Tres fases para romper el hielo y conectar sin estrés.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-12 relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-white-broken/20 -translate-y-1/2 z-0" />
            
            {/* Phase 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 glass p-8 rounded-4xl border border-white-broken/10 flex flex-col gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-arena text-ocean flex items-center justify-center font-display font-black text-2xl shadow-inner">
                1
              </div>
              <h3 className="text-2xl flex items-center gap-3">
                <Ticket className="text-arena" /> Rompehielos
              </h3>
              <p className="opacity-80 leading-relaxed">
                Al llegar recibirás un <strong>Pasaporte de Conexiones</strong> y un <strong>Bingo de Encuentros</strong>.
              </p>
              <p className="opacity-80">
                Muévete libremente y encuentra a personas que cumplan con retos divertidos. Ideal para las primeras risas.
              </p>
              <div className="mt-auto pt-4 border-t border-white-broken/10 font-display font-bold text-arena">
                30 MINUTOS
              </div>
            </motion.div>

            {/* Phase 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, delay: 0.2 }}
              className="relative z-10 glass p-8 rounded-4xl border border-white-broken/10 flex flex-col gap-6 scale-105 shadow-2xl"
            >
              <div className="w-16 h-16 rounded-full bg-coral text-white-broken flex items-center justify-center font-display font-black text-2xl">
                2
              </div>
              <h3 className="text-2xl flex items-center gap-3">
                <Zap className="text-coral" /> Speed Connecting
              </h3>
              <p className="opacity-80 leading-relaxed">
                Vivirás <strong>12 mini-citas de 5 minutos</strong> con un sistema de rotación dinámica.
              </p>
              <p className="opacity-80">
                Tendrás tarjetas con preguntas para guiar la charla. Marca discretamente a quién te gustaría volver a ver.
              </p>
              <div className="mt-auto pt-4 border-t border-white-broken/10 font-display font-bold text-coral">
                75 MINUTOS
              </div>
            </motion.div>

            {/* Phase 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, delay: 0.4 }}
              className="relative z-10 glass p-8 rounded-4xl border border-white-broken/10 flex flex-col gap-6"
            >
              <div className="w-16 h-16 rounded-full bg-arena text-ocean flex items-center justify-center font-display font-black text-2xl">
                3
              </div>
              <h3 className="text-2xl flex items-center gap-3">
                <Coffee className="text-arena" /> Tardeo + Match
              </h3>
              <p className="opacity-80 leading-relaxed">
                La música sube y empieza el tardeo libre. Charla con quienes más te interesaron disfrutando de una copa.
              </p>
              <p className="opacity-80">
                Al día siguiente recibirás los contactos de tus <strong>matches mutuos</strong>. ¡Cero rechazos públicos!
              </p>
              <div className="mt-auto pt-4 border-t border-white-broken/10 font-display font-bold text-arena">
                45 MINUTOS
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Calendar */}
      <section id="calendario" className="py-24 bg-white-broken">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl mb-4">Calendario de <span className="text-coral">Eventos</span></h2>
            <p className="text-xl text-ocean/60">Primer miércoles de cada mes en El Médano.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { date: "4", month: "Junio", year: "2025" },
              { date: "2", month: "Julio", year: "2025" },
              { date: "6", month: "Agosto", year: "2025" }
            ].map((ev, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-3xl shadow-lg border border-arena flex flex-col items-center text-center group"
              >
                <span className="text-6xl font-display font-black text-ocean mb-2 group-hover:text-coral transition-colors">
                  {ev.date}
                </span>
                <span className="text-2xl font-bold uppercase tracking-widest text-ocean/40 mb-6">
                  {ev.month}
                </span>
                <div className="flex items-center gap-2 text-sm text-ocean/60 mb-8 font-medium">
                  <Clock size={16} /> 17:00 - 20:00 h
                </div>
                <a 
                  href={`https://wa.me/34666667542?text=Hola%2C+quiero+reservar+para+el+evento+TUMBAO_dates+del+${ev.date}+de+${ev.month}`}
                  className="btn-secondary w-full"
                >
                  Reservar plaza
                </a>
              </motion.div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto glass p-10 rounded-4xl border border-arena/50 flex flex-col md:flex-row items-center gap-10">
            <div className="flex-1">
              <h3 className="text-3xl mb-4">Plazas muy limitadas</h3>
              <p className="text-lg opacity-80 mb-6">
                Para mantener la esencia íntima, solo admitimos 38 participantes por edición. Se recomienda reservar con al menos 15 días de antelación.
              </p>
              <div className="flex items-center gap-4 text-coral font-bold">
                <div className="w-10 h-10 rounded-full bg-coral/10 flex items-center justify-center">
                  <CheckCircle2 />
                </div>
                Entrada gratuita con 1ª consumición (8€)
              </div>
            </div>
            <a href="https://wa.me/34666667542?text=Hola%2C+quiero+reservar+mi+plaza" className="btn-primary py-6 px-10 text-xl font-black">
              RESERVAR YA
            </a>
          </div>
        </div>
      </section>

      {/* Info Sections */}
      <section id="info" className="py-24 bg-arena/20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl mb-8">Información <span className="text-coral">práctica</span></h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-ocean text-white-broken flex items-center justify-center shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl mb-1">Ubicación</h4>
                    <p className="text-ocean/70 leading-relaxed">
                      TUMBAO Beach Bar<br/>
                      Paseo Marítimo, El Médano, Tenerife.<br/>
                      <span className="text-sm italic">Frente al mar, con las mejores vistas del atardecer.</span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-ocean text-white-broken flex items-center justify-center shrink-0">
                    <Clock size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl mb-1">Horario</h4>
                    <p className="text-ocean/70 leading-relaxed">
                      De 17:00 a 20:00 h.<br/>
                      <span className="font-bold">Recomendamos puntualidad</span> para no perderse ninguna fase de la dinámica.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-ocean text-white-broken flex items-center justify-center shrink-0">
                    <Users size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl mb-1">Recomendación</h4>
                    <p className="text-ocean/70 leading-relaxed">
                      Ven con ropa cómoda y muchas ganas de pasarlo bien. El 70% de los asistentes viene solo. ¡No serás el único!
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="h-[400px] rounded-4xl overflow-hidden shadow-xl border-4 border-white-broken relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3521.848529321356!2d-16.5369688!3d28.0461877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xc4028bc16555555%3A0x88f2ce648342129e!2sEl%20M%C3%A9dano%2C%20Santa%20Cruz%20de%20Tenerife!5e0!3m2!1ses!2ses!4v1715678000000!5m2!1ses!2ses" 
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
                allowFullScreen={true} 
                loading="lazy" 
              />
              <div className="absolute top-4 left-4 glass px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                <ExternalLink size={14} /> Abrir en Maps
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-white-broken">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Preguntas <span className="text-coral">frecuentes</span></h2>
            <p className="text-xl text-ocean/60">Todo lo que necesitas saber antes de venir.</p>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div 
                key={i} 
                className={`rounded-3xl border transition-all duration-300 ${
                  activeFaq === i 
                  ? "bg-arena/10 border-arena shadow-lg" 
                  : "bg-white border-arena/30"
                }`}
              >
                <button 
                  className="w-full px-8 py-6 text-left flex items-center justify-between gap-4"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span className="text-lg font-display font-semibold transition-colors">
                    {f.q}
                  </span>
                  <motion.div
                    animate={{ rotate: activeFaq === i ? 180 : 0 }}
                  >
                    <ChevronDown className={activeFaq === i ? "text-coral" : "text-ocean/40"} />
                  </motion.div>
                </button>
                {activeFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="px-8 pb-8 text-ocean/70 leading-relaxed overflow-hidden"
                  >
                    {f.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ocean text-white-broken pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Heart className="w-8 h-8 text-coral fill-current" />
                <span className="font-display text-2xl font-bold tracking-tight">
                  TUMBAO<span className="text-coral">_</span>dates
                </span>
              </div>
              <p className="opacity-60 leading-relaxed mb-8">
                Uniendo personas en el rincón más especial de Tenerife. Creamos espacios seguros para conexiones auténticas.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white-broken/20 flex items-center justify-center hover:bg-coral hover:border-coral transition-all">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white-broken/20 flex items-center justify-center hover:bg-coral hover:border-coral transition-all">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl mb-6 font-display">Navegación</h4>
              <ul className="space-y-4 opacity-70">
                <li><a href="#inicio" className="hover:text-coral transition-colors">Inicio</a></li>
                <li><a href="#concepto" className="hover:text-coral transition-colors">Concepto</a></li>
                <li><a href="#funcionamiento" className="hover:text-coral transition-colors">Cómo funciona</a></li>
                <li><a href="#calendario" className="hover:text-coral transition-colors">Calendario</a></li>
                <li><a href="#faq" className="hover:text-coral transition-colors">Preguntas frecuentes</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl mb-6 font-display">Contacto</h4>
              <div className="space-y-6">
                <a 
                  href="https://wa.me/34666667542" 
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white-broken/10 flex items-center justify-center group-hover:bg-coral transition-all">
                    <MessageCircle size={22} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-40">WhatsApp</p>
                    <p className="text-lg font-display">+34 666 66 75 42</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-white-broken/10 flex items-center justify-center">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest opacity-40">Lugar</p>
                    <p className="text-lg font-display">TUMBAO, El Médano</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-white-broken/10 text-center opacity-40 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
            <p>&copy; {new Date().getFullYear()} TUMBAO_dates. Todos los derechos reservados.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:underline">Aviso Legal</a>
              <a href="#" className="hover:underline">Privacidad</a>
              <a href="#" className="hover:underline">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
