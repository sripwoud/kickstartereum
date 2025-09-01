import CampaignFactoryJson from './build/CampaignFactory.json'
import { web3 } from './web3'

export const factory = new web3.eth.Contract(
  CampaignFactoryJson.abi,
  '0x4308bfd6c6Cd829B6D342C90b43bEF46700Cec8D',
)
