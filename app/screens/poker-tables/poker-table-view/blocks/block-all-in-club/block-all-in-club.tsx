import React, { forwardRef, JSX, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { CustomImage, CustomTouchableOpacity, CustomView } from '@components'
import { getImage } from '@assets'
import { styles } from './block-all-in-club.styles'
import { POWER_UP_DURATION, PowerUpDetails } from './components/power-up-details/power-up-details'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { BlockAllInClubProps, BlockAllInClubRef, IPowerUpData, TIME_SLOTS, TIME_VARIANCE, TimeSlots } from './block-all-in-club.props'

export const BlockAllInClub = observer(forwardRef((props: BlockAllInClubProps, ref: Ref<BlockAllInClubRef>): JSX.Element | null => {
  const { table } = props

  const isFocused = useIsFocused()

  const store = useStores()
  const { aicMemberData } = store.AICStore

  const [isVisible, setIsVisible] = useState<boolean>(false)

  const powerUpDetailsRef = useRef<any>(null)
  const timeout = useRef<Timeout>(null)
  const powerUpData = useRef<IPowerUpData | null>(null)

  const isPowerActiveShown = useRef<boolean>(false)
  const timeLeftSlot = useRef<TimeSlots>(TimeSlots.SlotDefault)
  const isPowerEndedShown = useRef<boolean>(false)

  const show = useCallback((data?: IPowerUpData): void => {
    if (data?.header) {
      powerUpData.current = data
      if (!isVisible) {
        setIsVisible(true)
      } else {
        powerUpDetailsRef.current?.animateTarget(data)
      }
      clearTimeout(timeout.current ?? undefined)
      timeout.current = setTimeout(() => {
        powerUpDetailsRef.current?.resetAnimation(true)
      }, POWER_UP_DURATION * 3) as Timeout
    } else if (!isVisible) {
      setIsVisible(true)
    }
  }, [isVisible])

  const hide = useCallback((hideBlock: boolean = false): void => {
    if (isVisible) {
      powerUpDetailsRef.current?.resetAnimation(hideBlock)
    } else {
      setIsVisible(false)
    }
    powerUpDetailsRef.current = null
    powerUpData.current = null
  }, [isVisible])

  const reset = useRef(() => {
    isPowerActiveShown.current = false
    timeLeftSlot.current = TimeSlots.SlotDefault
    isPowerEndedShown.current = false
  }).current

  const calculateAndDisplayPowerUpDetails = useCallback((): void => {
    if (!store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable) return

    const timeLeft = new Date(aicMemberData.powerUpEndTime).getTime() - new Date().getTime()
    const timeLeftInMins = (new Date(aicMemberData.powerUpEndTime).getTime() - new Date().getTime()) / (1000 * 60)
    const isPowerActive = aicMemberData.isPowerActive && new Date(aicMemberData.powerUpEndTime).getTime() > new Date().getTime()

    if (isPowerActive && !isPowerActiveShown.current) {
      show({ header: 'Power-Up', message: 'Active', slot: TimeSlots.SlotDefault })
      isPowerActiveShown.current = true
    } else if (timeLeft <= 0 && !isPowerEndedShown.current) {
      show({ header: 'Power-Up', message: 'Ended' })
      isPowerEndedShown.current = true
    } else if (isPowerActive && timeLeftInMins <= TIME_SLOTS[0] && timeLeftInMins >= TIME_SLOTS[0] - TIME_VARIANCE && timeLeftSlot.current < TimeSlots.Slot5) {
      show({ header: 'Time left', message: '5 Mins', slot: TimeSlots.Slot5 })
      timeLeftSlot.current = TimeSlots.Slot5
    } else if (isPowerActive && timeLeftInMins <= TIME_SLOTS[1] && timeLeftInMins >= TIME_SLOTS[1] - TIME_VARIANCE && timeLeftSlot.current < TimeSlots.Slot10) {
      show({ header: 'Time left', message: '10 Mins', slot: TimeSlots.Slot10 })
      timeLeftSlot.current = TimeSlots.Slot10
    } else if (isPowerActive && timeLeftInMins <= TIME_SLOTS[2] && timeLeftInMins >= TIME_SLOTS[2] - TIME_VARIANCE && timeLeftSlot.current < TimeSlots.Slot30) {
      show({ header: 'Time left', message: '30 Mins', slot: TimeSlots.Slot30 })
      timeLeftSlot.current = TimeSlots.Slot30
    }
  }, [isVisible, aicMemberData, store.AppStaticConfigStore?.aicConfig?.isAicEnabledForTable])

  useEffect(() => {
    if (isFocused && table.isReady && table.userSeated) {
      calculateAndDisplayPowerUpDetails()
    }
    if (!table.userSeated) {
      powerUpDetailsRef.current?.resetAnimation(true)
      reset()
    }
  }, [calculateAndDisplayPowerUpDetails, isFocused, isVisible, aicMemberData, table.isReady, table.userSeated])

  useEffect(() => {
    if (isVisible && powerUpData.current?.header) {
      show(powerUpData.current)
    }
  }, [isVisible])

  useImperativeHandle(ref, () => ({ calculateAndDisplayPowerUpDetails, show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <CustomTouchableOpacity onPress={() => {}} activeOpacity={0.8} style={[table.isOFC ? styles.BlockAllInClubOFC : styles.BlockAllInClub, table.isTableAllInFold && styles.AOFBlockAllInClub]}>
      <CustomView style={styles.BlockAllInClubDetails}>
        <PowerUpDetails ref={powerUpDetailsRef} setIsVisible={setIsVisible} />
      </CustomView>
      <CustomView style={styles.PowerUpIconContainer}>
        <CustomImage source={getImage('aic_power_up_icon')} contentFit={'contain'} style={styles.PowerUpIcon} />
      </CustomView>
    </CustomTouchableOpacity>
  )
}))
