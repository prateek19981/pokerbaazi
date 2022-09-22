import React from 'react'
import { useNavigation } from '@react-navigation/core'
import { CustomText, CustomTouchableOpacity, IconHeader } from '@components'
import { colors } from '@theme'
import { GAME_LIST_TYPE } from '@constants'
import { styles } from './floating-redirection.styles'

interface FloatingRedirectionProps{
  type: 'cash' | 'tournament',
  goBackRoute?: string,
  goBackParams?: any
  isBottomTab?: boolean
}

export const FloatingRedirection = (props:FloatingRedirectionProps) => {
  const navigation = useNavigation()
  const { type, goBackRoute = null, goBackParams = {}, isBottomTab = false } = props
  const title = type === 'cash' ? 'Cash Games' : 'Tournaments'

  const onPress = () => {
    if (type === 'cash') {
      navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, goBackRoute, goBackParams })
    } else {
      navigation.navigate('HomeTourney', { goBackRoute, goBackParams })
    }
  }

  return (
    <CustomTouchableOpacity style={[styles.StickyFooterContainer, isBottomTab && styles.StickyFooterContainerBottom]} onPress={onPress}>
      <CustomText style={styles.StickyFooterText}>{title}</CustomText>
      <IconHeader icon={'header-back'} size={16} color={colors.palette.white} style={styles.IconBack} />
    </CustomTouchableOpacity>
  )
}
