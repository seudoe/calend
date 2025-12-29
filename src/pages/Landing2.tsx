import { useEffect, useRef, useState } from "react"
// import { jsx } from "react/jsx-runtime";
// import { JSX } from "react";


interface infoType{
  s:number,
  mn:number,
  f:number,
  x:number
}


export default function Calender2(){
  const [year, setYear] = useState(400);
  const [month, setMonth] = useState('All');
  const months: string[] = ['All','January','February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const [gen, setGen] = useState(false);
  const yrInp = useRef<HTMLInputElement>(null)

  let firstDay = 0;
  // let nOfDays = 0;
  function leapYr(Y: number): number {
    return ((Y % 4 === 0) && (Y % 100 !== 0 || Y % 400 === 0)) ? 1 : 0;
  }

  // useEffect(() => {
    
  // },[year])
  function getFirstDayOfYr(year){
    firstDay = 0;
    console.log("first day reset ::",firstDay)
    for(let i = 400; i < year; i++){
      firstDay += leapYr(i)+1;
    }
    console.log('firstDay of year: ',firstDay,'  ',firstDay%7);
  }
  function generate(){
    let val = Number(yrInp.current?.value)
    setYear(val)
    setGen(true);
  }
  

  function noOfDays(m:number){
    // const to = [1,3,5,7,8,10,12]
    // return (m===2)?(leapYr(year)?29:28):(to.includes(m)?31:30);
    return (m === 2) 
    ? (leapYr(year) ? 29 : 28) 
    : ([4, 6, 9, 11].includes(m) ? 30 : 31);
  }
  // function firstday(m:number){
  //   if(m==0) return 0;
  //   // else return ()
  // }
  function infos(m: number):infoType{
    // nOfDays = (m===2)?(leapYr(year)?29:28):(to.includes(m)?31:30);
    
    // console.log('month nummber: m ::',m);
    let x = 0;
    for(let i=1; i<m; i++){
      x += noOfDays(i);
    }
    firstDay = getFirstDayOfYr(year)
    const f = (firstDay + x)%7;
    // console.log('f:: ',f);
    // firstDay += x;
    switch(f){
      case 0: return {s:-5, mn:noOfDays(m), f, x}
      case 1: return {s:1, mn:noOfDays(m), f, x}
      case 2: return {s:0, mn:noOfDays(m), f, x}
      case 3: return {s:-1, mn:noOfDays(m), f, x}
      case 4: return {s:-2, mn:noOfDays(m), f, x}
      case 5: return {s:-3, mn:noOfDays(m), f, x}
      case 6: return {s:-4, mn:noOfDays(m), f, x}
      default: return {s:0, mn:0, f,x}
    }
    
  }

  return (
    <>
      <header className="text-center text-[40px]">
        Infinite Year Calender
      </header>
      <main>
        <div className="flex items-center justify-center bg-[#0092bb]"
          style={{gap: '20px'}}
        >
          <div className="flex">
            <div className="p-0 m-0"> Year: </div>
            <input type="number" 
              value={year}
              onChange={e => setYear(Number(e.target.value))}
              ref={yrInp}
            />
          </div>
          <div className="flex">
            <div className="p-0 m-0">Month: </div>
            <select name="month" id="monthSelector" 
              value={month} 
              onChange={e => {setMonth(e.target.value); console.log(month)}}
            >
              {months.map((month : string) => {
                return <option key={month} value={month}>{month}</option>
              })}
            </select>
          </div>
          <div><button onClick={() => generate()}>Create</button></div>
        </div>
        <section className="">
          {
            gen && (month !== 'All')?
              <MonthDisplay info={infos(months.findIndex(m => m===month))} month={month} />:
              months.map((month:string, i:number) => {
                // console.log('month:', month);
                if(month !== 'All') return <MonthDisplay key={i+1} info={infos(i)} month={month} />
              }
            )
          }
        </section>
      </main>
    </>
  )
}

function MonthDisplay(props: {info : infoType, month: string}){
  const {info , month} = props;
  console.log('info',info,'m: ',month)
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const dates = [];
  for(let i = info.s; i<=info.mn; i++){
    dates.push(i);
  }

  return (
    <div>
      <div className="text-center text-[40px]">{month}</div>
      <div className="grid grid-cols-7">
        {days.map((day:string, i:number) => {
          return <div className="text-right" key={i}>{day}</div>
        })}
        {dates.map(date => {
          return <div className="text-right" key={date}>{date}</div>
        })}
      </div>
    </div>
  )
}