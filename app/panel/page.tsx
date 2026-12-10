import { Dashboard } from '@/components/panel/dashboard'
import { todayArgentina } from '@/lib/mockData'
export default function PanelPage() { return <Dashboard today={todayArgentina()} /> }
