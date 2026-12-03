// What the booking calendar looks like before Calendly has drawn it: the same
// layout (header, "Select a Date & Time", a month of days, time zone) in pale
// placeholders, so /book looks finished from the first frame and the real
// calendar fades in over it without anything moving. Server-rendered, no JS.

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

function Bar({ className = "" }: { className?: string }) {
  return <span className={`block rounded-full bg-slate-200/80 ${className}`} />
}

export function CalendarSkeleton() {
  return (
    <div aria-hidden className="calendar-loader absolute inset-0 overflow-hidden sm:px-[140px] sm:pt-[67px]">
      <div className="h-full sm:h-[782px] sm:rounded-lg sm:border sm:border-slate-200">
        {/* Header: who and what */}
        <div className="flex flex-col items-center px-6 pt-12 text-center sm:h-[180px] sm:pt-8">
          <Bar className="hidden h-3 w-32 sm:block" />
          <p className="text-[22px] font-bold tracking-tight text-[#0b3558] sm:mt-3 sm:text-[26px]">Scheduling Wizard</p>
          <div className="mt-6 flex w-full flex-col gap-4 sm:mt-6 sm:w-auto sm:flex-row sm:justify-center sm:gap-8">
            <Bar className="h-3.5 w-24" />
            <Bar className="h-3.5 w-64 sm:w-80" />
          </div>
        </div>
        <div className="mt-10 border-t border-slate-200 sm:mt-0" />

        {/* Calendar */}
        <div className="mx-auto mt-9 w-[340px] max-w-full px-2 sm:mt-9 sm:w-[360px] sm:px-0">
          <p className="text-center text-[19px] font-bold text-[#0b3558] sm:text-left sm:text-[20px]">
            <span className="sm:hidden">Select a Day</span>
            <span className="hidden sm:inline">Select a Date &amp; Time</span>
          </p>
          <div className="mt-8 flex items-center justify-center gap-10">
            <span className="text-xl leading-none text-slate-300">‹</span>
            <Bar className="h-3.5 w-28" />
            <span className="text-xl leading-none text-slate-300">›</span>
          </div>
          <div className="mt-7 grid grid-cols-7 justify-items-center text-[12px] font-medium text-slate-400">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="calendar-days mt-3 grid grid-cols-7 justify-items-center gap-y-[7px] sm:gap-y-2">
            {Array.from({ length: 35 }, (_, i) => (
              <span
                key={i}
                className="h-[42px] w-[42px] rounded-full bg-[#0069ff]/[0.06] sm:h-11 sm:w-11"
                style={{ animationDelay: `${(i % 7) * 60 + Math.floor(i / 7) * 60}ms` }}
              />
            ))}
          </div>
          <p className="mt-9 text-[14px] font-bold text-[#0b3558]">Time zone</p>
          <Bar className="ml-2 mt-4 h-3.5 w-60" />
        </div>
      </div>
    </div>
  )
}
