import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  Battery,
  Car,
  CheckCircle2,
  ChevronRight,
  Loader2,
  MapPin,
  Monitor,
  Package,
  Phone,
  Shield,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const reviews = [
  {
    name: "Carlos Mendoza",
    city: "Quito",
    initials: "CM",
    text: "¡Increíble! Mi batería llevaba 3 años sin cargar bien y con este cargador la dejé como nueva en 2 horas. Lo recomiendo al 100%.",
    stars: 5,
  },
  {
    name: "Patricia Vera",
    city: "Guayaquil",
    initials: "PV",
    text: "Llegó rapidísimo y el pago al recibir me dio mucha confianza. La pantalla LCD es muy fácil de entender. Excelente producto.",
    stars: 5,
  },
  {
    name: "Andrés Cárdenas",
    city: "Cuenca",
    initials: "AC",
    text: "Tenía la batería de mi camioneta sulfatada y este cargador con pulsos la recuperó en una noche. Me ahorré comprar una batería nueva.",
    stars: 5,
  },
  {
    name: "Mariela Torres",
    city: "Ambato",
    initials: "MT",
    text: "Muy fácil de usar. Los cables vienen bien marcados, la pantalla te muestra todo el proceso. El envío gratis fue un gran plus.",
    stars: 5,
  },
  {
    name: "Roberto Espinoza",
    city: "Loja",
    initials: "RE",
    text: "Compré dos unidades, una para el carro y otra para la moto. Funciona perfectamente en los dos. Calidad sorprendente para el precio.",
    stars: 5,
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Carga Inteligente Rápida",
    desc: "Tecnología de carga adaptativa que detecta el estado de tu batería y optimiza cada ciclo automáticamente.",
  },
  {
    icon: Battery,
    title: "Compatible 4Ah - 100Ah",
    desc: "Funciona con baterías de motos, autos, camionetas y más. Una sola herramienta para todos tus vehículos.",
  },
  {
    icon: Monitor,
    title: "Pantalla LCD Digital",
    desc: "Visualiza en tiempo real el porcentaje de carga, voltaje y estado de la batería. Sin adivinar, todo claro.",
  },
  {
    icon: Zap,
    title: "Reparación por Pulsos",
    desc: "Tecnología de pulsos eléctricos que disuelve la sulfatación y restaura baterías que parecían perdidas.",
  },
  {
    icon: Shield,
    title: "Protección Total",
    desc: "Protección contra sobrecarga, cortocircuito, polaridad inversa y sobrecalentamiento. 100% seguro.",
  },
  {
    icon: Car,
    title: "Autos, Motos y Camiones",
    desc: "Diseñado para cualquier vehículo 12V. Compacto, liviano y con cables de suficiente largo para mayor comodidad.",
  },
];

const steps = [
  {
    num: "01",
    title: "Conecta los cables",
    desc: "Conecta el cable rojo al polo positivo (+) y el negro al negativo (-) de la batería. Simple y seguro.",
  },
  {
    num: "02",
    title: "La pantalla guía el proceso",
    desc: "El LCD muestra el estado actual y el cargador inteligente selecciona el modo óptimo automáticamente.",
  },
  {
    num: "03",
    title: "¡Batería restaurada!",
    desc: "En pocas horas tienes una batería recuperada, lista para arrancar tu vehículo como el primer día.",
  },
];

export default function App() {
  const { actor } = useActor();
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    ciudad: "",
    cantidad: "1",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.nombre.trim())
      newErrors.nombre = "Por favor ingresa tu nombre";
    if (!formData.telefono.trim())
      newErrors.telefono = "Por favor ingresa tu teléfono";
    else if (!/^[0-9+\s-]{7,15}$/.test(formData.telefono.trim()))
      newErrors.telefono = "Ingresa un número válido";
    if (!formData.ciudad.trim())
      newErrors.ciudad = "Por favor ingresa tu ciudad";
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      if (actor) {
        await (actor as any).crearPedido(
          formData.nombre,
          formData.telefono,
          formData.ciudad,
          BigInt(formData.cantidad),
        );
      }
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      toast.error("Ocurrió un error. Por favor intenta de nuevo.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body overflow-x-hidden">
      <Toaster position="top-center" />

      {/* TOP BAR */}
      <div className="bg-primary/90 text-primary-foreground text-center py-2 px-4 text-sm font-semibold tracking-wide">
        🇪🇨 Envíos a todo Ecuador · Pago al Recibir · Garantía de Satisfacción
      </div>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
        <div className="absolute inset-0 bg-noise opacity-40" />
        {/* Red diagonal accent */}
        <div
          className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10"
          style={{
            background:
              "linear-gradient(135deg, transparent 30%, oklch(0.55 0.22 25) 100%)",
          }}
        />

        <div className="relative z-10 container mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {[
                {
                  label: "🚚 Envíos Gratis",
                  color: "bg-green-500/20 text-green-400 border-green-500/30",
                },
                {
                  label: "💳 Pagas al Recibir",
                  color: "bg-accent/20 text-accent border-accent/30",
                },
                {
                  label: "🔥 Stock Limitado",
                  color: "bg-primary/20 text-red-400 border-primary/30",
                },
              ].map((b) => (
                <span
                  key={b.label}
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${b.color}`}
                >
                  {b.label}
                </span>
              ))}
            </div>

            <h1 className="font-display text-4xl md:text-5xl xl:text-6xl font-extrabold leading-tight text-foreground mb-4">
              ¿Tu batería ya{" "}
              <span className="text-gradient-red">no carga?</span>
              <br />
              Nosotros la devolvemos{" "}
              <span className="text-gradient-red">a la vida.</span>
            </h1>

            <p className="text-muted-foreground text-lg mb-8 max-w-lg leading-relaxed">
              El cargador inteligente ATYlompe 12V con tecnología de reparación
              por pulsos. Compatible con autos, motos y camiones. Pantalla LCD
              incluida. Resultados desde la primera carga.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                data-ocid="hero.primary_button"
                type="button"
                onClick={scrollToForm}
                className="group relative overflow-hidden bg-primary text-primary-foreground font-display font-black text-lg uppercase px-8 py-4 rounded-lg cta-glow transition-all duration-300 hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">
                  PEDIR AHORA — PAGO CONTRA ENTREGA
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-700 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </button>
            </div>

            <div className="flex items-center gap-6 mt-8">
              {["⭐ 4.9/5 valoración", "✅ +500 pedidos", "🔒 Pago seguro"].map(
                (s) => (
                  <span key={s} className="text-sm text-muted-foreground">
                    {s}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          {/* Right - Product image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center items-center"
          >
            <div className="relative">
              {/* Glow behind image */}
              <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-3xl scale-90" />
              <img
                src="/assets/uploads/ChatGPT-Image-13-mar-2026-16_28_54-1.png"
                alt="ATYlompe 12V Intelligent Pulse Repair Charger"
                className="relative z-10 w-full max-w-md mx-auto rounded-2xl shadow-2xl"
              />
              {/* Floating badge */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-full px-4 py-2 font-display font-black text-sm shadow-lg"
              >
                PAGAS AL RECIBIR
              </motion.div>
              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{
                  duration: 3.5,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-4 -left-4 bg-green-500 text-white rounded-full px-4 py-2 font-display font-black text-sm shadow-lg"
              >
                ENVÍO GRATIS 🚚
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <ChevronRight className="w-6 h-6 rotate-90" />
        </motion.div>
      </section>

      {/* URGENCY STRIP */}
      <section className="bg-primary py-4 px-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="font-display font-black text-primary-foreground text-lg md:text-xl uppercase tracking-widest animate-pulse-slow">
            ⚡ OFERTA ESPECIAL PARA ECUADOR — Solo quedan{" "}
            <span className="bg-primary-foreground text-primary px-2 py-0.5 rounded mx-1">
              12 unidades
            </span>{" "}
            disponibles ⚡
          </p>
        </motion.div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              Por qué elegir ATYlompe
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mt-2">
              Tecnología que{" "}
              <span className="text-gradient-red">resucita baterías</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-card border border-border rounded-xl p-6 group cursor-default"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <b.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-bold text-lg text-foreground mb-2">
                  {b.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {b.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              Así de fácil
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mt-2">
              3 pasos para recuperar tu batería
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />

            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-20 h-20 rounded-full bg-background border-2 border-primary flex items-center justify-center mb-6 relative z-10">
                  <span className="font-display font-black text-2xl text-primary">
                    {s.num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-3">
                  {s.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-center mt-12"
          >
            <button
              data-ocid="howitworks.primary_button"
              type="button"
              onClick={scrollToForm}
              className="group relative overflow-hidden bg-primary text-primary-foreground font-display font-black text-lg uppercase px-8 py-4 rounded-lg cta-glow transition-all duration-300 hover:scale-105 active:scale-95"
            >
              QUIERO EL MÍO AHORA →
            </button>
          </motion.div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <span className="text-primary font-bold text-sm uppercase tracking-widest">
              Lo que dicen nuestros clientes
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mt-2">
              Miles de baterías{" "}
              <span className="text-gradient-red">rescatadas en Ecuador</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                data-ocid={`reviews.item.${i + 1}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <Star className="w-4 h-4 fill-accent text-accent" />
                  <Star className="w-4 h-4 fill-accent text-accent" />
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-5 italic">
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center font-display font-bold text-primary text-sm">
                    {r.initials}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-foreground">
                      {r.name}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {r.city}, Ecuador
                    </p>
                  </div>
                  <div className="ml-auto">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ORDER FORM */}
      <section
        ref={formRef}
        className="py-20 px-4 bg-secondary/30 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-noise opacity-40" />
        <div className="relative z-10 container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto"
          >
            <div className="text-center mb-10">
              <span className="text-primary font-bold text-sm uppercase tracking-widest">
                Solo quedan pocas unidades
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-foreground mt-2">
                Haz tu pedido ahora
              </h2>
              <p className="text-muted-foreground mt-3">
                Completa el formulario y nos comunicamos contigo en{" "}
                <strong className="text-foreground">menos de 24 horas</strong>{" "}
                para coordinar tu entrega.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  data-ocid="order.success_state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-500/10 border border-green-500/30 rounded-2xl p-10 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="font-display font-black text-2xl text-foreground mb-3">
                    ¡Pedido recibido!
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Te contactaremos en{" "}
                    <strong className="text-foreground">
                      menos de 24 horas
                    </strong>{" "}
                    para coordinar la entrega. Gracias por tu confianza 🎉
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-2 text-primary">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm font-semibold">
                      Revisa tu WhatsApp pronto
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="bg-card border border-border rounded-2xl p-8 shadow-2xl space-y-5"
                >
                  {/* Nombre */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="nombre"
                      className="text-foreground font-semibold"
                    >
                      Nombre completo
                    </Label>
                    <Input
                      id="nombre"
                      data-ocid="order.input"
                      placeholder="Ej: Juan Pérez"
                      value={formData.nombre}
                      onChange={(e) =>
                        setFormData((p) => ({ ...p, nombre: e.target.value }))
                      }
                      className="bg-background border-border text-foreground placeholder:text-muted-foreground h-12"
                    />
                    {errors.nombre && (
                      <p
                        data-ocid="order.error_state"
                        className="text-red-400 text-xs"
                      >
                        {errors.nombre}
                      </p>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="telefono"
                      className="text-foreground font-semibold"
                    >
                      Teléfono (WhatsApp)
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="telefono"
                        data-ocid="order.input"
                        type="tel"
                        placeholder="0999 123 456"
                        value={formData.telefono}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            telefono: e.target.value,
                          }))
                        }
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground h-12 pl-10"
                      />
                    </div>
                    {errors.telefono && (
                      <p className="text-red-400 text-xs">{errors.telefono}</p>
                    )}
                  </div>

                  {/* Ciudad */}
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="ciudad"
                      className="text-foreground font-semibold"
                    >
                      Ciudad
                    </Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="ciudad"
                        data-ocid="order.input"
                        placeholder="Ej: Quito, Guayaquil, Cuenca..."
                        value={formData.ciudad}
                        onChange={(e) =>
                          setFormData((p) => ({
                            ...p,
                            ciudad: e.target.value,
                          }))
                        }
                        className="bg-background border-border text-foreground placeholder:text-muted-foreground h-12 pl-10"
                      />
                    </div>
                    {errors.ciudad && (
                      <p className="text-red-400 text-xs">{errors.ciudad}</p>
                    )}
                  </div>

                  {/* Cantidad */}
                  <div className="space-y-1.5">
                    <Label className="text-foreground font-semibold">
                      Cantidad
                    </Label>
                    <Select
                      value={formData.cantidad}
                      onValueChange={(v) =>
                        setFormData((p) => ({ ...p, cantidad: v }))
                      }
                    >
                      <SelectTrigger
                        data-ocid="order.select"
                        className="bg-background border-border text-foreground h-12"
                      >
                        <Package className="w-4 h-4 mr-2 text-muted-foreground" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <SelectItem
                            key={n}
                            value={String(n)}
                            className="text-foreground"
                          >
                            {n} {n === 1 ? "unidad" : "unidades"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Trust row */}
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground py-2">
                    {[
                      "✅ Pago al recibir",
                      "🚚 Envío gratis",
                      "🔒 100% seguro",
                    ].map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>

                  <Button
                    type="submit"
                    data-ocid="order.submit_button"
                    disabled={submitting}
                    className="w-full h-14 font-display font-black text-base uppercase tracking-wide bg-primary hover:bg-primary/90 text-primary-foreground cta-glow transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] rounded-xl"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Enviando pedido...
                      </>
                    ) : (
                      "QUIERO MI CARGADOR — PAGO CONTRA ENTREGA"
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border bg-background py-10 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col items-center gap-6 text-center">
            {/* Trust row */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              {[
                { icon: Truck, label: "Envíos a todo Ecuador" },
                { icon: CheckCircle2, label: "Pago contra entrega" },
                { icon: Shield, label: "Garantía de satisfacción" },
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-2">
                  <t.icon className="w-4 h-4 text-primary" />
                  <span>{t.label}</span>
                </div>
              ))}
            </div>

            <div className="h-px w-full max-w-sm bg-border" />

            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}. Construido con ❤️ usando{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
