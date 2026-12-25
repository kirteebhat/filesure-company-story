import { buildStory } from '../services/narrative/story'
import { financialSummary } from './dataset'

export const story = buildStory(financialSummary)
