import { parseBool } from '@baazi-games/js-common-utils'
import { IAICMemberData } from '@models'
import React, { forwardRef, memo, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'

import { AIC_BG_COLOR, AIC_BORDER_COLOR, DEFAULT_BG_COLOR, DEFAULT_BORDER_COLOR, styles } from './seat-badge.styles'
import { ColorValue, View } from 'react-native'
import { AicPowerUpBadge, AicPowerUpBadgeRef } from '../aic-power-up-badge'
import { CustomFastText, CustomImage } from '@components'
import { images } from '@utils'
import { SplashWinnerBadge, SplashWinnerBadgeRef } from '../splash-winner'

const SeatDividerImage = images.image_divider

export interface SeatBadgeRef {
  getUsername: () => string
  setUsername: (value: string) => void
  getBalance: () => string
  setBalance: (value: string) => void
  updateBorder: (color?: ColorValue | null) => void
  setIsAICMember: (aicData?: IAICMemberData | undefined | null) => void
  showSplashWinner: () => void
  resetSplashWinner: () => void
}

const getBorderColor = (isUserAICMember: boolean, currentBorderColor: string): string => {
  if (isUserAICMember && currentBorderColor === DEFAULT_BORDER_COLOR) {
    return AIC_BORDER_COLOR
  }
  return currentBorderColor
}

const getBackgroundColor = (isUserAICMember: boolean): string => isUserAICMember ? AIC_BG_COLOR : DEFAULT_BG_COLOR

const SeatBadgeComponent = forwardRef((_, ref: Ref<SeatBadgeRef>) => {

  const aicPowerUpBadgeRef = useRef<AicPowerUpBadgeRef>(null)
  const splashWinnerBadgeRef = useRef<SplashWinnerBadgeRef>(null)

  const [borderColor, setBorderColor] = useState(DEFAULT_BORDER_COLOR)
  const [badgeUsername, setBadgeUsername] = useState('')
  const [badgeBalance, setBadgeBalance] = useState({
    balance: '',
    isBB: false
  })
  const [isUserAICMember, setIsUserAICMember] = useState<boolean>(false)

  const badgeDataRef = useRef({
    badgeUsername: '',
    borderColor: DEFAULT_BORDER_COLOR,
    badgeBalance: {
      balance: '',
      isBB: false
    },
    isUserAICMember: false
  }).current

  const finalBorderColor: string = useMemo(() => getBorderColor(isUserAICMember, borderColor), [borderColor, isUserAICMember])

  const finalBackgroundColor: string = useMemo(() => getBackgroundColor(isUserAICMember), [isUserAICMember])

  const setUsername = useRef((value) => {
    value = value || ''
    if (badgeDataRef.badgeUsername !== value) {
      badgeDataRef.badgeUsername = value
      setBadgeUsername(value)
    }
  }).current

  const setBalance = useRef((value: string) => {
    let isUpdateRequired = false
    const isBB = String(value).includes('BB')
    value = String(value).replace('BB', '')

    if (badgeDataRef.badgeBalance.balance !== value) {
      isUpdateRequired = true
      badgeDataRef.badgeBalance.balance = value
    }

    if (badgeDataRef.badgeBalance.isBB !== isBB) {
      isUpdateRequired = true
      badgeDataRef.badgeBalance.isBB = isBB
    }

    if (isUpdateRequired) {
      setBadgeBalance({
        balance: value,
        isBB
      })
    }
  }).current

  const updateBorder = useRef((color?: ColorValue | null) => {
    const newColor = color || DEFAULT_BORDER_COLOR

    if (badgeDataRef.borderColor !== newColor) {
      badgeDataRef.borderColor = newColor
      setBorderColor(newColor)
    }
  }).current

  const setIsAICMember = useCallback((aicData?: IAICMemberData | null): void => {
    const value = parseBool(aicData?.aicActiveMember)
    badgeDataRef.isUserAICMember = value
    setIsUserAICMember(value)
    if (aicData) {
      const dataBorderColor = getBorderColor(value, borderColor)
      const dataBGColor = getBackgroundColor(value)
      aicPowerUpBadgeRef.current?.setAicMemberData({ ...aicData, borderColor: dataBorderColor, backgroundColor: dataBGColor })
    }
  }, [borderColor])

  const showSplashWinner = useRef(() => {
    splashWinnerBadgeRef.current?.show()
  }).current

  const resetSplashWinner = useRef(() => {
    splashWinnerBadgeRef.current?.reset()
  }).current

  const getUsername = useRef(() => badgeDataRef.badgeUsername).current

  const getBalance = useRef(() => badgeDataRef.badgeBalance.balance).current

  useImperativeHandle(ref, () => ({
    getUsername,
    getBalance,
    setUsername,
    setBalance,
    updateBorder,
    setIsAICMember,
    showSplashWinner,
    resetSplashWinner
  }))

  return (
    <View style={[styles.Badge, { borderColor: finalBorderColor, backgroundColor: finalBackgroundColor }]} pointerEvents="none">
      <CustomFastText style={[styles.CommonBadgeText, styles.Username]} numberOfLines={1}>{badgeUsername}</CustomFastText>
      <CustomImage source={SeatDividerImage} style={styles.Divider} />
      <CustomFastText style={[styles.CommonBadgeText, styles.Balance]} numberOfLines={1}>
        {badgeBalance.balance}
        {badgeBalance.isBB ? <CustomFastText style={[styles.CommonBadgeText, styles.Balance, styles.AmountBB]}>BB</CustomFastText> : null}
      </CustomFastText>
      <SplashWinnerBadge ref={splashWinnerBadgeRef} />
      <AicPowerUpBadge ref={aicPowerUpBadgeRef} />
    </View >
  )
})

export const SeatBadge = memo(SeatBadgeComponent)
