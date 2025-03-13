import { NPSPhase } from '@constants'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { useEffect } from 'react'

const screenId = 'NpsDuringTimer'
export const DuringTimer = observer(() => {
  const store = useStores()
  const { startTimer, stopTimer, timerValue } = store.TimerStore
  const { updatedNpsPhase, npsPostStaticDetails }: { npsPostStaticDetails: ObjectTypeString; updatedNpsPhase: FunctionType } =
    store.NPSStore

  const cooldownDate = npsPostStaticDetails?.duringNpcEndDate

  useEffect(() => {
    startTimer(screenId)
    return (): void => stopTimer(screenId)
  }, [screenId, startTimer, stopTimer])

  useEffect(() => {
    if (cooldownDate) {
      const txnDate = new Date(cooldownDate)
      const curTime = Date.now()
      const timer = txnDate.getTime() - curTime
      if (timer < 0) {
        updatedNpsPhase(NPSPhase.POST)
      }
    }
  }, [timerValue])

  return null
})
