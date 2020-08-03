import { TableConnector } from '../../connector'

// TODO: Discuss this should be at MST level or here

export default async function tableUserAction(this: TableConnector, roomId, userAction, gameType) {
  switch (userAction) {
    case 4:
      await this.tableCall(this, roomId, gameType)
      break
    case 3:
      await this.tableCheck(this, roomId, gameType)
      break
    case 5:
      await this.tableRaise(this, roomId, gameType)
      break
    case 7:
      await this.tableFold(this, roomId, gameType)
      break
  }
}
