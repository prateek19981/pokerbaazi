import React from 'react'
import { CustomFastText, CustomImage, CustomPressable, CustomView } from '@components'
import { useNavigation } from '@react-navigation/native'
import { styles } from './poker-tv-error.styles'
import { getImage } from '@assets'
import { translate } from '@translate'

export const PokerTvError: React.FC = () => {
  const navigation = useNavigation()
  return (
    <CustomView style={styles.Container}>
      <CustomImage  source={ getImage('modal_error_try_again')} style={styles.BannerThumbnail} />
      <CustomFastText style={styles.SomethingText}>{translate('pokerTv.errorMessage')}</CustomFastText>
      <CustomFastText style={styles.PleaseText}>{translate('pokerTv.tryAgain')}</CustomFastText>
      <CustomPressable onPress={navigation.goBack} style={styles.ButtonContainer}>
        <CustomFastText style={styles.OkayText}>{translate('pokerTv.okay')}</CustomFastText>
      </CustomPressable>
    </CustomView>
  )
}
