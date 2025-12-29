

export default function Helper (){
  const dates: number[] = []
  for(let i = 1; i <= 35; i++){
    dates.push(i);
  }const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return (
    <div className="rounded-md">
      <div className="bg-[#4879ff] text-[#ffffff] text-center divor"
        style={{}}
      >
        <style>
          {` .divor{
              border-radius-top-left:20px;
          }`}
        </style>
        Month
      </div>
      <div className="grid grid-cols-7">
        {days.map(day => <div className="text-[#0f8a04] text-right">{day.slice(0,3)}</div>)}
        {dates.map(date => <div className="text-[#000000] text-right">{date}</div>)}
      </div>

    </div>
  )
}