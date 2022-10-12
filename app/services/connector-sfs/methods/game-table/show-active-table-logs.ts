import { RoomHandler, SfsConnector } from '../../connector'

export default function showActiveTableLogs(this: RoomHandler | SfsConnector, params) {
  this.fireAnimationEvent('table-show-active-table-logs', params)
}
