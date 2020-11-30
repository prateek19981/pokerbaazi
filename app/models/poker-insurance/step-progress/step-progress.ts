import { types } from 'mobx-state-tree'

const StepProgress = types.model('StepProgress', {
  date: types.string,
  label: types.string,
  money: types.string,
  status: types.string,
})

export default StepProgress
