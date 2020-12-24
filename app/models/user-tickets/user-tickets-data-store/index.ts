import TicketsData from './user-tickets-data-store'
import { Instance } from 'mobx-state-tree'

export { TicketsData }
export interface TicketsDataType extends Instance<typeof TicketsData> {}
