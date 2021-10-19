async function processGameInit(params) {
  console.log(params, 'lobby details params')
  return [...params.mainLobbyZoomSharedData['11']['1']]
}

export default {
  processMethod: processGameInit
}
