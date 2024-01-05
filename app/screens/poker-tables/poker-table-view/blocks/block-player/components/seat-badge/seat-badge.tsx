import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomFastText, CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './seat-badge.styles'
import { colors } from '@theme'
import { View } from 'react-native'

const SeatDividerImage = images.image_divider

export interface SeatBadgeRef {
  getUsername?: () => string
  setUsername?: (value: string) => void
  getBalance?: () => string
  setBalance?: (value: string) => void
  updateBorder: (color?: string) => void
}

export interface SeatBadgeProps {
  ref: Ref<SeatBadgeRef>
}

const SeatBadgeComponent = forwardRef((props: SeatBadgeProps, ref: Ref<SeatBadgeRef>) => {

  const [borderColor, setBorderColor] = useState(colors.palette.grey70)
  const [badgeUsername, setBadgeUsername] = useState('')
  const [badgeBalance, setBadgeBalance] = useState({
    balance: '',
    isBB: false
  })

  const badgeDataRef = useRef({
    badgeUsername: '',
    borderColor: colors.palette.grey70,
    badgeBalance: {
      balance: '',
      isBB: false
    }
  }).current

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

  const updateBorder = useRef((color) => {
    const newColor = color || colors.palette.grey70

    if (badgeDataRef.borderColor !== newColor) {
      badgeDataRef.borderColor = newColor
      setBorderColor(newColor)
    }
  }).current

  const getUsername = useRef(() => {
    return badgeDataRef.badgeUsername
  }).current

  const getBalance = useRef(() => {
    return badgeDataRef.badgeBalance.balance
  }).current

  useImperativeHandle(ref, () => ({
    getUsername,
    getBalance,
    setUsername,
    setBalance,
    updateBorder

  }))

  return (
    <View style={[styles.Badge, { borderColor }]} pointerEvents={'none'}>
      <CustomFastText style={[styles.CommonBadgeText, styles.Username]} numberOfLines={1}>{badgeUsername}</CustomFastText>
      <CustomImage source={SeatDividerImage} style={styles.Divider} />
      <CustomFastText style={[styles.CommonBadgeText, styles.Balance]} numberOfLines={1}>
        {badgeBalance.balance}{badgeBalance.isBB ? <CustomFastText style={[styles.CommonBadgeText, styles.Balance, styles.AmountBB]}>BB</CustomFastText> : null}
      </CustomFastText>
    </View>
  )
})

export const SeatBadge = memo(SeatBadgeComponent, () => true)
