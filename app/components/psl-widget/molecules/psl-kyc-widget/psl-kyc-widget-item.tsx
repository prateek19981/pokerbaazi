import { CustomImage, CustomImageBackground, CustomPressable, CustomText, CustomView } from '@components'
import { styles } from './psl-kyc-widget-item.styles'
import { useStores } from '@models'
import { getImage } from '@assets'
import { RootNavigation, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useRef } from 'react'
import { PSLHomeTabName } from '@constants'

export const PSLKycCard = (): React.JSX.Element => {
  const store = useStores()
  const kycCardConfig = store.AppStaticConfigStore.pslConfig?.widgets?.kyc ?? {}

  const onPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, store.AuthStore, {
      button_name: 'complete_kyc'
    })
    RootNavigation.navigate('DrawerKycWrapper')
  }).current

  const goToHome = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.PSL_CLAIM, store.AuthStore, {
      button_name: 'primary_pslHome_click'
    })
    RootNavigation.navigate('PSL', {
      screen: PSLHomeTabName.Overview
    })
  }).current

  return (
    <CustomView style={styles.ItemContainer}>
      <CustomImageBackground source={getImage('psl_widget_bg_image2')} style={styles.ImageContainer}>
        <CustomView style={styles.ItemSubView}>
          <CustomView style={styles.HeadingContainer}>
            <CustomText style={styles.Heading}>{kycCardConfig.title}</CustomText>
            <CustomText style={styles.Label}>{kycCardConfig.description}</CustomText>
          </CustomView>
          <CustomImage source={getImage('psl_logo')} style={styles.Icon} resizeMode='contain'/>
        </CustomView>
        <CustomView style={styles.ButtonRow}>
          <CustomPressable style={[styles.ButtonStyle, styles.SecondaryButton]} onPress={goToHome}>
            <CustomText style={[styles.ButtonText, styles.SecondaryButtonText]}>{kycCardConfig.secondaryButtonText}</CustomText>
          </CustomPressable>
          <CustomPressable style={styles.ButtonStyle} onPress={onPress}>
            <CustomText style={styles.ButtonText}>{kycCardConfig.buttonText}</CustomText>
          </CustomPressable>
        </CustomView>
      </CustomImageBackground>
    </CustomView>
  )
}
