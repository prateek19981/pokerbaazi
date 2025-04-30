
import React, { FC, useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { colors } from '@theme'
import { CustomFastText, ScreenHeader } from '@components'

import { styles } from './poker-tv-network-error.styles'
import { SVGS } from '@assets'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { translate } from '@translate'
import { ViewStyle } from 'react-native'
import { Logger } from '@services'
import { useNavigation } from '@react-navigation/native'

export interface PokerTvNetworkErrorProps {
  showHeader?: boolean
  isFlex?: boolean
  buttonTitle?: string
  headerTitle?: string
  headerContainerStyle?: ViewStyle
  onRetry?: (...args) => Promise<void> | void
  style?: ViewStyle
}
export const PokerTvNetworkError: FC<PokerTvNetworkErrorProps> = observer((props) => {
  const { buttonTitle = '', style = {}, showHeader = true, isFlex = false, onRetry, headerTitle = '', headerContainerStyle } = props
  const navigation = useNavigation()
  const buttonText = buttonTitle || (onRetry ? translate('pokerTv.reload') : translate('pokerTv.okay'))

  const handleRetry = useRef(async () => {
    if (onRetry) {
      await onRetry?.()
    } else {
      navigation?.goBack?.()
    }
  }).current

  return (
    <View style={[isFlex ? styles.FlexContainer : styles.AbsoluteContainer, style]}>
      {!!showHeader && <ScreenHeader containerStyle={[styles.HeaderContainer, headerContainerStyle]} title={headerTitle} />}
      <View style={styles.ScreenContainer}>
        <View style={styles.IconContainer}>
          <SVGS.NetworkError height={64} width={64} color={colors.palette.white} />
        </View>
        <CustomFastText style={styles.ConnectionTitle}>{translate('pokerTv.youAreOffline')}</CustomFastText>
        <CustomFastText style={styles.ConnectionDescription}>{translate('pokerTv.networkError')}</CustomFastText>
        <TouchableOpacity onPress={handleRetry} style={styles.Button}>
          <CustomFastText style={styles.ButtonText}>{buttonText}</CustomFastText>
        </TouchableOpacity>
      </View>
    </View>
  )
})
