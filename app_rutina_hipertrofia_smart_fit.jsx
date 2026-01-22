import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  CheckCircle2,
  Circle,
  Dumbbell,
  ExternalLink,
  Play,
  RefreshCcw,
  Search,
  Settings,
  Sparkles,
  Timer,
  CalendarDays,
  History,
  ArrowRight,
  ArrowLeft,
  Flame,
} from "lucide-react";

const STORAGE_KEY = "smartfit_hypertrophy_tracker_v2";

const PROGRAM_META = {
  title: "Rutina Hipertrofia (Smart Fit)",
  subtitle:
    "Mujer 48 años • 1.68 m • 78 kg • Compuestos multiarticulares + progresión segura",
  rules: [
    {
      title: "Regla de progreso (Doble Progresión)",
      text:
        "Mantén el peso hasta completar el máximo de reps en todas las series con técnica correcta (RIR 1–2). Luego incrementa el peso.",
    },
    {
      title: "Incrementos recomendados",
      text:
        "Barra: +2.5–5 kg • Mancuernas: +1–2 kg c/u • Máquinas/poleas: +5–10 kg",
    },
  ],
};

const ROUTINE = [
  {
    dayKey: "lunes",
    dayLabel: "Lunes",
    focus: "Pierna/Glúteo (fuerza + hipertrofia)",
    exercises: [
      {
        id: "mon_squat",
        name: "Sentadilla (Smith o libre)",
        setsReps: "4×6–8",
        startLoad: "Smith 25–45 kg / Libre 20–35 kg",
        video: "https://www.youtube.com/watch?v=SW_C1A-rejs",
        progression: "8,8,8,8 → +2.5–5 kg",
        alt: [
          {
            name: "Sentadilla en hack squat",
            note: "Excelente si hay mucha gente en Smith/barra.",
          },
          {
            name: "Sentadilla goblet pesada",
            note: "Mantén torso firme, rango completo.",
          },
        ],
      },
      {
        id: "mon_rdl",
        name: "Peso muerto rumano (barra)",
        setsReps: "4×8–10",
        startLoad: "25–45 kg",
        video: "https://www.youtube.com/watch?v=2SHsk9AzdjA",
        progression: "10 en todas → +2.5–5 kg",
        alt: [
          {
            name: "Peso muerto rumano con mancuernas",
            note: "Muy práctico si no hay barra disponible.",
          },
        ],
      },
      {
        id: "mon_hipthrust",
        name: "Hip thrust (barra)",
        setsReps: "4×8–12",
        startLoad: "40–80 kg",
        video: "https://www.youtube.com/watch?v=LM8XHLYJoYs",
        progression: "12 en todas → +5 kg",
        alt: [
          {
            name: "Hip thrust en Smith",
            note: "Coloca banco estable, pies firmes.",
          },
          {
            name: "Glute bridge en máquina",
            note: "Ajusta rango y controla arriba.",
          },
        ],
      },
      {
        id: "mon_lunges",
        name: "Zancadas caminando (mancuernas)",
        setsReps: "3×10 por pierna",
        startLoad: "8–14 kg c/u",
        video: "https://www.youtube.com/watch?v=QOVaHwm-Q6U",
        progression: "+1–2 kg c/u al completar reps",
        alt: [
          {
            name: "Zancada estática",
            note: "Más estable si hay fatiga.",
          },
          {
            name: "Split squat en Smith",
            note: "Muy bueno para controlar técnica.",
          },
        ],
      },
      {
        id: "mon_calves",
        name: "Gemelos de pie (máquina)",
        setsReps: "4×10–15",
        startLoad: "25–55 kg",
        video: "https://www.youtube.com/watch?v=-M4-G8p8fmc",
        progression: "15 → +5–10 kg",
        alt: [
          {
            name: "Gemelos en prensa",
            note: "Mismo patrón, excelente opción.",
          },
        ],
      },
      {
        id: "mon_plank",
        name: "Plancha",
        setsReps: "3×30–45 s",
        startLoad: "Peso corporal (opcional disco 5 kg)",
        video: "https://www.youtube.com/watch?v=pSHjTRCQxIw",
        progression: "+5–10 s/sem o +5 kg",
        alt: [
          {
            name: "Pallof press (polea/banda)",
            note: "Excelente anti-rotación y core.",
          },
        ],
      },
    ],
  },
  {
    dayKey: "martes",
    dayLabel: "Martes",
    focus: "Empuje (Pecho/Hombro/Tríceps)",
    exercises: [
      {
        id: "tue_bench",
        name: "Press banca (barra o mancuernas)",
        setsReps: "4×6–8",
        startLoad: "Barra 20–35 kg / DB 10–16 kg c/u",
        video: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
        progression: "8 en todas → +2.5 kg",
        alt: [
          { name: "Press en máquina (chest press)", note: "Muy buena estabilidad." },
          { name: "Press en Smith", note: "Útil si entrenas sola." },
        ],
      },
      {
        id: "tue_ohp",
        name: "Press militar (barra o DB)",
        setsReps: "4×6–10",
        startLoad: "Barra 15–25 kg / DB 8–12 kg c/u",
        video: "https://www.youtube.com/watch?v=2yjwXTZQDDI",
        progression: "10 en todas → +2.5 kg o +1 kg c/u",
        alt: [
          { name: "Shoulder press en máquina", note: "Menos estrés lumbar." },
        ],
      },
      {
        id: "tue_incline",
        name: "Press inclinado (DB)",
        setsReps: "3×8–12",
        startLoad: "10–16 kg c/u",
        video: "https://www.youtube.com/watch?v=8iPEnn-ltC8",
        progression: "12 en todas → +1–2 kg c/u",
        alt: [
          { name: "Press inclinado en Smith", note: "Control total del recorrido." },
        ],
      },
      {
        id: "tue_dips",
        name: "Fondos asistidos (máquina)",
        setsReps: "3×8–12",
        startLoad: "Asistencia 20–40 kg",
        video: "https://www.youtube.com/watch?v=6kALZikXxLc",
        progression: "12 → reduce asistencia 2.5–5 kg",
        alt: [
          { name: "Press cerrado en máquina", note: "Enfasis tríceps." },
        ],
      },
      {
        id: "tue_triceps",
        name: "Tríceps en polea",
        setsReps: "3×10–12",
        startLoad: "15–30 kg",
        video: "https://www.youtube.com/watch?v=2-LAMcpzODU",
        progression: "12 → +5 kg",
        alt: [
          { name: "Extensión tríceps con cuerda", note: "Muy amigable con codos." },
        ],
      },
      {
        id: "tue_farmer",
        name: "Farmer walk",
        setsReps: "3×30–40 m",
        startLoad: "16–24 kg c/u",
        video: "https://www.youtube.com/watch?v=Fkzk_RqlYig",
        progression: "+2 kg c/u o +5 m",
        alt: [
          { name: "Carry con kettlebells", note: "Mismo estímulo." },
        ],
      },
    ],
  },
  {
    dayKey: "miercoles",
    dayLabel: "Miércoles",
    focus: "Tirón (Espalda/Bíceps/Postura)",
    exercises: [
      {
        id: "wed_deadlift",
        name: "Peso muerto (convencional o sumo)",
        setsReps: "4×4–6",
        startLoad: "35–60 kg",
        video: "https://www.youtube.com/watch?v=ytGaGIn3SjE",
        progression: "6 en todas → +5 kg",
        alt: [
          { name: "Peso muerto con trap bar", note: "Más cómodo para espalda." },
        ],
      },
      {
        id: "wed_latpulldown",
        name: "Jalón al pecho",
        setsReps: "4×6–10",
        startLoad: "30–50 kg",
        video: "https://www.youtube.com/watch?v=CAwf7n6Luuc",
        progression: "10 → +5 kg",
        alt: [
          { name: "Dominada asistida", note: "Excelente progresión." },
        ],
      },
      {
        id: "wed_row",
        name: "Remo (máquina o barra)",
        setsReps: "4×8–10",
        startLoad: "Máquina 30–55 kg / Barra 25–40 kg",
        video: "https://www.youtube.com/watch?v=GZbfZ033f74",
        progression: "10 → +5 kg",
        alt: [
          { name: "Remo en polea baja", note: "Muy común en Smart Fit." },
        ],
      },
      {
        id: "wed_1armrow",
        name: "Remo a 1 mano (mancuerna)",
        setsReps: "3×10–12",
        startLoad: "14–22 kg",
        video: "https://www.youtube.com/watch?v=pYcpY20QaE8",
        progression: "12 → +1–2 kg",
        alt: [
          { name: "Remo 1 mano en polea", note: "Más tensión constante." },
        ],
      },
      {
        id: "wed_facepull",
        name: "Face pull",
        setsReps: "3×12–15",
        startLoad: "10–20 kg",
        video: "https://www.youtube.com/watch?v=rep-qVOkqgk",
        progression: "15 → +2.5–5 kg",
        alt: [
          { name: "Reverse fly en máquina", note: "Gran alternativa de deltoide posterior." },
        ],
      },
      {
        id: "wed_curl",
        name: "Curl de bíceps",
        setsReps: "3×10–12",
        startLoad: "Barra Z 10–20 kg / DB 6–10 kg",
        video: "https://www.youtube.com/watch?v=kwG2ipFRgfo",
        progression: "12 → +1–2 kg",
        alt: [
          { name: "Curl en máquina", note: "Súper controlado." },
        ],
      },
    ],
  },
  {
    dayKey: "jueves",
    dayLabel: "Jueves",
    focus: "Pierna/Glúteo (volumen + unilateral)",
    exercises: [
      {
        id: "thu_legpress",
        name: "Prensa 45°",
        setsReps: "4×10–12",
        startLoad: "80–160 kg",
        video: "https://www.youtube.com/watch?v=IZxyjW7MPJQ",
        progression: "12 → +10 kg",
        alt: [
          { name: "Prensa horizontal", note: "Igual de efectiva." },
        ],
      },
      {
        id: "thu_bulgarian",
        name: "Sentadilla búlgara (DB)",
        setsReps: "3×8–10 por pierna",
        startLoad: "8–14 kg c/u",
        video: "https://www.youtube.com/watch?v=2C-uNgKwPLE",
        progression: "10 → +1–2 kg c/u",
        alt: [
          { name: "Split squat en Smith", note: "Más estable." },
        ],
      },
      {
        id: "thu_hipthrust",
        name: "Hip thrust",
        setsReps: "3×10–12",
        startLoad: "40–75 kg",
        video: "https://www.youtube.com/watch?v=SEdqd1n0cvg",
        progression: "12 → +5 kg",
        alt: [
          { name: "Hip thrust en máquina", note: "Muy cómodo para progresar." },
        ],
      },
      {
        id: "thu_goodmorning",
        name: "Buenos días (barra ligera)",
        setsReps: "3×10",
        startLoad: "15–25 kg",
        video: "https://www.youtube.com/watch?v=vKPGea75E4w",
        progression: "+2.5 kg si técnica perfecta",
        alt: [
          { name: "Extensión lumbar (back extension)", note: "Control y glúteo." },
        ],
      },
      {
        id: "thu_stepups",
        name: "Step-ups (DB)",
        setsReps: "3×10 por pierna",
        startLoad: "8–12 kg c/u",
        video: "https://www.youtube.com/watch?v=dQqApCGd5Ss",
        progression: "+1–2 kg c/u",
        alt: [
          { name: "Subidas sin peso", note: "Perfecto para técnica/rodilla." },
        ],
      },
      {
        id: "thu_calves",
        name: "Gemelos sentado",
        setsReps: "4×12–15",
        startLoad: "20–45 kg",
        video: "https://www.youtube.com/watch?v=YMmgqO8Jo-k",
        progression: "15 → +5 kg",
        alt: [
          { name: "Gemelos en Smith", note: "Si no hay máquina." },
        ],
      },
    ],
  },
  {
    dayKey: "viernes",
    dayLabel: "Viernes",
    focus: "Full Body (compuestos + acabado)",
    exercises: [
      {
        id: "fri_frontsquat",
        name: "Sentadilla frontal (o goblet)",
        setsReps: "4×6–10",
        startLoad: "Frontal 20–35 kg / Goblet 18–30 kg",
        video: "https://www.youtube.com/watch?v=tlfahNdNPPI",
        progression: "10 → +2.5–5 kg",
        alt: [
          { name: "Goblet squat", note: "Muy práctica y segura." },
        ],
      },
      {
        id: "fri_bench",
        name: "Press banca / inclinado",
        setsReps: "4×6–10",
        startLoad: "20–35 kg (barra) / DB 10–16 kg c/u",
        video: "https://www.youtube.com/watch?v=rT7DgCr-3pg",
        progression: "10 → +2.5 kg",
        alt: [
          { name: "Chest press en máquina", note: "Excelente si hay fila." },
        ],
      },
      {
        id: "fri_row",
        name: "Remo en polea (o barra)",
        setsReps: "4×8–12",
        startLoad: "Polea 30–55 kg",
        video: "https://www.youtube.com/watch?v=IzoCF_b3cIY",
        progression: "12 → +5 kg",
        alt: [
          { name: "Remo en máquina", note: "Mismo patrón, más fácil de montar." },
        ],
      },
      {
        id: "fri_rdl",
        name: "Peso muerto rumano",
        setsReps: "3×8–10",
        startLoad: "25–45 kg",
        video: "https://www.youtube.com/watch?v=2SHsk9AzdjA",
        progression: "10 → +2.5–5 kg",
        alt: [
          { name: "RDL con mancuernas", note: "Rápido y efectivo." },
        ],
      },
      {
        id: "fri_pushpress",
        name: "Push press / press militar",
        setsReps: "3×8–10",
        startLoad: "20–30 kg",
        video: "https://www.youtube.com/watch?v=iaBVSJm78ko",
        progression: "10 → +2.5 kg",
        alt: [
          { name: "Press militar en máquina", note: "Muy estable." },
        ],
      },
      {
        id: "fri_treadmill",
        name: "Caminadora inclinada (zona 2)",
        setsReps: "10–15 min",
        startLoad: "Incl 6–10 / 4.5–5.8 km/h",
        video: "https://www.youtube.com/watch?v=1i3Vrd95wWg",
        progression: "+1 min o +1 inclinación",
        alt: [
          { name: "Bici estática zona 2", note: "Bajo impacto." },
        ],
      },
    ],
  },
];

const DAY_ORDER = ["lunes", "martes", "miercoles", "jueves", "viernes"];

function safeParse(json) {
  try {
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function todayKey() {
  const d = new Date();
  const day = d.getDay();
  const map = { 1: "lunes", 2: "martes", 3: "miercoles", 4: "jueves", 5: "viernes" };
  return map[day] ?? "lunes";
}

function isoDate(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function addDays(date, n) {
  const d = new Date(date);
  d.setDate(d.getDate() + n);
  return d;
}

function mondayOfWeek(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day; // Monday start
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function pct(n, d) {
  if (!d) return 0;
  return Math.round((n / d) * 100);
}

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

function parseSuggestedIncrement(progressionText) {
  // crude helper to show next step, optional
  return progressionText;
}

function getExerciseById(id) {
  for (const day of ROUTINE) {
    const found = day.exercises.find((e) => e.id === id);
    if (found) return found;
  }
  return null;
}

function formatHistoryRow(entry) {
  // entry: {date, load, notes}
  return `${entry.date} • ${entry.load || "—"}${entry.notes ? ` • ${entry.notes}` : ""}`;
}

function ExerciseRow({
  ex,
  checked,
  onToggle,
  onOpen,
  notes,
  onNotesChange,
  actualLoad,
  onActualLoadChange,
  onSaveToHistory,
  showAlternatives,
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      className={classNames(
        "rounded-2xl border p-3 sm:p-4 shadow-sm bg-white",
        checked ? "border-emerald-200" : "border-slate-200"
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={onToggle}
          className="mt-0.5 shrink-0"
          aria-label={checked ? "Marcar como no hecho" : "Marcar como hecho"}
        >
          {checked ? (
            <CheckCircle2 className="h-6 w-6" />
          ) : (
            <Circle className="h-6 w-6" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-slate-900 truncate">{ex.name}</p>
            <Badge variant="secondary" className="rounded-xl">
              {ex.setsReps}
            </Badge>
          </div>

          <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-xs text-slate-500">Peso sugerido</p>
              <p className="text-sm font-medium text-slate-900">{ex.startLoad}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-xs text-slate-500">Progresión</p>
              <p className="text-sm font-medium text-slate-900">
                {parseSuggestedIncrement(ex.progression)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-2">
              <p className="text-xs text-slate-500">Peso real (hoy)</p>
              <Input
                value={actualLoad}
                onChange={(e) => onActualLoadChange(e.target.value)}
                placeholder="Ej: 40 kg"
                className="mt-1 h-9 rounded-xl"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              variant="secondary"
              className="rounded-2xl"
              onClick={onOpen}
            >
              <Play className="h-4 w-4 mr-2" /> Ver video
            </Button>
            <a
              href={ex.video}
              target="_blank"
              rel="noreferrer"
              className="inline-flex"
            >
              <Button variant="outline" className="rounded-2xl">
                <ExternalLink className="h-4 w-4 mr-2" /> Abrir enlace
              </Button>
            </a>
            <Button
              variant="outline"
              className="rounded-2xl"
              onClick={onSaveToHistory}
            >
              <History className="h-4 w-4 mr-2" /> Guardar al historial
            </Button>
          </div>

          <div className="mt-3">
            <p className="text-xs text-slate-500">Notas</p>
            <Input
              value={notes}
              onChange={(e) => onNotesChange(e.target.value)}
              placeholder="Ej: RIR 2, me sentí fuerte, cuidar rodilla derecha..."
              className="mt-1 h-9 rounded-xl"
            />
          </div>

          {showAlternatives && ex.alt?.length ? (
            <div className="mt-3 rounded-2xl border bg-white p-3">
              <p className="text-sm font-semibold text-slate-900">Alternativas (Smart Fit)</p>
              <div className="mt-2 space-y-2">
                {ex.alt.map((a) => (
                  <div key={a.name} className="rounded-xl bg-slate-50 p-2">
                    <p className="text-sm font-medium text-slate-900">{a.name}</p>
                    <p className="text-xs text-slate-600">{a.note}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

function VideoDialog({ open, onOpenChange, videoUrl, title }) {
  const embedUrl = useMemo(() => {
    if (!videoUrl) return "";
    try {
      const u = new URL(videoUrl);
      const v = u.searchParams.get("v");
      if (u.hostname.includes("youtube.com") && v) return `https://www.youtube.com/embed/${v}`;
      if (u.hostname.includes("youtu.be")) {
        const id = u.pathname.replace("/", "");
        return `https://www.youtube.com/embed/${id}`;
      }
      return videoUrl;
    } catch {
      return videoUrl;
    }
  }, [videoUrl]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Play className="h-5 w-5" /> {title}
          </DialogTitle>
        </DialogHeader>
        <div className="aspect-video w-full overflow-hidden rounded-2xl border bg-black">
          {embedUrl ? (
            <iframe
              className="h-full w-full"
              src={embedUrl}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center text-white">No hay video</div>
          )}
        </div>
        <div className="flex justify-end">
          <a href={videoUrl} target="_blank" rel="noreferrer">
            <Button className="rounded-2xl">
              <ExternalLink className="h-4 w-4 mr-2" /> Abrir en YouTube
            </Button>
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function TimerCard({ defaults, onDefaultsChange }) {
  const [running, setRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(defaults.compound);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);

  useEffect(() => {
    setSecondsLeft(defaults.compound);
  }, [defaults.compound]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <Timer className="h-5 w-5" /> Cronómetro de descansos
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="rounded-2xl bg-slate-50 p-3 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Tiempo</p>
            <p className="text-2xl font-bold tabular-nums text-slate-900">{mm}:{ss}</p>
          </div>
          <div className="flex gap-2">
            <Button className="rounded-2xl" onClick={() => setRunning(true)} disabled={running}>
              Iniciar
            </Button>
            <Button
              variant="secondary"
              className="rounded-2xl"
              onClick={() => setRunning(false)}
            >
              Pausar
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            className="rounded-2xl"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(defaults.accessory);
            }}
          >
            60–90s (accesorio)
          </Button>
          <Button
            variant="outline"
            className="rounded-2xl"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(defaults.compound);
            }}
          >
            90–150s (compuesto)
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-2xl border bg-white p-3">
            <p className="text-xs text-slate-500">Compuestos (seg)</p>
            <Input
              value={defaults.compound}
              onChange={(e) => onDefaultsChange({ ...defaults, compound: Number(e.target.value || 0) })}
              className="mt-1 h-9 rounded-xl"
              inputMode="numeric"
            />
          </div>
          <div className="rounded-2xl border bg-white p-3">
            <p className="text-xs text-slate-500">Accesorios (seg)</p>
            <Input
              value={defaults.accessory}
              onChange={(e) => onDefaultsChange({ ...defaults, accessory: Number(e.target.value || 0) })}
              className="mt-1 h-9 rounded-xl"
              inputMode="numeric"
            />
          </div>
        </div>

        <Button
          variant="secondary"
          className="rounded-2xl w-full"
          onClick={() => {
            setRunning(false);
            setSecondsLeft(defaults.compound);
          }}
        >
          Reiniciar
        </Button>
      </CardContent>
    </Card>
  );
}

function Calendar12Weeks({ startDate, selectedDate, onSelectDate }) {
  const start = useMemo(() => mondayOfWeek(new Date(startDate)), [startDate]);

  const weeks = useMemo(() => {
    const out = [];
    for (let w = 0; w < 12; w++) {
      const weekStart = addDays(start, w * 7);
      const days = [];
      for (let i = 0; i < 7; i++) {
        const d = addDays(weekStart, i);
        days.push(d);
      }
      out.push({ week: w + 1, weekStart, days });
    }
    return out;
  }, [start]);

  const selectedIso = isoDate(new Date(selectedDate));

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <CalendarDays className="h-5 w-5" /> Calendario (12 semanas)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-sm text-slate-700">
          Selecciona una fecha para registrar tu sesión.
        </div>

        <div className="space-y-3">
          {weeks.map((w) => (
            <div key={w.week} className="rounded-2xl border bg-white p-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-900">Semana {w.week}</p>
                <p className="text-xs text-slate-500">
                  {isoDate(w.weekStart)}
                </p>
              </div>
              <div className="mt-2 grid grid-cols-7 gap-1">
                {w.days.map((d) => {
                  const iso = isoDate(d);
                  const isSelected = iso === selectedIso;
                  return (
                    <button
                      key={iso}
                      onClick={() => onSelectDate(iso)}
                      className={classNames(
                        "h-9 rounded-xl border text-xs",
                        isSelected
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                      )}
                      title={iso}
                    >
                      {d.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function HistoryPanel({ history, onClearHistory }) {
  const flat = useMemo(() => {
    const rows = [];
    for (const [exId, entries] of Object.entries(history || {})) {
      const ex = getExerciseById(exId);
      for (const e of entries) {
        rows.push({ exId, exName: ex?.name ?? exId, ...e });
      }
    }
    rows.sort((a, b) => (a.date < b.date ? 1 : -1));
    return rows;
  }, [history]);

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-base sm:text-lg flex items-center gap-2">
          <History className="h-5 w-5" /> Historial de cargas
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-700">
            Guarda tu “peso real (hoy)” y notas por fecha.
          </p>
          <Button variant="destructive" className="rounded-2xl" onClick={onClearHistory}>
            Limpiar
          </Button>
        </div>

        {flat.length === 0 ? (
          <div className="rounded-2xl border bg-white p-4 text-sm text-slate-600">
            Aún no hay registros. Usa “Guardar al historial” en un ejercicio.
          </div>
        ) : (
          <div className="space-y-2 max-h-[420px] overflow-auto pr-1">
            {flat.map((r, idx) => (
              <div key={`${r.exId}-${r.date}-${idx}`} className="rounded-2xl border bg-white p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{r.exName}</p>
                    <p className="text-xs text-slate-500">{r.date}</p>
                  </div>
                  <Badge className="rounded-xl" variant="secondary">
                    {r.load || "—"}
                  </Badge>
                </div>
                {r.notes ? <p className="mt-2 text-sm text-slate-700">{r.notes}</p> : null}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function App() {
  const [selectedDay, setSelectedDay] = useState(todayKey());
  const [search, setSearch] = useState("");
  const [sortMode, setSortMode] = useState("default");

  const [videoOpen, setVideoOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");

  const [selectedDate, setSelectedDate] = useState(isoDate(new Date()));
  const [programStartDate, setProgramStartDate] = useState(() => isoDate(mondayOfWeek(new Date())));

  const [state, setState] = useState(() => {
    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    const parsed = raw ? safeParse(raw) : null;
    return (
      parsed ?? {
        // completion is date-scoped: completed[date][exerciseId] = true
        completed: {},
        // notes per exerciseId (latest)
        notes: {},
        // actual load per exerciseId (latest)
        actualLoad: {},
        // history per exerciseId: [{date, load, notes}]
        history: {},
        // rest timer defaults
        timerDefaults: { compound: 120, accessory: 75 },
        // UI preferences
        showAlternatives: true,
      }
    );
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const day = useMemo(() => ROUTINE.find((d) => d.dayKey === selectedDay) ?? ROUTINE[0], [selectedDay]);

  const dateCompletedMap = useMemo(() => {
    return state.completed?.[selectedDate] ?? {};
  }, [state.completed, selectedDate]);

  const filteredExercises = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = day.exercises.filter((ex) => {
      if (!q) return true;
      return (
        ex.name.toLowerCase().includes(q) ||
        ex.setsReps.toLowerCase().includes(q) ||
        ex.startLoad.toLowerCase().includes(q)
      );
    });

    if (sortMode === "done_first") {
      list = [...list].sort((a, b) => {
        const ca = !!dateCompletedMap[a.id];
        const cb = !!dateCompletedMap[b.id];
        return ca === cb ? 0 : ca ? -1 : 1;
      });
    }

    if (sortMode === "todo_first") {
      list = [...list].sort((a, b) => {
        const ca = !!dateCompletedMap[a.id];
        const cb = !!dateCompletedMap[b.id];
        return ca === cb ? 0 : ca ? 1 : -1;
      });
    }

    return list;
  }, [day.exercises, search, sortMode, dateCompletedMap]);

  const completedCount = useMemo(() => {
    return day.exercises.reduce((acc, ex) => acc + (dateCompletedMap[ex.id] ? 1 : 0), 0);
  }, [day.exercises, dateCompletedMap]);

  const progress = useMemo(() => {
    const total = day.exercises.length;
    return pct(completedCount, total);
  }, [completedCount, day.exercises.length]);

  const resetDayForDate = () => {
    setState((s) => {
      const next = { ...s, completed: { ...(s.completed || {}) } };
      next.completed[selectedDate] = {};
      return next;
    });
  };

  const resetAll = () => {
    setState({
      completed: {},
      notes: {},
      actualLoad: {},
      history: {},
      timerDefaults: { compound: 120, accessory: 75 },
      showAlternatives: true,
    });
  };

  const markAllDone = () => {
    setState((s) => {
      const next = { ...s, completed: { ...(s.completed || {}) } };
      const map = { ...(next.completed[selectedDate] || {}) };
      for (const ex of day.exercises) map[ex.id] = true;
      next.completed[selectedDate] = map;
      return next;
    });
  };

  const openVideo = (ex) => {
    setVideoTitle(ex.name);
    setVideoUrl(ex.video);
    setVideoOpen(true);
  };

  const toggleExercise = (exId) => {
    setState((s) => {
      const next = { ...s, completed: { ...(s.completed || {}) } };
      const map = { ...(next.completed[selectedDate] || {}) };
      map[exId] = !map[exId];
      next.completed[selectedDate] = map;
      return next;
    });
  };

  const saveToHistory = (exId) => {
    const load = state.actualLoad?.[exId] ?? "";
    const notes = state.notes?.[exId] ?? "";

    setState((s) => {
      const next = { ...s, history: { ...(s.history || {}) } };
      const arr = [...(next.history[exId] || [])];
      arr.push({ date: selectedDate, load, notes });
      next.history[exId] = arr;
      return next;
    });
  };

  const clearHistory = () => {
    setState((s) => ({ ...s, history: {} }));
  };

  // Calendar helper: auto-suggest day tab based on selected date (Mon-Fri)
  useEffect(() => {
    const d = new Date(selectedDate);
    const map = { 1: "lunes", 2: "martes", 3: "miercoles", 4: "jueves", 5: "viernes" };
    const key = map[d.getDay()];
    if (key) setSelectedDay(key);
  }, [selectedDate]);

  const weekIndex = useMemo(() => {
    const start = mondayOfWeek(new Date(programStartDate));
    const sel = mondayOfWeek(new Date(selectedDate));
    const diffDays = Math.round((sel - start) / (1000 * 60 * 60 * 24));
    const w = Math.floor(diffDays / 7) + 1;
    return Math.max(1, Math.min(12, w));
  }, [programStartDate, selectedDate]);

  return (
    <div className="min-h-screen bg-slate-50">
      <VideoDialog
        open={videoOpen}
        onOpenChange={setVideoOpen}
        videoUrl={videoUrl}
        title={videoTitle}
      />

      <div className="mx-auto max-w-6xl p-4 sm:p-6">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-2xl bg-white border shadow-sm flex items-center justify-center">
                  <Dumbbell className="h-5 w-5" />
                </div>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{PROGRAM_META.title}</h1>
                  <p className="text-sm text-slate-600">{PROGRAM_META.subtitle}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2">
                    <Badge variant="secondary" className="rounded-xl">
                      <Flame className="h-3.5 w-3.5 mr-1" /> Semana {weekIndex} / 12
                    </Badge>
                    <Badge variant="secondary" className="rounded-xl">
                      Fecha: {selectedDate}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-2xl">
                  <Settings className="h-4 w-4 mr-2" /> Ajustes
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-2xl">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5" /> Preferencias
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-3">
                  <div className="rounded-2xl border bg-white p-3">
                    <p className="text-sm font-semibold">Inicio del programa (lunes)</p>
                    <p className="text-xs text-slate-600">Esto define tu calendario de 12 semanas.</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Input
                        type="date"
                        value={programStartDate}
                        onChange={(e) => setProgramStartDate(e.target.value)}
                        className="h-10 rounded-2xl"
                      />
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-white p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold">Mostrar alternativas Smart Fit</p>
                        <p className="text-xs text-slate-600">Sugerencias cuando el equipo está ocupado.</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={!!state.showAlternatives}
                          onCheckedChange={(v) => setState((s) => ({ ...s, showAlternatives: v }))}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border bg-white p-3">
                    <p className="text-sm font-semibold">Reinicios</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Button variant="secondary" className="rounded-2xl" onClick={resetDayForDate}>
                        <RefreshCcw className="h-4 w-4 mr-2" /> Reiniciar (fecha)
                      </Button>
                      <Button variant="destructive" className="rounded-2xl" onClick={resetAll}>
                        <RefreshCcw className="h-4 w-4 mr-2" /> Reiniciar todo
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="rounded-2xl shadow-sm lg:col-span-2">
              <CardHeader className="pb-2">
                <CardTitle className="text-base sm:text-lg">Reglas rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {PROGRAM_META.rules.map((r) => (
                  <div key={r.title} className="rounded-2xl bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-slate-900">{r.title}</p>
                    <p className="text-sm text-slate-700">{r.text}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <TimerCard
              defaults={state.timerDefaults}
              onDefaultsChange={(v) => setState((s) => ({ ...s, timerDefaults: v }))}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-1">
              <Calendar12Weeks
                startDate={programStartDate}
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
              />
            </div>

            <div className="lg:col-span-2">
              <Tabs value={selectedDay} onValueChange={setSelectedDay}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <TabsList className="rounded-2xl">
                    {ROUTINE.map((d) => (
                      <TabsTrigger key={d.dayKey} value={d.dayKey} className="rounded-2xl">
                        {d.dayLabel}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
                    <div className="relative">
                      <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                      <Input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar ejercicio..."
                        className="pl-9 h-10 rounded-2xl"
                      />
                    </div>

                    <Select value={sortMode} onValueChange={setSortMode}>
                      <SelectTrigger className="h-10 rounded-2xl w-full sm:w-[200px]">
                        <SelectValue placeholder="Orden" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="default">Orden normal</SelectItem>
                        <SelectItem value="todo_first">Pendientes primero</SelectItem>
                        <SelectItem value="done_first">Hechos primero</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="mt-4">
                  <Card className="rounded-2xl shadow-sm">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base sm:text-lg">
                        {day.dayLabel} — {day.focus}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between text-sm text-slate-700">
                            <span>
                              Progreso del día: <b>{completedCount}</b> / {day.exercises.length}
                            </span>
                            <span className="tabular-nums">{progress}%</span>
                          </div>
                          <Progress value={progress} className="mt-2" />
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button className="rounded-2xl" onClick={markAllDone}>
                          <CheckCircle2 className="h-4 w-4 mr-2" /> Marcar todo hecho
                        </Button>
                        <Button variant="secondary" className="rounded-2xl" onClick={resetDayForDate}>
                          <RefreshCcw className="h-4 w-4 mr-2" /> Reiniciar (fecha)
                        </Button>
                      </div>

                      <div className="mt-4 space-y-3">
                        <AnimatePresence>
                          {filteredExercises.map((ex) => (
                            <ExerciseRow
                              key={ex.id}
                              ex={ex}
                              checked={!!dateCompletedMap[ex.id]}
                              onToggle={() => toggleExercise(ex.id)}
                              onOpen={() => openVideo(ex)}
                              notes={state.notes?.[ex.id] ?? ""}
                              onNotesChange={(val) =>
                                setState((s) => ({
                                  ...s,
                                  notes: { ...(s.notes || {}), [ex.id]: val },
                                }))
                              }
                              actualLoad={state.actualLoad?.[ex.id] ?? ""}
                              onActualLoadChange={(val) =>
                                setState((s) => ({
                                  ...s,
                                  actualLoad: { ...(s.actualLoad || {}), [ex.id]: val },
                                }))
                              }
                              onSaveToHistory={() => saveToHistory(ex.id)}
                              showAlternatives={!!state.showAlternatives}
                            />
                          ))}
                        </AnimatePresence>

                        {filteredExercises.length === 0 ? (
                          <div className="rounded-2xl border bg-white p-6 text-center">
                            <p className="text-slate-700 font-medium">No se encontraron ejercicios.</p>
                            <p className="text-sm text-slate-500">Prueba con otra palabra.</p>
                          </div>
                        ) : null}
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {ROUTINE.map((d) => (
                  <TabsContent key={d.dayKey} value={d.dayKey} />
                ))}
              </Tabs>

              <div className="mt-4">
                <HistoryPanel history={state.history} onClearHistory={clearHistory} />
              </div>
            </div>
          </div>

          <div className="text-xs text-slate-500 pb-6">
            *Tus datos se guardan en este dispositivo (localStorage). Si cambias de celular/PC, no se transfieren.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
