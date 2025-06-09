import { observer } from 'mobx-react-lite'
import React, { ReactElement } from 'react'
import { SharedValue } from 'react-native-reanimated'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { useStores } from '@models'
import { getImage, ImageType } from '@assets'
import { styles } from './header-section.styles'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { CustomImageBackground, CustomText, CustomView, CustomTouchableOpacity, Icon, ScreenHeaderScrollable } from '@components'
import { config } from '@config'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { HEADER_HEIGHT, MY_TICKETS_ACTIVE_TAB, MY_TICKETS_MAX_BAR_HEIGHT } from '@constants'

interface HeaderSectionProps {
  heading: string
  description: string
  image?: ImageType
  scrollY: SharedValue<number>
}

export const HeaderSection: React.FC<HeaderSectionProps> = observer(({ heading, description, scrollY }) => {

  const navigation = useNavigation()
  const store = useStores()

  const { activeTab, activeFilteredTickets, pastFilteredTickets } = store.UserTicketsV2Store

  const isScrollEnable = (activeFilteredTickets?.length > 2 && activeTab === MY_TICKETS_ACTIVE_TAB.CURRENT) || (pastFilteredTickets?.length > 2 && activeTab === MY_TICKETS_ACTIVE_TAB.PAST)

  const openWebview = (): void => {
    trackEventCleverTap(TRACK_EVENTS.MY_TICKETS_HOME_QUESTION_MARK_CLICKED, store.AuthStore)
    navigation.navigate('BrowserView', {
      uri: config.MY_TICKETS_WEBVIEW,
      showHeader: false
    })
  }

  const rightComponent = (): ReactElement => (
    <CustomTouchableOpacity testID={'top-detailed-info-icon'} onPress={openWebview}>
      <Icon name="header-question" color={colors.palette.white} size={24} />
    </CustomTouchableOpacity>
  )
  const onBackButtonPress = (): void => {
    navigation.goBack()
  }

  const largeHeaderStyle = useAnimatedStyle(() => {
    const scroll = isScrollEnable ? scrollY.value : 0
    const clampedScroll = Math.min(Math.max(scroll, 0), MY_TICKETS_MAX_BAR_HEIGHT - HEADER_HEIGHT)

    return {
      height: MY_TICKETS_MAX_BAR_HEIGHT,
      transform: [
        { translateY: - clampedScroll }
      ]
    }
  })

  return (
    <>
      <ScreenHeaderScrollable
        scrollY={scrollY}
        titleStyle={null}
        dividerOffset={0}
        rightComponent={rightComponent()}
        onBackButtonPress={onBackButtonPress}
        fadeTitleOnScroll={true}
        fadeBackground={true}
        scrollableHeaderBackgroundStyle={{ backgroundColor: isScrollEnable ? colors.palette.blue04 : colors.palette.transparent }}
        containerBackgroundColor={isScrollEnable ? colors.palette.blue04 : colors.palette.transparent}
        title={isScrollEnable ? 'My Tickets' : ''}
      />
      <Animated.View style={largeHeaderStyle}>
        <CustomImageBackground source={getImage('image_active_tickets_bg')} style={styles.MainContainer} resizeMode="cover">
          <CustomView style={styles.BodyStyle}>
            <CustomText style={styles.Heading}>{heading}</CustomText>
            <CustomText style={styles.Description}>{description}</CustomText>
          </CustomView>
        </CustomImageBackground>
      </Animated.View>
    </>
  )
})
