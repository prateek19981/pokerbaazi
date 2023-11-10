import React, { useRef } from 'react'
import { View } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { BonusTimer, CustomImage, CustomShadowedView, CustomText, CustomTouchable, CustomTouchableOpacity, Icon } from '@components'

import { TRACK_EVENTS, images, trackEventCleverTap } from '@utils'
import { useTheme } from '@theme'
import { useStores } from '@models'

import { SectionCardProps } from './cashier-other-item.props'
import { makeStyles } from './cashier-other-item.styles'
import { config } from '@config'
import { Device } from '@baazi-games/rn-utils-device'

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
    }
    navigation.navigate(navigateTo, options)
  }
  ).current

  return (
    <CustomShadowedView>
      <Container testID={testID} useRn={true} style={styles.SmallCardView} onPress={navigateTo && onPress}>
        <View style={styles.Row}>
          {/* <View style={styles.CardIconOffsetContainer}> */}
            {icon && <CustomImage source={isDark ? images[icon + '_dark'] : images[icon]} style={styles.CardIconOffset} />}
          {/* {Icon1 && <Icon1 stroke={isDark ? colors.palette.white : colors.palette.blue67} />} */}
        {/* </View> */}

        <View style={styles.ButtonTextContainer}>
          <CustomText style={styles.OtherGreyStaticText}>{title}</CustomText>
          <CustomText style={styles.OtherGreySubText}>{description} <BonusTimer timer={timer} /></CustomText>
        </View>
      </View>
      <Icon name={'ios-arrow-forward'} color={colors.palette.grey646} size={16} />
    </Container>
    </CustomShadowedView>
  )
}
