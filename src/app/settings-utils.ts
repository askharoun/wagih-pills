export function downloadFile(text: string, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}
export function validBackup(x: any): boolean {
  const str = (v: unknown) => typeof v === 'string';
  const date = (v: unknown) => str(v) && /^\d{4}-\d{2}-\d{2}$/.test(v as string) && !isNaN(Date.parse(v as string));
  const time = (v: unknown) => str(v) && /^([01]\d|2[0-3]):[0-5]\d$/.test(v as string);
  const snap = (v: any) => v && ['name','strength','dose','form','instructions','photo','color'].every(k=>str(v[k])) && time(v.time) && ['الصبح','الضهر','العصر','بالليل','قبل النوم'].includes(v.period);
  if (!x || x.version !== 1 || !Array.isArray(x.meds) || !Array.isArray(x.records) || !x.prefs) return false;
  if (!['light','dark','system'].includes(x.prefs.theme) || typeof x.prefs.sound !== 'boolean' || !Number.isFinite(x.prefs.font) || x.prefs.font < 15 || x.prefs.font > 22) return false;
  if (!x.meds.every((m:any)=>m && ['id','name','strength','dose','form','instructions','photo','color','end'].every(k=>str(m[k])) && m.name.trim() && date(m.start) && (!m.end || date(m.end)) && typeof m.enabled==='boolean' && typeof m.archived==='boolean' && Array.isArray(m.days) && m.days.every((d:any)=>Number.isInteger(d)&&d>=0&&d<=6) && Array.isArray(m.times) && m.times.length && m.times.every((t:any)=>time(t.time)&&snap({...m,...t})) && new Set(m.times.map((t:any)=>t.time)).size===m.times.length)) return false;
  if (!x.records.every((r:any)=>r && str(r.id) && str(r.medId) && date(r.date) && time(r.time) && snap(r.snapshot) && (r.takenAt===null || (str(r.takenAt)&&!isNaN(Date.parse(r.takenAt)))))) return false;
  return new Set(x.meds.map((m:any)=>m.id)).size===x.meds.length && new Set(x.records.map((r:any)=>r.id)).size===x.records.length;
}
let audio: AudioContext | undefined;
export async function soundPreview() {
  audio ??= new AudioContext();
  await audio.resume();
  const osc=audio.createOscillator(), gain=audio.createGain(), t=audio.currentTime;
  osc.type='sine'; osc.frequency.setValueAtTime(660,t); osc.frequency.setValueAtTime(880,t+.16);
  gain.gain.setValueAtTime(.001,t); gain.gain.exponentialRampToValueAtTime(.12,t+.03); gain.gain.exponentialRampToValueAtTime(.001,t+.5);
  osc.connect(gain); gain.connect(audio.destination); osc.start(t); osc.stop(t+.52);
}
export function calendarText(meds: any[], today: Date) {
  const esc=(s:string)=>s.replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
  const day=(d:Date)=>`${d.getFullYear()}${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')}`;
  const names=['SU','MO','TU','WE','TH','FR','SA'];
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Dawa Wagih//AR','CALSCALE:GREGORIAN'];
  for(const m of meds.filter(m=>m.enabled&&!m.archived&&m.days.length)) {
    const first=new Date(Math.max(new Date(`${m.start}T00:00:00`).getTime(),new Date(today.getFullYear(),today.getMonth(),today.getDate()).getTime()));
    while(!m.days.includes(first.getDay()))first.setDate(first.getDate()+1);
    if(m.end && day(first)>m.end.replaceAll('-',''))continue;
    for(const slot of m.times)lines.push('BEGIN:VEVENT',`UID:${encodeURIComponent(m.id+'-'+slot.time)}@dawa-wagih`,`DTSTAMP:${stamp}`,`DTSTART:${day(first)}T${slot.time.replace(':','')}00`,`RRULE:FREQ=WEEKLY;BYDAY=${m.days.map((d:number)=>names[d]).join(',')}${m.end?';UNTIL='+m.end.replaceAll('-','')+'T235959':''}`,`SUMMARY:${esc(m.name+' — '+m.dose)}`,`DESCRIPTION:${esc(m.instructions)}`,'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY',`DESCRIPTION:${esc(m.name)}`,'END:VALARM','END:VEVENT');
  }
  lines.push('END:VCALENDAR'); return lines.join('\r\n')+'\r\n';
}
