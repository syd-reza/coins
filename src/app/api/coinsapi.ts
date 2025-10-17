import api from "./api";
import { TablebodycoinProp } from '@/types'


export const fetchcoins = async (page:number,search?:string) => {
    const body = {
        page,
        limit: "9",
        search: search
    }

    const res = await api.post('/coinlist/list', body)
    return res.data
}



export const fetchcoinsdealtis = async (currency_code : string) : Promise<TablebodycoinProp> => {
    const res = await api.post("/coinlist/list",{currency_code})
    return res.data.items[0]
}


export const chartcoinsdtalse = async (
  currency_code: string,
  period: string = "1y"
): Promise<TablebodycoinProp[]> => {
  const res = await api.post("/coinlist/chart", { currency_code, period });
  return res.data.items; 
};

