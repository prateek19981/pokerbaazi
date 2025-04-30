import React from 'react'
import { CustomFastText, CustomImage, CustomPressable, CustomView } from '@components'
import { useNavigation } from '@react-navigation/native'
import { styles } from './poker-tv-error.styles'
import { getImage } from '@assets'
import { translate } from '@translate'
import { ScreenHeader } from '@components'
import { ViewStyle } from 'react-native'

export interface PokerTvErrorProps {
  buttonTitle?: string
  onPress?: FunctionType
  showHeader?: boolean
  headerTitle?: string
  headerContainerStyle?: ViewStyle
}
export const PokerTvError: React.FC<PokerTvErrorProps> = (props) => {
  const { buttonTitle = '', onPress, showHeader = false, headerTitle = '', headerContainerStyle = {} } = props
  const navigation = useNavigation()
  const buttonText = buttonTitle || (onPress ? translate('pokerTv.reload') : translate('pokerTv.okay'))
  return (
    <CustomView style={styles.Container}>
      {showHeader && <ScreenHeader containerStyle={[styles.HeaderContainer, headerContainerStyle]} title={headerTitle} />}
      <CustomView style={styles.Container}>
        <CustomImage source={getImage('modal_error_try_again')} style={styles.BannerThumbnail} />
        <CustomFastText style={styles.SomethingText}>{translate('pokerTv.errorMessage')}</CustomFastText>
        <CustomFastText style={styles.PleaseText}>{translate('pokerTv.tryAgain')}</CustomFastText>
        <CustomPressable onPress={ onPress || navigation.goBack} style={styles.ButtonContainer}>
          <CustomFastText style={styles.OkayText}>{buttonText}</CustomFastText>
        </CustomPressable>
      </CustomView>
    </CustomView>
  )
}