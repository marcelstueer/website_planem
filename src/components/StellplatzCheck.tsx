import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VOICE } from "@/lib/voice";
import { MEASURES, N_MAX, N_MIN, SUSPENSION_THRESHOLD, bikeReplacement, costExample, parseWhole, suspendable, tenPercentCeil } from "@/lib/stellplatz-check";

const ANLIEGEN = "Stellplatzreduzierungscheck";
const COST_MAX = 1_000_000;
const SOURCES = [
  { label: "Anlage 4: Maßnahmen zur Verringerung des Kfz-Verkehrs", href: "https://www.duesseldorf.de/stadtrecht/6/60-1/601044-massnahmen-zur-verringerung-des-kfz-verkehrs-satzung-der-landeshauptstadt-duesseldorf-ueber-die-herstellung-von-stellplaetzen-und-garagen-sowie-von-abstellplaetzen-fuer-fahrraeder-nach-48-bauordnung-nrw-stellplatzsatzung" },
  { label: "Stellplatzsatzung der Landeshauptstadt Düsseldorf (§§ 1 bis 7)", href: "https://www.duesseldorf.de/stadtrecht/6/60-1/60104-satzung-der-landeshauptstadt-duesseldorf-ueber-die-herstellung-von-stellplaetzen-und-garagen-sowie-von-abstellplaetzen-fuer-fahrraeder-nach-48-bauordnung-nrw-stellplatzsatzung" },
];

const fmt = (n: number) => n.toLocaleString("de-DE");
const plaetze = (n: number) => `${fmt(n)} ${n === 1 ? "Stellplatz" : "Stellplätze"}`;

export function StellplatzCheck() {
  const uid = useId();
  const [nRaw, setNRaw] = useState("");
  const [costRaw, setCostRaw] = useState("");
  const [largeWorkforce, setLargeWorkforce] = useState(false);
  const [selected, setSelected] = useState<readonly string[]>([]);
  const [bike, setBike] = useState(false);

  const n = parseWhole(nRaw, N_MIN, N_MAX);
  const nInvalid = nRaw.trim() !== "" && n === null;
  const cost = parseWhole(costRaw, 1, COST_MAX);
  const costInvalid = costRaw.trim() !== "" && cost === null;

  const toggle = (id: string, on: boolean) => setSelected((s) => (on ? [...s.filter((x) => x !== id), id] : s.filter((x) => x !== id)));
  const onWorkforce = (on: boolean) => {
    setLargeWorkforce(on);
    if (!on) setSelected((s) => s.filter((id) => !MEASURES.find((m) => m.id === id)?.needsLargeWorkforce));
  };

  const chosen = MEASURES.filter((m) => selected.includes(m.id));
  const perMeasure = n === null ? null : tenPercentCeil(n);
  const susp = n === null ? null : suspendable(n);
  const bikeResult = n === null ? null : bikeReplacement(n);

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
              <Input id={`${uid}-n`} type="number" inputMode="numeric" min={N_MIN} max={N_MAX} step={1} value={nRaw} onChange={(e) => setNRaw(e.target.value)} aria-invalid={nInvalid} aria-describedby={`${uid}-n-hint`} className="mt-2" />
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

          <fieldset>
            <legend className="eyebrow mb-2">2 · Maßnahmen nach Anlage 4</legend>
            <p className="mb-5 text-sm leading-6 text-muted-foreground">Je Maßnahme sieht die Satzung bis zu 10 % der notwendigen Pkw-Stellplätze vor.</p>
            <ul className="grid gap-px border border-border bg-border sm:grid-cols-2">
              {MEASURES.map((m) => {
                const disabled = Boolean(m.needsLargeWorkforce) && !largeWorkforce;
                const id = `${uid}-m-${m.id}`;
                return (
                  <li key={m.id} className="flex items-start gap-3 bg-background p-4">
                    <Checkbox id={id} checked={selected.includes(m.id)} disabled={disabled} onCheckedChange={(v) => toggle(m.id, v === true)} aria-describedby={`${id}-d`} className="mt-1" />
                    <div className={disabled ? "opacity-60" : ""}>
                      <Label htmlFor={id} className="leading-6">{m.title}</Label>
                      <p id={`${id}-d`} className="mt-1 text-sm leading-6 text-muted-foreground">
                        {m.detail}
                        {disabled ? " Bitte oben „Nutzung mit mehr als 50 Beschäftigten“ ankreuzen, um diese Maßnahme zu wählen." : ""}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </fieldset>

          <fieldset>
            <legend className="eyebrow mb-5">3 · Fahrradersatz</legend>
            <div className="flex items-start gap-3">
              <Checkbox id={`${uid}-bike`} checked={bike} onCheckedChange={(v) => setBike(v === true)} aria-describedby={`${uid}-bike-d`} className="mt-1" />
              <div>
                <Label htmlFor={`${uid}-bike`} className="leading-6">Kfz-Stellplätze durch Fahrradabstellplätze ersetzen</Label>
                <p id={`${uid}-bike-d`} className="mt-1 text-sm leading-6 text-muted-foreground">Nach § 3 Abs. 8: bis zu ein Viertel der Kfz-Stellplätze, je ersetztem Kfz-Stellplatz vier zusätzliche Fahrradabstellplätze. Gilt nicht für Stellplätze für Menschen mit Behinderung.</p>
              </div>
            </div>
          </fieldset>

          <div aria-live="polite" className="border-t border-border pt-8">
            <h3 className="eyebrow">Ergebnis zur Orientierung</h3>
            {n === null || perMeasure === null || bikeResult === null ? (
              <p className="mt-4 leading-7 text-muted-foreground">Geben Sie oben die Zahl der notwendigen Kfz-Stellplätze ein, dann erscheint hier die Orientierung.</p>
            ) : (
              <div className="mt-5 space-y-8">
                <div>
                  <h4 className="font-medium">Gewählte Maßnahmen</h4>
                  {chosen.length === 0 ? (
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">Noch keine Maßnahme angekreuzt.</p>
                  ) : (
                    <>
                      <ul className="mt-3 divide-y divide-border border-y border-border">
                        {chosen.map((m) => (
                          <li key={m.id} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                            <span>{m.title}</span>
                            <span className="text-sm text-muted-foreground">bis zu 10 % = {susp === null ? "rechnerisch " : ""}bis zu {plaetze(perMeasure)}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">Das ist jeweils eine Obergrenze je Maßnahme, auf ganze Stellplätze aufgerundet (§ 3 Abs. 5 der Satzung). Die Werte werden hier nicht zusammengezählt.{susp === null ? ` Bei höchstens ${SUSPENSION_THRESHOLD} notwendigen Stellplätzen bleibt es beim Rechenwert, weil § 3 Abs. 7 dann nicht greift.` : ""}</p>
                    </>
                  )}
                  {chosen.length < 2 && (
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">Ein qualifiziertes Mobilitätskonzept bündelt meist mehrere Bausteine.</p>
                  )}
                </div>

                <div className="border border-border p-5">
                  <h4 className="font-medium">Spanne nach § 3 Abs. 7</h4>
                  {susp === null ? (
                    <p className="mt-2 leading-7 text-muted-foreground">§ 3 Abs. 7 greift hier nicht: Die Regel setzt voraus, dass mehr als {SUSPENSION_THRESHOLD} Stellplätze notwendig sind. Bei {n === 1 ? "1 Stellplatz" : `${fmt(n)} Stellplätzen`} lässt sich darüber nichts aussetzen.</p>
                  ) : (
                    <p className="mt-2 leading-7">
                      <span className="text-4xl font-extralight text-primary">0 bis {fmt(susp)}</span>{" "}
                      <span className="text-muted-foreground">aussetzbare Stellplätze von {fmt(n)} (bis zu 10 % nach § 3 Abs. 7, als Orientierung)</span>
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-6 text-muted-foreground">Wie sich mehrere Maßnahmen zueinander verhalten und was tatsächlich angerechnet wird, entscheidet die Bauaufsicht. Die Satzung sieht in § 3 Abs. 7 vor, dass bis zu 10 % der Stellplätze ausgesetzt werden können, wenn Maßnahmen nach Anlage 4 den Bedarf nachweislich senken und mehr als 10 Stellplätze notwendig sind. Weitergehende Ermäßigungen sind nach Anlage 4 über ein Gesamtkonzept zur Nachhaltigkeit im Einzelfall möglich.</p>
                  {susp !== null && cost !== null && (
                    <p className="mt-4 text-sm leading-6">Rechnerischer Kostenbezug Ihrer Annahme: {plaetze(susp)} mal {fmt(cost)} Euro = {fmt(costExample(susp, cost))} Euro. <span className="text-muted-foreground">Reines Rechenbeispiel, keine Prognose.</span></p>
                  )}
                </div>

                {bike && (
                  <div className="border border-border p-5">
                    <h4 className="font-medium">Fahrradersatz nach § 3 Abs. 8</h4>
                    {bikeResult.replaced === 0 ? (
                      <p className="mt-2 leading-7 text-muted-foreground">Ein Viertel von {fmt(n)} ergibt abgerundet 0: Bei dieser Größe lässt sich rechnerisch kein Kfz-Stellplatz ersetzen.</p>
                    ) : (
                      <p className="mt-2 leading-7">Bis zu {plaetze(bikeResult.replaced)} ersetzbar (ein Viertel von {fmt(n)}, abgerundet). Dafür wären {fmt(bikeResult.bikeSpaces)} zusätzliche Fahrradabstellplätze nötig (vier je ersetztem Kfz-Stellplatz).</p>
                    )}
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">Stellplätze für Menschen mit Behinderung sind davon ausgenommen.</p>
                    {bikeResult.replaced > 0 && cost !== null && (
                      <p className="mt-4 text-sm leading-6">Rechnerischer Kostenbezug Ihrer Annahme: {plaetze(bikeResult.replaced)} mal {fmt(cost)} Euro = {fmt(costExample(bikeResult.replaced, cost))} Euro. <span className="text-muted-foreground">Reines Rechenbeispiel, keine Prognose. Die Kosten der Fahrradabstellplätze sind nicht gegengerechnet.</span></p>
                    )}
                  </div>
                )}
              </div>
            )}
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
