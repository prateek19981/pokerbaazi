import { CustomButton, CustomImage, CustomImageBackground, CustomText, CustomView } from '@components'
import React from 'react'
import { styles } from './support-banner.style'
import { getImage } from '@assets'
import { useNavigation } from '@react-navigation/native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { StoreRef } from '@models'

interface ISupportBanner {
  title: string
  subTitle: string
}
export const SupportBanner: React.FC<ISupportBanner> = (props: ISupportBanner) => {
  const { title, subTitle } = props
  const navigation = useNavigation()
  const handlePress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.RG_GET_HELP_CLICKED, StoreRef.store.AuthStore)
    navigation.navigate('BaaziCare')
  }
  return (
    <CustomImageBackground source={getImage('support_bg')} style={styles.MainBanner} imageStyle={styles.BackgroundImage}>
      <CustomView style={styles.Textwrapper}>
        <CustomView style={styles.TextContainer}>
          <CustomText style={styles.PrimaryText}>{title}</CustomText>
          <CustomText style={styles.SecondaryText}>{subTitle}</CustomText>
        </CustomView>
        <CustomButton title={'Connect Now'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonTitle} onPress={handlePress} />
      </CustomView>
      <CustomImage source={getImage('baazi_care_logo')} style={styles.Image} resizeMode={'stretch'} />
    </CustomImageBackground>
  )
}
