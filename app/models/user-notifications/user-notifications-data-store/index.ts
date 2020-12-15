import NotificationData from './user-notifications-data-store'
import { Instance } from 'mobx-state-tree'

export { NotificationData }
// export type NotificationDataType = typeof NotificationData.Type;
export interface NotificationDataType extends Instance<typeof NotificationData> {}
