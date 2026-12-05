import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Bike, Car, Check, ChevronDown, TreeDeciduous, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { VOICE } from "@/lib/voice";
import { MEASURES, N_MAX, N_MIN, SUSPENSION_THRESHOLD, bayLayout, bikeReplacement, costExample, parseWhole, suspendable, type BayState } from "@/lib/stellplatz-check";

const ANLIEGEN = "Stellplatzreduzierungscheck";
const COST_MAX = 1_000_000;
/** Beispielwert für die ausgegraute Vorschau, solange keine Zahl eingegeben ist. */
const PREVIEW_N = 40;

const SOURCES = [
  { label: "Anlage 4: Maßnahmen zur Verringerung des Kfz-Verkehrs", href: "https://www.duesseldorf.de/stadtrecht/6/60-1/601044-massnahmen-zur-verringerung-des-kfz-verkehrs-satzung-der-landeshauptstadt-duesseldorf-ueber-die-herstellung-von-stellplaetzen-und-garagen-sowie-von-abstellplaetzen-fuer-fahrraeder-nach-48-bauordnung-nrw-stellplatzsatzung" },
  { label: "Stellplatzsatzung der Landeshauptstadt Düsseldorf (§§ 1 bis 7)", href: "https://www.duesseldorf.de/stadtrecht/6/60-1/60104-satzung-der-landeshauptstadt-duesseldorf-ueber-die-herstellung-von-stellplaetzen-und-garagen-sowie-von-abstellplaetzen-fuer-fahrraeder-nach-48-bauordnung-nrw-stellplatzsatzung" },
];

const fmt = (n: number) => n.toLocaleString("de-DE");
const plaetze = (n: number) => `${fmt(n)} ${n === 1 ? "Stellplatz" : "Stellplätze"}`;

/** Zählt nach dem ersten Rendern weich zum neuen Wert; ohne Bewegung, wenn der Besucher das so eingestellt hat. */
function useCountUp(target: number): number {
  const [shown, setShown] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const start = current.current;
    if (start === target) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      current.current = target;
      setShown(target);
      return;
    }
    let frame = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 450);
      const value = Math.round(start + (target - start) * (1 - (1 - p) ** 3));
      current.current = value;
      setShown(value);
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return shown;
}

function Stage({ label, value, tone, prefix }: { label: string; value: number; tone: string; prefix?: string | undefined }) {
  const shown = useCountUp(value);
  return (
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 leading-none">
        {prefix ? <span className="mr-2 text-sm text-muted-foreground">{prefix}</span> : null}
        <span className={cn("text-5xl font-extralight tabular-nums sm:text-6xl", tone)}>{fmt(shown)}</span>
      </p>
    </div>
  );
}

const ICON = "absolute inset-0 m-auto size-[62%] transition-all duration-500 ease-out motion-reduce:transition-none";

function Bay({ state, showTimesFour }: { state: BayState; showTimesFour: boolean }) {
  return (
    <div className={cn("relative aspect-[3/4] border-l border-t border-white shadow-[1px_0_0_0_white] transition-colors duration-500 motion-reduce:transition-none", state === "green" && "bg-[#4CB398]/30", state === "bike" && "bg-[#3898A3]/20")}>
      <Car strokeWidth={1.5} className={cn(ICON, "text-[#3B3B3B]", state === "car" ? "opacity-100" : "-translate-y-2 opacity-0")} />
      <TreeDeciduous strokeWidth={1.5} className={cn(ICON, "text-[#2f8a72]", state === "green" ? "scale-100 opacity-100" : "scale-75 opacity-0")} />
      <Bike strokeWidth={1.5} className={cn(ICON, "text-[#3898A3]", state === "bike" ? "scale-100 opacity-100" : "scale-75 opacity-0", showTimesFour && "sm:-translate-y-1.5")} />
      {showTimesFour && (
        <span className={cn("absolute inset-x-0 bottom-0.5 hidden text-center text-[10px] font-medium leading-none text-[#3898A3] transition-opacity duration-500 motion-reduce:transition-none sm:block", state === "bike" ? "opacity-100" : "opacity-0")}>×4</span>
      )}
    </div>
  );
}

function LegendItem({ className, children }: { className: string; children: string }) {
  return (
    <li className="flex items-center gap-2">
      <span className={cn("size-3 shrink-0 border border-white", className)} />
      {children}
    </li>
  );
}

export function StellplatzCheck() {
  const uid = useId();
  const [nRaw, setNRaw] = useState("");
  const [costRaw, setCostRaw] = useState("");
  const [largeWorkforce, setLargeWorkforce] = useState(false);
  const [selected, setSelected] = useState<readonly string[]>([]);
  const [bike, setBike] = useState(false);
  const [open, setOpen] = useState(false);

  const n = parseWhole(nRaw, N_MIN, N_MAX);
  const nInvalid = nRaw.trim() !== "" && n === null;
  const cost = parseWhole(costRaw, 1, COST_MAX);
  const costInvalid = costRaw.trim() !== "" && cost === null;

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const onWorkforce = (on: boolean) => {
    setLargeWorkforce(on);
    if (!on) setSelected((s) => s.filter((id) => !MEASURES.find((m) => m.id === id)?.needsLargeWorkforce));
  };
  const onListKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
    const at = items.findIndex((el) => el === document.activeElement);
    const next = items[(at + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length];
    next?.focus();
  };

  const chosen = MEASURES.filter((m) => selected.includes(m.id));
  const isPreview = n === null;
  const shownN = n ?? PREVIEW_N;
  const layout = bayLayout(shownN, chosen.length, bike);
  const applies = suspendable(shownN) !== null;
  const bikeResult = bikeReplacement(shownN);
  const summary = `Von ${fmt(shownN)} Stellplätzen: ${fmt(layout.suspended)} aussetzbar nach § 3 Abs. 7, ${fmt(layout.replaced)} durch Fahrradabstellplätze ersetzt, ${fmt(layout.remaining)} bleiben Kfz-Stellplätze.`;

  return (
    <div>
      <div className="max-w-2xl space-y-5 leading-8 text-muted-foreground">
        <p>Wie viel Spielraum eine Stellplatzsatzung lässt, zeigt dieser Check an einem Beispiel: der Stellplatzsatzung der Landeshauptstadt Düsseldorf. Sie listet in einer eigenen Anlage auf, welche Maßnahmen den Stellplatzbedarf verringern können.</p>
        <p className="border-l-2 border-primary pl-4 text-foreground">Düsseldorf ist nur das Anschauungsbeispiel und gehört nicht zu meinem Einsatzgebiet. In Ihrer Kommune gelten eigene Regeln.</p>
      </div>

      <Card className="mt-10 rounded-none border-border bg-background shadow-none">
        <CardContent className="grid gap-10 p-5 sm:p-7">
          <fieldset className="grid gap-6 sm:grid-cols-2">
            <legend className="eyebrow mb-5">1 · Ihr Projekt</legend>
            <div>
              <Label htmlFor={`${uid}-n`}>Notwendige Kfz-Stellplätze nach Regelschlüssel</Label>
              <Input id={`${uid}-n`} type="number" inputMode="numeric" min={N_MIN} max={N_MAX} step={1} placeholder={`z. B. ${PREVIEW_N}`} value={nRaw} onChange={(e) => setNRaw(e.target.value)} aria-invalid={nInvalid} aria-describedby={`${uid}-n-hint`} className="mt-2" />
              <p id={`${uid}-n-hint`} className={`mt-2 text-sm leading-6 ${nInvalid ? "text-destructive" : "text-muted-foreground"}`}>
                {nInvalid ? `Bitte eine ganze Zahl von ${N_MIN} bis ${fmt(N_MAX)} eingeben.` : "Ganze Zahl aus Ihrem Entwurf oder der Satzungsberechnung."}
              </p>
            </div>
            <div>
              <Label htmlFor={`${uid}-cost`}>Ihre Annahme zu den Herstellungskosten je Stellplatz in Euro <span className="font-normal text-muted-foreground">(optional)</span></Label>
              <Input id={`${uid}-cost`} type="text" inputMode="numeric" autoComplete="off" value={costRaw} onChange={(e) => setCostRaw(e.target.value)} aria-invalid={costInvalid} aria-describedby={`${uid}-cost-hint`} className="mt-2" />
              <p id={`${uid}-cost-hint`} className={`mt-2 text-sm leading-6 ${costInvalid ? "text-destructive" : "text-muted-foreground"}`}>
                {costInvalid ? "Bitte einen ganzen Euro-Betrag ohne Nachkommastellen eingeben." : "Leer lassen, wenn Sie keine Kostenanzeige möchten."}
              </p>
            </div>
            <div className="flex items-start gap-3 sm:col-span-2">
              <Checkbox id={`${uid}-wf`} checked={largeWorkforce} onCheckedChange={(v) => onWorkforce(v === true)} className="mt-1" />
              <Label htmlFor={`${uid}-wf`} className="leading-6">Nutzung mit mehr als 50 Beschäftigten</Label>
            </div>
          </fieldset>

          <div className="grid gap-10 lg:grid-cols-2">
            <fieldset className="min-w-0">
              <legend className="eyebrow mb-4">2 · Maßnahmen nach Anlage 4</legend>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button type="button" variant="outline" className="h-12 w-full justify-between rounded-none px-4 text-left font-normal">
                    <span className="truncate">Maßnahmen nach Anlage 4 wählen{chosen.length > 0 ? ` (${chosen.length} gewählt)` : ""}</span>
                    <ChevronDown className={cn("shrink-0 transition-transform motion-reduce:transition-none", open && "rotate-180")} />
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="w-(--radix-popover-trigger-width) min-w-72 max-w-[calc(100vw-2rem)] rounded-none p-0">
                  <div role="group" aria-label="Maßnahmen nach Anlage 4" onKeyDown={onListKey} className="max-h-[55vh] divide-y divide-border overflow-y-auto">
                    {MEASURES.map((m) => {
                      const disabled = Boolean(m.needsLargeWorkforce) && !largeWorkforce;
                      const on = selected.includes(m.id);
                      return (
                        <button key={m.id} type="button" disabled={disabled} aria-pressed={on} onClick={() => toggle(m.id)} className="flex w-full items-start gap-3 px-4 py-3 text-left outline-hidden hover:bg-muted focus-visible:bg-muted disabled:cursor-not-allowed disabled:opacity-60">
                          <span className={cn("mt-0.5 flex size-5 shrink-0 items-center justify-center border", on ? "border-primary bg-primary text-primary-foreground" : "border-border")}>{on ? <Check className="size-3.5" /> : null}</span>
                          <span className="min-w-0">
                            <span className="block font-medium leading-6">{m.title}</span>
                            <span className="block text-sm leading-6 text-muted-foreground">{m.detail}{disabled ? " Erst wählbar, wenn unter „Ihr Projekt“ „Nutzung mit mehr als 50 Beschäftigten“ angekreuzt ist." : ""}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="border-t border-border p-2">
                    <Button type="button" size="sm" className="w-full rounded-none" onClick={() => setOpen(false)}>Fertig</Button>
                  </div>
                </PopoverContent>
              </Popover>

              {chosen.length === 0 ? (
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Noch keine Maßnahme gewählt.</p>
              ) : (
                <ul className="mt-3 flex flex-wrap gap-2" aria-label="Gewählte Maßnahmen">
                  {chosen.map((m) => (
                    <li key={m.id} className="flex items-center gap-1 border border-primary/40 bg-accent py-1 pl-3 pr-1 text-sm text-accent-foreground">
                      {m.title}
                      <button type="button" onClick={() => toggle(m.id)} aria-label={`${m.title} entfernen`} className="flex size-7 items-center justify-center hover:text-primary"><X className="size-4" /></button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6">
                <p className="text-sm font-medium">Nachweis-Stärke: {chosen.length} von {MEASURES.length} Bausteinen</p>
                <div className="mt-2 flex gap-1" aria-hidden="true">
                  {MEASURES.map((m, i) => (
                    <span key={m.id} className={cn("h-2 flex-1 transition-colors duration-300 motion-reduce:transition-none", i < chosen.length ? "bg-primary" : "bg-muted")} />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">Der Check rechnet vorsichtig mit einmal bis zu 10 % nach § 3 Abs. 7. Die Satzung nennt je Maßnahme bis zu 10 %. Ob mehrere Maßnahmen zusammen angerechnet werden, regelt sie nicht ausdrücklich – das entscheidet die Bauaufsicht im Einzelfall. Jede weitere Maßnahme stärkt in jedem Fall die Begründung. Weitergehende Ermäßigungen nur im Einzelfall über ein Gesamtkonzept.</p>
                {chosen.length < 2 && <p className="mt-2 text-sm leading-6 text-muted-foreground">Ein qualifiziertes Mobilitätskonzept bündelt meist mehrere Bausteine.</p>}
              </div>
            </fieldset>

            <fieldset className="min-w-0">
              <legend className="eyebrow mb-5">3 · Fahrradersatz</legend>
              <div className="flex items-start gap-3">
                <Switch id={`${uid}-bike`} checked={bike} onCheckedChange={setBike} aria-describedby={`${uid}-bike-d`} className="mt-0.5" />
                <div>
                  <Label htmlFor={`${uid}-bike`} className="leading-6">Kfz-Stellplätze durch Fahrradabstellplätze ersetzen</Label>
                  <p id={`${uid}-bike-d`} className="mt-1 text-sm leading-6 text-muted-foreground">Nach § 3 Abs. 8: bis zu ein Viertel der Kfz-Stellplätze, je ersetztem Kfz-Stellplatz vier zusätzliche Fahrradabstellplätze. Gilt nicht für Stellplätze für Menschen mit Behinderung.</p>
                </div>
              </div>
            </fieldset>
          </div>

          <div className="border-t border-border pt-8">
            <h3 className="eyebrow">Ergebnis zur Orientierung</h3>
            <p className="sr-only" aria-live="polite">{isPreview ? `Beispiel mit ${PREVIEW_N} Stellplätzen. ` : ""}{summary}</p>
            {isPreview && (
              <p className="mt-4 border-l-2 border-primary pl-4 leading-7">Geben Sie Ihre Zahl ein. Bis dahin sehen Sie ein Beispiel mit {PREVIEW_N} Stellplätzen.</p>
            )}

            <div className={cn("transition-opacity duration-300 motion-reduce:transition-none", isPreview && "opacity-50 grayscale")}>
              <div aria-hidden="true" className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:gap-6">
                <Stage label="Regelbedarf" value={shownN} tone="text-[#3B3B3B]" />
                {chosen.length > 0 && (
                  <>
                    <ArrowRight className="size-6 shrink-0 rotate-90 text-muted-foreground sm:mb-3 sm:rotate-0" />
                    <Stage label="mit Maßnahmen" prefix={applies ? "bis zu" : undefined} value={layout.afterMeasures} tone="text-[#2f8a72]" />
                  </>
                )}
                {bike && (
                  <>
                    <ArrowRight className="size-6 shrink-0 rotate-90 text-muted-foreground sm:mb-3 sm:rotate-0" />
                    <Stage label="mit Fahrradersatz" prefix={layout.replaced > 0 ? "bis zu" : undefined} value={layout.remaining} tone="text-[#3898A3]" />
                  </>
                )}
                <p className="text-muted-foreground sm:mb-2">Kfz-Stellplätze</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">Ob Aussetzung (§ 3 Abs. 7) und Fahrradersatz (§ 3 Abs. 8) nebeneinander angewendet werden können, lässt die Satzung offen. Die Darstellung zeigt beide Wege zur Orientierung.</p>
              {chosen.length === 0 && !bike && <p className="mt-3 text-sm leading-6 text-muted-foreground">Wählen Sie oben Maßnahmen oder den Fahrradersatz, dann zeigt die Grafik, was sich bewegen kann.</p>}

              <div role="img" aria-label={summary} className="mt-6 bg-[#DCDFE0] p-3 sm:p-4">
                <div className="grid grid-cols-8 gap-y-3 sm:grid-cols-10 lg:grid-cols-14">
                  {layout.bays.map((state, i) => (
                    <Bay key={i} state={state} showTimesFour={layout.perSymbol === 1} />
                  ))}
                </div>
              </div>

              <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-x-6">
                <LegendItem className="bg-[#3B3B3B]">Kfz-Stellplatz bleibt notwendig</LegendItem>
                <LegendItem className="bg-[#4CB398]">aussetzbar nach § 3 Abs. 7 (bis zu 10 %)</LegendItem>
                <LegendItem className="bg-[#3898A3]">ersetzt durch je vier Fahrradabstellplätze (§ 3 Abs. 8)</LegendItem>
              </ul>
              {layout.perSymbol > 1 && <p className="mt-2 text-sm text-muted-foreground">1 Symbol = {layout.perSymbol} Stellplätze, Darstellung gerundet.</p>}
            </div>

            <div className="mt-6 space-y-4 text-sm leading-6">
              {chosen.length > 0 && !applies && (
                <p className="text-muted-foreground">§ 3 Abs. 7 greift hier nicht: Die Regel setzt voraus, dass mehr als {SUSPENSION_THRESHOLD} Stellplätze notwendig sind. Bei {shownN === 1 ? "1 Stellplatz" : `${fmt(shownN)} Stellplätzen`} lässt sich darüber nichts aussetzen.</p>
              )}
              {chosen.length > 0 && applies && (
                <p className="text-muted-foreground">0 bis {fmt(layout.suspended)} aussetzbare Stellplätze von {fmt(shownN)} (bis zu 10 % nach § 3 Abs. 7, auf ganze Stellplätze aufgerundet nach § 3 Abs. 5, als Orientierung).</p>
              )}
              {bike && (
                <p className="text-muted-foreground">
                  {bikeResult.replaced === 0
                    ? `Ein Viertel von ${fmt(shownN)} ergibt abgerundet 0: Bei dieser Größe lässt sich rechnerisch kein Kfz-Stellplatz ersetzen.`
                    : `Fahrradersatz nach § 3 Abs. 8: bis zu ${plaetze(bikeResult.replaced)} ersetzbar (ein Viertel von ${fmt(shownN)}, abgerundet). Dafür wären ${fmt(bikeResult.bikeSpaces)} zusätzliche Fahrradabstellplätze nötig (vier je ersetztem Kfz-Stellplatz).`}{" "}
                  Stellplätze für Menschen mit Behinderung sind davon ausgenommen.
                </p>
              )}
              {!isPreview && cost !== null && layout.suspended > 0 && (
                <p>Rechnerischer Kostenbezug Ihrer Annahme (§ 3 Abs. 7): {plaetze(layout.suspended)} mal {fmt(cost)} Euro = {fmt(costExample(layout.suspended, cost))} Euro. <span className="text-muted-foreground">Reines Rechenbeispiel, keine Prognose.</span></p>
              )}
              {!isPreview && cost !== null && layout.replaced > 0 && (
                <p>Rechnerischer Kostenbezug Ihrer Annahme (§ 3 Abs. 8): {plaetze(layout.replaced)} mal {fmt(cost)} Euro = {fmt(costExample(layout.replaced, cost))} Euro. <span className="text-muted-foreground">Reines Rechenbeispiel, keine Prognose. Die Kosten der Fahrradabstellplätze sind nicht gegengerechnet.</span></p>
              )}
              <p className="text-muted-foreground">Wie sich mehrere Maßnahmen zueinander verhalten und was tatsächlich angerechnet wird, entscheidet die Bauaufsicht. Die Satzung sieht in § 3 Abs. 7 vor, dass bis zu 10 % der Stellplätze ausgesetzt werden können, wenn Maßnahmen nach Anlage 4 den Bedarf nachweislich senken und mehr als 10 Stellplätze notwendig sind. Weitergehende Ermäßigungen sind nach Anlage 4 über ein Gesamtkonzept zur Nachhaltigkeit im Einzelfall möglich.</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <Button asChild size="lg"><Link to="/kontakt" search={{ anliegen: ANLIEGEN, zielgruppe: "architektur" }}>Prüfung für mein Projekt anfragen <ArrowRight /></Link></Button>
            <Link to="/kontakt" search={{ anliegen: ANLIEGEN, zielgruppe: "architektur" }} className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">Gespräch zu diesem Thema anfragen</Link>
            <p className="w-full text-sm leading-6 text-muted-foreground">{VOICE.erstgespraech} Ihre Eingaben bleiben in Ihrem Browser: Sie werden weder gespeichert noch übertragen.</p>
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 max-w-2xl space-y-3 leading-7">
        <p>Orientierungshilfe am Beispiel der Düsseldorfer Stellplatzsatzung (Satzung vom 28.08.2019, redaktioneller Stand Oktober 2019). In Ihrer Kommune gelten andere Regeln, auch Landesbauordnung und örtliche Satzung können abweichen. Allgemeine Information, keine Rechtsberatung und keine Zusage der Bauaufsicht. Verbindlich entscheidet die zuständige Bauaufsichtsbehörde. Ich prüfe gern, was in Ihrer Kommune möglich ist.</p>
        <p className="text-sm text-muted-foreground">Quellen:</p>
        <ul className="space-y-1 text-sm">
          {SOURCES.map((s) => (
            <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">{s.label}</a></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
