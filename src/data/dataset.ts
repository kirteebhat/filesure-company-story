/* The company's financial summary, computed once from the bundled filings. */
import raw from '../../data/raw/filings.json'
import { buildFinancialSummary } from '../services/financial/summary'

export const financialSummary = buildFinancialSummary(raw)
