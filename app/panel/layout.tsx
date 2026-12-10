import { PanelShell } from '@/components/panel/panel-shell'
import { ClubDemoProvider } from '@/components/panel/club-demo-context'
export default function PanelLayout({ children }: { children: React.ReactNode }) { return <ClubDemoProvider><PanelShell>{children}</PanelShell></ClubDemoProvider> }
