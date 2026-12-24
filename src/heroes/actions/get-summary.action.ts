import { heroApi } from "../api/hero.api";
import type { SummaryInformationResponse } from "../types/SummaryInformation.response"

/**
 * 
 * 2. Acción para obtener el resumen estadístico (src/heroes/actions/get-summary.action.ts)
 */



export const getSummaryAction = async (): Promise<SummaryInformationResponse> => {
    const { data } = await heroApi.get<SummaryInformationResponse>('/summary'); 
  return data
}
