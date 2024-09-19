import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { BonusTimer, CustomFastText, CustomImage, CustomShadowedView, CustomTouchable, CustomTouchableOpacity, Icon } from '@components'

import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { getImage } from '@assets'
import { config } from '@config'

import { SectionCardProps } from './cashier-other-item.props'
import { makeStyles } from './cashier-other-item.styles'

const Container = Device.isIOS ? CustomTouchable : CustomTouchableOpacity

export const CashierOtherItem: React.FunctionComponent<SectionCardProps> = (props) => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()
  const { navigateTo, icon, title, description, options, timer, testID } = props

  const onPress = useRef(() => {
    navigateTo === 'PostSignupBonus' && trackEventCleverTap(TRACK_EVENTS.INVITE_CODE_CLICKED_CASHIER, store.AuthStore)
    if (navigateTo === 'BrowserView' && options.uri === config.CASHIER_FAQ_MSITE) {
      options.uri = `${config.CASHIER_FAQ_MSITE}?${store.UserStore.getChatBotQueryString()}`
    } else if (navigateTo === 'ResponsibleGaming') {
      trackEventCleverTap(TRACK_EVENTS.RG_SECTION_CLICKED, store.AuthStore, { source: 'wallet-screen' })
    }
    navigation.navigate(navigateTo, options)
  }
  ).current

  const iconName: any = `${icon}${isDark ? '_dark' : ''}`
  return (
    <Container testID={testID} useRn={true} onPress={navigateTo ? onPress : undefined}>
      <CustomShadowedView style={styles.SmallCardView}>
        {icon && <CustomImage source={getImage(iconName)} style={styles.CardIconOffset} />}
        <View style={styles.ButtonTextContainer}>
          <CustomFastText style={styles.OtherGreyStaticText}>{title}</CustomFastText>
          <CustomFastText style={styles.OtherGreySubText}>{description} <BonusTimer timer={timer} /></CustomFastText>
        </View>
        <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
      </CustomShadowedView>
    </Container>
  )
}
