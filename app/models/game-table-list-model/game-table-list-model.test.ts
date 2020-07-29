import { GameTableListModel } from './game-table-list-model'

test('can be created', () => {
  const instance: GameTableListModel = GameTableListModel.create({})
  expect(instance).toBeTruthy()
})
