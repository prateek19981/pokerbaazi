import { GameTableModel } from './game-table-model'

test('can be created', () => {
  // @ts-ignore
  const instance: GameTableModel = GameTableModel.create({})
  expect(instance).toBeTruthy()
})
