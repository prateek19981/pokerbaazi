import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomImage, CustomText } from '@components'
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
      console.log('setUsername', { oldValue: badgeDataRef.badgeUsername, newValue: value })
      setBadgeUsername(value)
    }
  }).current

  const setBalance = useRef((value: string) => {
    let isUpdateRequired = false
    const isBB = String(value).includes('BB')
    value = String(value).replace('BB', '')

    if (badgeDataRef.badgeBalance.balance !== value) {
      isUpdateRequired = true
      console.log('setBalance badgeBalance', { oldValue: badgeDataRef.badgeBalance.balance, newValue: value })
      badgeDataRef.badgeBalance.balance = value
    }

    if (badgeDataRef.badgeBalance.isBB !== isBB) {
      isUpdateRequired = true
      console.log('setBalance isAmountInBB', { oldValue: badgeDataRef.badgeBalance.isBB, newValue: isBB })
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
      console.log('updateBorder', { oldValue: badgeDataRef.borderColor, newValue: newColor })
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

  console.log('--------------------->Re-Render Badge for: ', badgeUsername)
  console.log('-')

  return (
    <View style={[styles.Badge, { borderColor }]} pointerEvents={'none'}>
      <CustomText style={[styles.CommonBadgeText, styles.Username]} numberOfLines={1}>{badgeUsername}</CustomText>
      <CustomImage source={SeatDividerImage} style={styles.Divider} />
      <CustomText style={[styles.CommonBadgeText, styles.Balance]} numberOfLines={1}>
        {badgeBalance.balance}{badgeBalance.isBB ? <CustomText style={styles.AmountBB}>BB</CustomText> : null}
      </CustomText>
    </View>
  )
})

export const SeatBadge = memo(SeatBadgeComponent, () => true)
