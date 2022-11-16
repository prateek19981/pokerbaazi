import { DummyRoomHandler } from '../../connector'

export async function processGameRaiseAction(this:DummyRoomHandler, params) {
  this.fireAnimationEvent('table-player-change-raise-amount', params)
}
