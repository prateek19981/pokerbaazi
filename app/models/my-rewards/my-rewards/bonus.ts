import { types } from 'mobx-state-tree'

const TableData = types.model('TableData', {
  bonusType: types.string,
  date: types.string,
  coinsGenerated: types.number,
  coinsCreated: types.number,
  details: types.string,
  id: types.number,
})

const Bonus = types.model('Bonus', {
  tableData: types.array(TableData),
  coins: types.number,
  date: types.string,
})

export default Bonus
