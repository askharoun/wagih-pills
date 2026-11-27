const fs=require('fs'),assert=require('node:assert/strict');
const code=require('node:module').stripTypeScriptTypes(fs.readFileSync('src/app/settings-utils.ts','utf8')).replace(/export /g,'');
const {validBackup,calendarText}=new Function(code+';return {validBackup,calendarText}')();
const med={id:'one',name:'Test, medicine',strength:'5 mg',dose:'one',form:'tablet',times:[{time:'08:00',period:'الصبح'}],days:[1,3],start:'2026-01-01',end:'2026-12-31',instructions:'after food',color:'#eee',photo:'',enabled:true,archived:false};
const data={version:1,meds:[med],records:[],prefs:{name:'وجيه',theme:'system',sound:true,font:18}};
assert.equal(validBackup(data),true);assert.equal(validBackup({...data,meds:[{...med,times:[{time:'29:00',period:'الصبح'}]}]}),false);assert.equal(validBackup({...data,records:[{}]}),false);assert.equal(validBackup({...data,prefs:{...data.prefs,font:999}}),false);
const ics=calendarText([med],new Date(2026,10,26));assert.match(ics,/BYDAY=MO,WE/);assert.match(ics,/BEGIN:VALARM/);assert.match(ics,/DTSTAMP:/);assert.match(ics,/Test\\, medicine/);assert.match(ics,/UNTIL=20261231T235959/);assert.match(ics,/DTSTART:20261130T080000/);assert.equal(calendarText([{...med,archived:true}],new Date()).includes('BEGIN:VEVENT'),false);
console.log('Backup validation and recurring calendar export checks passed.');
