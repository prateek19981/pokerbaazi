export default async function tableUserActionRequest(roomId, userAction) {
  switch (userAction) {
    case 4:
      await this.tableCallRequest(roomId)
      break
    case 3:
      await this.tableCheckRequest(roomId)
      break
    case 5:
      await this.tableRaiseRequest(roomId)
      break
    case 7:
      await this.tableFoldRequest(roomId)
      break
  }
}
