import { CalendarPage } from '@/components/panel/calendar-page'
import { todayArgentina } from '@/lib/mockData'

export default function Page() {
  return <CalendarPage today={todayArgentina()} />
}
