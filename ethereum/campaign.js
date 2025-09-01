import CampaignJson from './build/Campaign.json'
import { web3 } from './web3'

export const Campaign = (address) => new web3.eth.Contract(CampaignJson.abi, address)
