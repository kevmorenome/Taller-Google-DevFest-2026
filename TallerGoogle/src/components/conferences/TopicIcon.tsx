import { Cloud, Network, PanelsTopLeft, ScanLine } from 'lucide-react'
import type { ConferenceTopic } from '../../models/conferences/Conference.model'

const icons = {
  agents: Network,
  cloud: Cloud,
  interfaces: PanelsTopLeft,
  evaluation: ScanLine,
}

export function TopicIcon({ topic, size = 20 }: { topic: ConferenceTopic; size?: number }) {
  const Icon = icons[topic]
  return <Icon size={size} strokeWidth={1.65} aria-hidden="true" />
}
