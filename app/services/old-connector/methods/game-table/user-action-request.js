export default async function userActionRequest(
  session,
  roomId,
  tournamentId,
  serverId,
  userAction,
) {
  switch (userAction) {
    case 4:
      await this.callRequest(session, roomId)
      break
    case 3:
      await this.checkRequest(session, roomId)
      break
    case 5:
      await this.raiseRequest(session, roomId)
      break
    case 7:
      await this.foldRequest(session, roomId)
      break
  }
}
