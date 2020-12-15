import { types } from 'mobx-state-tree'

const NotificationData = types.model('NotificationData', {
  title: types.string,
  description: types.string,
  date: types.string,
  type: types.number,
  readStatus: types.maybeNull(types.number),
  notificationUserId: types.maybeNull(types.number),
})

export default NotificationData
