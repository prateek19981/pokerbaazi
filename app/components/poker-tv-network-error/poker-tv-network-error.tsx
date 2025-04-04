
import React, { FC, useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { colors } from '@theme'
import { CustomFastText, ScreenHeader } from '@components'
import { useNavigation } from '@react-navigation/core'

import { styles } from './poker-tv-network-error.styles'
import { SVGS } from '@assets'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'
import { ViewStyle } from 'react-native'

export interface PokerTvNetworkErrorProps {
  showHeader?: boolean
  isFlex?: boolean
  onRetry: () => Promise<void>
  style?: ViewStyle
}
export const PokerTvNetworkError: FC<PokerTvNetworkErrorProps> = observer(({style = {}, showHeader = true, isFlex = false, onRetry }) => {
  const navigation = useNavigation()
  const store = useStores()
  const isRetryInProgress = useRef(false)
  const handleRetry = useRef(async () => {
    try {
      if (!isRetryInProgress.current) {
        isRetryInProgress.current = true
        await onRetry()
        await store.AuthStore.authenticateOGE(false, false)
        isRetryInProgress.current = false
      }
    } catch (e) {
      isRetryInProgress.current = false
    }
  }).current

  const handleGoBack = useRef((): void => {
    handleRetry()
    navigation.goBack()
  }).current

  return (
    <View style={[isFlex ? styles.FlexContainer : styles.AbsoluteContainer, style]}>
      {!!showHeader && <ScreenHeader containerStyle={styles.HeaderContainer} />}
      <View style={styles.ScreenContainer}>
        <View style={styles.IconContainer}>
          <SVGS.NetworkError height={64} width={64} color={colors.palette.white} />
        </View>
        <CustomFastText style={styles.ConnectionTitle}>{translate('pokerTv.youAreOffline')}</CustomFastText>
        <CustomFastText style={styles.ConnectionDescription}>{translate('pokerTv.networkError')}</CustomFastText>
        <TouchableOpacity onPress={handleGoBack} style={styles.Button}>
          <CustomFastText style={styles.ButtonText}>{translate('pokerTv.okay')}</CustomFastText>
        </TouchableOpacity>
      </View>
    </View>
  )
})
