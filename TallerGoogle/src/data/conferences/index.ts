import type { Conference } from '../../models/conferences/Conference.model'
import { agentFarm } from './agentFarm.data'
import { laptopToCloud } from './laptopToCloud.data'
import { intelligentInterfaces } from './intelligentInterfaces.data'
import { agentEvaluation } from './agentEvaluation.data'

export const conferences: Conference[] = [
  agentFarm,
  laptopToCloud,
  intelligentInterfaces,
  agentEvaluation,
]
