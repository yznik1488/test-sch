// SCHOOL SCHEDULE — Scriptable widget for iPhone
// После публикации сайта адрес ниже уже настроен под аккаунт yznik1488.
const DATA_URL = "https://yznik1488.github.io/school-schedule/schedule.json";
const data = await new Request(DATA_URL).loadJSON();
const now = new Date();
const day = now.getDay();
const days = ["Вс","Пн","Вт","Ср","Чт","Пт","Сб"];
const lessons = data.days[String(day)] || [];
const mins = t => { const [h,m]=t.split(":").map(Number); return h*60+m; };
const time = (d,i) => (d===4 && i===7) ? data.thursday8 : data.bells[i];
const pad = n => String(n).padStart(2,"0");
const m = now.getHours()*60+now.getMinutes();
const s = now.getSeconds();
let title = "Сегодня нет уроков", subtitle = "Можно отдыхать", timer = "—", next = "—", remaining = 0, state = "SCHOOL";
if (lessons.length) {
  let found = false;
  for (let i=0;i<lessons.length;i++) {
    const [a,b]=time(day,i), start=mins(a), end=mins(b);
    if (m>=start && m<end) {
      const left=(end-m)*60-s;
      title=lessons[i][0]; subtitle=`${i+1}-й урок · до конца`;
      timer=`${pad(Math.floor(left/60))}:${pad(left%60)}`;
      next=i+1<lessons.length?`Далее: ${lessons[i+1][0]}`:"Уроки закончились";
      remaining=lessons.length-i-1; state="УРОК ИДЁТ"; found=true; break;
    }
    if (m<start) {
      const left=(start-m)*60-s;
      title=`${lessons[i][0]}`; subtitle=`${i+1}-й урок · скоро начнётся`;
      timer=`${pad(Math.floor(left/60))}:${pad(left%60)}`;
      next=i>0?`Перемена: ${start-mins(time(day,i-1)[1])} мин`:"Первый урок";
      remaining=lessons.length-i; state=i>0?"ПЕРЕМЕНА":"ДО УРОКОВ"; found=true; break;
    }
  }
  if(!found){title="Уроки закончились";subtitle="На сегодня всё";timer="✓";next="До завтра";remaining=0;state="ГОТОВО";}
}
const w = new ListWidget();
w.backgroundColor = new Color("#101a2b");
w.setPadding(14,16,14,16);
const top=w.addStack();top.centerAlignContent();
const brand=top.addText("SCHOOL · 10А");brand.font=Font.boldSystemFont(11);brand.textColor=new Color("#8fb8ff");
top.addSpacer();const tag=top.addText(state);tag.font=Font.boldSystemFont(9);tag.textColor=new Color("#76d8a8");
w.addSpacer(9);
const t=w.addText(title);t.font=Font.boldSystemFont(17);t.textColor=Color.white();t.lineLimit=1;
const st=w.addText(subtitle);st.font=Font.systemFont(11);st.textColor=new Color("#aabbd4");
w.addSpacer(4);
const tm=w.addText(timer);tm.font=Font.boldRoundedSystemFont(34);tm.textColor=new Color("#83b1ff");
w.addSpacer(3);
const nx=w.addText(next);nx.font=Font.mediumSystemFont(11);nx.textColor=new Color("#c1cee2");nx.lineLimit=1;
const foot=w.addText(`Осталось уроков: ${remaining} · ${days[day]}`);foot.font=Font.systemFont(10);foot.textColor=new Color("#8293ae");
w.refreshAfterDate=new Date(Date.now()+60*1000);
Script.setWidget(w);
Script.complete();
