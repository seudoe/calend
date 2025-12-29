import dayjs from "dayjs";
import { useRef, useState } from "react"


interface infoType{
  s:number,
  mn:number,
  f:number,
  x:number
}


let year: number = Number(dayjs().format('YYYY'));
let isAll = true
export default function Calender(){
  // console.log(year )
  const yearInp = useRef<HTMLInputElement>(null);
  // const [isAll, setIsAll] = useState(false);
  const [month, setMonth] = useState('All');
  const months: string[] = ['All','January','February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const [gen, setGen] = useState(0);
  const rowSizeRef = useRef<HTMLSelectElement | null>(null);

  function leapYr(Y: number): number {
    return ((Y % 4 === 0) && (Y % 100 !== 0 || Y % 400 === 0)) ? 1 : 0;
  }

  
  function getFirstDay(y:number) : number{
      let fD = 0
      // console.log("first day reset ::",fD)
      for(let i = 400; i < y; i++){
        fD = (fD + leapYr(i)+1)%7;
      }
      // console.log('firstDay of year: ',fD,'  ',fD%7);
      return fD;
  }
  function generate(){
    setGen(gen+1);
  }


  function noOfDays(m:number){
    return (m === 2) 
    ? (leapYr(year) ? 29 : 28) 
    : ([4, 6, 9, 11].includes(m) ? 30 : 31);
  }
  function infos(m: number):infoType{
    
    let x = 0;
    for(let i=1; i<m; i++){
      x += noOfDays(i);
    }
    const dayY : number = getFirstDay(year);
    
    const f = (dayY + x)%7; x = 0;
    switch(f){
      case 0: return {s:-5, mn:noOfDays(m), f, x}
      case 1: return {s:1,  mn:noOfDays(m), f, x}
      case 2: return {s:0,  mn:noOfDays(m), f, x}
      case 3: return {s:-1, mn:noOfDays(m), f, x}
      case 4: return {s:-2, mn:noOfDays(m), f, x}
      case 5: return {s:-3, mn:noOfDays(m), f, x}
      case 6: return {s:-4, mn:noOfDays(m), f, x}
      default: return {s:0, mn:0, f,x}
    }
    
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="text-center text-3xl font-bold tracking-wide py-8 text-slate-800 bg-gradient-to-r from-blue-50 to-indigo-50">
        Infinite Year Calendar
      </header>
      <main>
        <div className="flex flex-wrap items-center justify-center gap-6 bg-white p-8 rounded-2xl shadow-lg border border-gray-200 max-w-4xl mx-auto mb-6"
          style={{gap: '24px'}}
        >
          <div className="flex items-center gap-2">
            <label className="font-semibold text-gray-700">Year:</label>
            <input 
              type="number" 
              onChange={e => year = Number(e.target.value)}
              ref={yearInp}
              placeholder={dayjs().format('YYYY')}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="font-semibold text-gray-700">Month:</label>
            <select 
              name="month" 
              id="monthSelector" 
              value={month} 
              onChange={e => {setMonth(e.target.value); console.log(month); isAll = e.target.value==='All'?true:false}}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
            >
              {months.map((month : string) => {
                return <option key={month} value={month}>{month}</option>
              })}
            </select>
          </div>
          <div>
            <button 
              onClick={() => generate()}
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Create
            </button>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="row-size" className="font-semibold text-gray-700">Row Size:</label>
            <select 
              name="row-size" 
              id="row-size" 
              defaultValue="3" 
              onChange={generate} 
              ref={rowSizeRef}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
            >
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="6">6</option>
              <option value="12">12</option>
            </select>
          </div>
        </div>
        <section className="mt-8">
          <div 
            className="gap-4 px-4 max-w-7xl mx-auto"
            style={{display:'grid', gridTemplateColumns: `repeat(${Number(rowSizeRef.current?.value ?? 3)}, 1fr)`}}
          >
          {
            gen && (month !== 'All')
            ? <MonthDisplay info={infos(months.findIndex(m => m===month))} month={month} rowSize={Number(rowSizeRef.current?.value)} />
            : months.map((month:string, i:number) => {
              if(month !== 'All') return <MonthDisplay key={i+1} info={infos(i)} month={month} rowSize={Number(rowSizeRef.current?.value)} />
            }
          )
        }
        </div>
        </section>
      </main>
    </div>
  )
}

function MonthDisplay(props: {info : infoType, month: string, rowSize: number}){
  const {info , month, rowSize} = props;
  
  const dayNames = {
    full: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    short: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    mini: ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  };

  const dates = [];
  for(let i = info.s; i<=info.mn; i++){
    dates.push(i);
  }

  // Themes array indexed by rowSize - 1 (since rowSize starts from 1)
  const themes = [
    // rowSize = 1 (index 0) - Large single month display
    {
      container: "bg-white mx-6 my-8 p-12 rounded-3xl shadow-2xl border-2 border-gray-200 hover:shadow-3xl transition-all duration-500",
      monthTitle: "text-center text-5xl font-bold text-slate-800 mb-10 pb-6 border-b-2 border-gray-300",
      dayHeader: "text-center font-bold text-xl text-blue-600 py-4 bg-blue-50 rounded-xl",
      dateCell: "text-center py-6 px-4 text-2xl font-semibold rounded-xl transition-all duration-200 hover:scale-110",
      gap: "gap-4",
      dayNames: dayNames.full
    },
    // rowSize = 2 (index 1) - Medium-large display
    {
      container: "bg-white mx-4 my-6 p-8 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-shadow duration-300",
      monthTitle: "text-center text-3xl font-bold text-slate-800 mb-8 pb-4 border-b border-gray-200",
      dayHeader: "text-center font-bold text-lg text-blue-600 py-3 bg-blue-50 rounded-lg",
      dateCell: "text-center py-4 px-3 text-lg font-medium rounded-lg transition-all duration-200 hover:scale-105",
      gap: "gap-3",
      dayNames: dayNames.short
    },
    // rowSize = 3 (index 2) - Medium display (default)
    {
      container: "bg-white mx-3 my-4 p-6 rounded-2xl shadow-xl border border-gray-200 hover:shadow-2xl transition-shadow duration-300",
      monthTitle: "text-center text-xl font-bold text-slate-800 mb-6 pb-3 border-b border-gray-200",
      dayHeader: "text-center font-bold text-sm text-blue-600 py-2 bg-blue-50 rounded-lg",
      dateCell: "text-center py-3 px-2 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-105",
      gap: "gap-2",
      dayNames: dayNames.short
    },
    // rowSize = 4 (index 3) - Compact display
    {
      container: "bg-white mx-2 my-3 p-4 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300",
      monthTitle: "text-center text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-gray-200",
      dayHeader: "text-center font-bold text-xs text-blue-600 py-1.5 bg-blue-50 rounded-md",
      dateCell: "text-center py-2 px-1 text-xs font-medium rounded-md transition-all duration-200",
      gap: "gap-1",
      dayNames: dayNames.short
    },
    // rowSize = 5 (index 4) - Not used, fallback to rowSize 4
    {
      container: "bg-white mx-2 my-3 p-4 rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300",
      monthTitle: "text-center text-lg font-bold text-slate-800 mb-4 pb-2 border-b border-gray-200",
      dayHeader: "text-center font-bold text-xs text-blue-600 py-1.5 bg-blue-50 rounded-md",
      dateCell: "text-center py-2 px-1 text-xs font-medium rounded-md transition-all duration-200",
      gap: "gap-1",
      dayNames: dayNames.short
    },
    // rowSize = 6 (index 5) - Small display
    {
      container: "bg-white mx-1 my-2 p-3 rounded-lg shadow-md border border-gray-200 hover:shadow-lg transition-shadow duration-300",
      monthTitle: "text-center text-base font-bold text-slate-800 mb-3 pb-2 border-b border-gray-200",
      dayHeader: "text-center font-semibold text-xs text-blue-600 py-1 bg-blue-50 rounded",
      dateCell: "text-center py-1.5 px-0.5 text-xs font-medium rounded transition-all duration-200",
      gap: "gap-0.5",
      dayNames: dayNames.mini
    },
    // More indices for other rowSizes...
    ...Array(6).fill({
      container: "bg-white mx-1 my-1 p-2 rounded shadow border border-gray-200 hover:shadow-md transition-shadow duration-300",
      monthTitle: "text-center text-sm font-bold text-slate-800 mb-2 pb-1 border-b border-gray-200",
      dayHeader: "text-center font-semibold text-xs text-blue-600 py-0.5 bg-blue-50 rounded",
      dateCell: "text-center py-1 px-0 text-xs font-medium rounded transition-all duration-200",
      gap: "gap-0.5",
      dayNames: dayNames.mini
    })
  ];

  // Get theme based on rowSize, fallback to last theme for large rowSizes
  const currentTheme = themes[Math.min(rowSize - 1 || 1, themes.length - 1)];

  return (
    <div className={currentTheme.container}>
      <div className={currentTheme.monthTitle}>
        {`${month} ${(isAll?'':' '+year.toString())}`}
      </div>
      <div className={`grid grid-cols-7 ${currentTheme.gap}`}>
        {currentTheme.dayNames.map((day:string, i:number) => {
          return (
            <div className={`${currentTheme.dayHeader} ${
                i === 0 ? 'text-red-600' : 'text-blue-600'
            }`}
            key={i}>
              {day}
            </div>
          )
        })}
        {dates.map((date:number, i:number) => {
          return (
            <div 
              className={`${currentTheme.dateCell} ${
                date > 0 
                  ? `${i % 7 === 0 ? 'text-red-600' : 'text-gray-800'} hover:bg-blue-100 hover:text-blue-700 cursor-pointer` 
                  : 'text-transparent'
              }`} 
              key={date}
            >
              {date > 0 ? date : ''}
            </div>
          )
        })}
      </div>
    </div>
  )
}
