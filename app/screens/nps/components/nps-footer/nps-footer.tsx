import { getImage } from '@assets'
import { Icon } from '@baazi-games/rn-icomoon'
import { AnimationType, CustomImage, CustomText, CustomTouchable, CustomView } from '@components'
import { StoreRef } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import React, { useMemo, memo } from 'react'
import { styles } from './nps-footer.styles.ts'

interface NPSHeaderProps {
  title?: string
  subTitle?: string
  isNPSPostEnabled?: boolean
  pageUrl?: string
}

export const NpsFooter: React.FunctionComponent<NPSHeaderProps> = memo((props) => {
  const { title, subTitle, isNPSPostEnabled, pageUrl } = props
  const navigation = useNavigation()

  const onHeaderPress = (): void => {
    trackEventCleverTap(TRACK_EVENTS.TCOC_HOMESCREEN_ITEM_CLICKED, StoreRef.store?.AuthStore, {
      button: 'tcoc_terms_and_conditions'
    })
    navigation.navigate('BrowserView', {
      uri: pageUrl || 'https://msite.pokerbaazi.com/thecircuit?tnc=true',
      title: 'Terms and Conditions',
      showHeader: false,
      headerColor: colors.palette.black00,
      backgroundColor: colors.palette.black00
    })
  }

  const animationType = useMemo(() => Device.isIOS ? AnimationType.PRESS : AnimationType.OPACITY, [])

  return (
    <CustomTouchable
      testID={'tnc'}
      style={styles.HeaderContainer}
      onPress={onHeaderPress}
      useRn={Device.isIOS}
      animated={Device.isIOS}
      animationType={animationType}
      activeOpacity={0.6}
    >
      <CustomView style={styles.Header}>
        <CustomView style={styles.HeaderInnerContainer}>
          <CustomView style={styles.IconContainer}>
            <CustomImage source={getImage('image_nps_terms_conditions')} style={styles.TermsConditionsIcon}/>
          </CustomView>
          <CustomText style={styles.Title}>{title}: <CustomText style={styles.TitleCont}>Terms & Conditions</CustomText></CustomText>
        </CustomView>
        <Icon name={'more-arrow'} size={12} color={colors.palette.white} />
      </CustomView>
      {subTitle && <CustomText style={styles.SubTitle}>{subTitle}</CustomText>}
    </CustomTouchable>
  )
})
