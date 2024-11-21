import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'

import { LoadProgress } from '@components'
import { useStores } from '@models'

import { TABLE_LIMIT_TYPE } from '@constants'
import { RgGameLimit } from '../game-limit'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

const screenId = 'ResponsibleGaming.CashLimit'

export const RgCashGameLimit: FunctionComponent = observer(() => {
  const store = useStores()

  const { isKycDone } = store.UserStore

  const { selectedOption, defaultOption, isUserInCooldown, cashLimitOptionList } =
    store.ResponsibleGamingStore.TableLimitStore.CashLimitStore

  const { cooldownDate, updateCooldownDate } = store.ResponsibleGamingStore.TableLimitStore.CashLimitStore
  const handleTimerEnd = (): void => updateCooldownDate('')

  const [isLoading, setIsLoading] = useState(true)

  let modifiedCashLimitOptionList = cashLimitOptionList
  if (isUserInCooldown) {
    const selectIndex = cashLimitOptionList.findIndex(({ value }) => value === defaultOption?.value)
    if (selectIndex !== -1) {
      modifiedCashLimitOptionList = modifiedCashLimitOptionList.slice(0, Math.min(cashLimitOptionList.length, selectIndex + 1))
    }
  }
  const items = modifiedCashLimitOptionList.map(({ label, value }) => ({ label, value }))

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      await store.ResponsibleGamingStore.TableLimitStore.getCashGameLimitData()
      setIsLoading(false)
    })()
    return (): void => {
      store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.resetCashLimitData()
    }
  }, [])

  const onValueChange = useCallback(
    (itemValue, index) => {
      const { label, value } = items?.[index] || {}
      label && store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.updateSelectedOption(screenId, { label, value })
    },
    [items]
  )

  const onSetLimit = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_CASH_GAME_LIMIT_PROCEED_CLICKED, store.AuthStore, {
      value: selectedOption.value,
      prev_value: defaultOption.value
    })
    store.ResponsibleGamingStore.TableLimitStore.setTableLimitChangesScreen(TABLE_LIMIT_TYPE.CASH)
    // store.ResponsibleGamingStore.TableLimitStore.CashLimitStore.postCashLimitData(screenId, depositLevel)
  }

  const onClickCooldownInfo = (): void => {
    store.ResponsibleGamingStore.TableLimitStore.setCooldownModalVisibleScreen(TABLE_LIMIT_TYPE.CASH)
  }

  if (isLoading) {
    return <LoadProgress visible />
  }

  return (
    <RgGameLimit
      selectedOption={selectedOption}
      defaultOption={defaultOption}
      onValueChange={onValueChange}
      onSetLimit={onSetLimit}
      isKycDone={isKycDone}
      items={items}
      isUserInCooldown={isUserInCooldown}
      cooldownDate={cooldownDate}
      handleTimerEnd={handleTimerEnd}
      onClickCooldownInfo={onClickCooldownInfo}
    />
  )
})
