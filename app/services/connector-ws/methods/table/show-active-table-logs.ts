import { TableConnector } from '../../connector'

export default function showActiveTableLogs(this: TableConnector, params) {
  this.fireAnimationEvent('table-show-active-table-logs', params)
}
