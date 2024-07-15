import React, { ReactElement, useRef } from 'react'
import { TextStyle, View, ViewStyle } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { useStores } from '@models'

import { HomeScreenSectionBody } from '../home-screen-section-body'

interface HomeScreenFtdProps {
  HeaderComponent: ReactElement
  containerStyle: ViewStyle
  section: HomeSectionType
  screenMargin: number
  customButtonTextStyle: TextStyle
  appLanguage: string
  homeBanners: ObjectType
  PlotlineWidgetTop: ReactElement | null
  PlotlineWidgetBottom: ReactElement | null
}

export const HomeScreenFtd = observer((props: HomeScreenFtdProps) => {

  const { homeBanners, section, screenMargin, appLanguage, customButtonTextStyle, HeaderComponent, containerStyle, PlotlineWidgetTop, PlotlineWidgetBottom } = props

  const store = useStores()
  const navigation = useNavigation()

  const { ftdBonus } = store.UserStore

  const onNavigationPress = useRef(() => {
    trackEventCleverTap(TRACK_EVENTS.DEPOSIT_CODE_BANNER_CLICKED, store.AuthStore, {
      banner_name: section.key,
    })
    // common banner clicked event
    trackEventCleverTap(TRACK_EVENTS.BANNER_CLICKED, store.AuthStore, {
      banner_name: section.key,
      lobby_name: 'Home Screen',
      redirection: 'CashierAddCash',
      banner_type: 'Deposit code',
    })
    navigation.navigate('CashierAddCash', { couponApplied: ftdBonus.ftdFeaturedCode, couponMinDeposit: 0 })
  }).current

  if (!ftdBonus.ftdStatus && homeBanners[section.itemsKey]?.length) {
    return (
      <>
        {PlotlineWidgetTop}
        <View style={containerStyle}>
          {HeaderComponent}
          <HomeScreenSectionBody
            section={section}
            screenMargin={screenMargin}
            customButtonTextStyle={customButtonTextStyle}
            navigateTo={onNavigationPress}
            appLanguage={appLanguage}
            homeBanners={homeBanners}
          />
        </View>
        {PlotlineWidgetBottom}
      </>
    )
  }
  return null
})
