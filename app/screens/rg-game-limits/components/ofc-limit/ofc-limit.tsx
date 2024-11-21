import { observer } from 'mobx-react-lite'
import React, { FunctionComponent, useCallback, useEffect, useState } from 'react'

import { LoadProgress } from '@components'
import { useStores } from '@models'

import { RgGameLimit } from '../game-limit'
import { TABLE_LIMIT_TYPE } from '@constants'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

const screenId = 'ResponsibleGaming.OfcLimit'

export const RgOFPGameLimit: FunctionComponent = observer(() => {
  const store = useStores()

  const { isKycDone } = store.UserStore

  const { selectedOption, defaultOption, isUserInCooldown, ofcLimitOptionList } = store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore

  const { cooldownDate, updateCooldownDate } = store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore
  const handleTimerEnd = (): void => updateCooldownDate('')

  let modifiedOfcLimitOptionList = ofcLimitOptionList
  if (isUserInCooldown) {
    const selectIndex = modifiedOfcLimitOptionList.findIndex(({ value }) => value === defaultOption?.value)
    if (selectIndex !== -1) {
      modifiedOfcLimitOptionList = modifiedOfcLimitOptionList.slice(0, Math.min(ofcLimitOptionList.length, selectIndex + 1))
    }
  }
  const items = modifiedOfcLimitOptionList.map(({ label, value }) => ({ label, value }))

  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    (async (): Promise<void> => {
      setIsLoading(true)
      await store.ResponsibleGamingStore.TableLimitStore.getOfcGameLimitData()
      setIsLoading(false)
    })()
    return (): void => {
      store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore.resetOfcLimitData()
    }
  }, [])

  const onValueChange = useCallback(
    (itemValue, index) => {
      const { label, value } = items?.[index] || {}
      label && store.ResponsibleGamingStore.TableLimitStore.OfcLimitStore.updateSelectedOption(screenId, { label, value })
    },
    [items]
  )

  const onSetLimit = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_OFC_GAME_LIMIT_PROCEED_CLICKED, store.AuthStore, {
      value: selectedOption.value,
      prev_value: defaultOption.value
    })
    store.ResponsibleGamingStore.TableLimitStore.setTableLimitChangesScreen(TABLE_LIMIT_TYPE.OFC)
  }

  const onClickCooldownInfo = (): void => {
    store.ResponsibleGamingStore.TableLimitStore.setCooldownModalVisibleScreen(TABLE_LIMIT_TYPE.OFC)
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
