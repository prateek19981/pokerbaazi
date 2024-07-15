import React, { useCallback, useRef } from 'react'
import { Linking, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CardView, CustomTouchableOpacity, Icon, ScreenHeader } from '@components'
import { palette, useTheme } from '@theme'
import { useStores } from '@models'
import { Device, FlatList, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { config } from '@config'

import { makeStyles } from '../lobby-more/lobby-more.styles'

export interface LobbyMoreProps {}
const options = [
  { key: 'invite-&-earn', title: "Invite Friends, Earn Money", iconName: "more-invite", navigateTo: "Referral", navigationParams: {} },
  { key: 'how-to-play', title: "How To Play Poker", iconName: "table-hands", navigateTo: "BrowserView", navigationParams: { uri: config.HOW_TO_PLAY_POKER, title: 'How To Play Poker' } },
  { key: 'responsible-gaming', title: "Responsible Gaming", iconName: "more-responsible", navigateTo: "ResponsibleGaming", navigationParams: {} },
  { key: 'baazi-fair-play', title: "Baazi Fair Play", iconName: "fair-play", navigateTo: "BrowserView", navigationParams: { uri: config.BAAZI_FAIR_PLAY, title: 'Baazi Fair Play', showHeader: false } },
  { key: 'helpdesk', title: "Helpdesk", iconName: "lobby-drawer-help-desk", navigateTo: "BrowserView", navigationParams: { uri: config.HELP_DESK, title: 'Helpdesk', showHeader: false } },
  { key: 'poker-school', title: "Poker School", iconName: "more-school", navigateTo: "BrowserView", navigationParams: { uri: Device.isIOS ? config.POKERBAAZI_SCHOOL : config.POKERBAAZI_SCHOOL_PLAY_STORE, title: 'PokerBaazi School' } },
  { key: 'security-&-privacy', title: "Security & Privacy Policy", iconName: "more-security", navigateTo: "BrowserView", navigationParams: { uri: config.SECURITY_PRIVACY_POLICY, title: 'Security & Privacy Policy' } },
  { key: 'rng-certification', title: "RNG Certification", iconName: "more-certification", navigateTo: "BrowserView", navigationParams: { uri: config.RNG_CERTIFICATIONS, title: 'RNG Certification' } },
  { key: 'careers', title: "Careers", iconName: "more-jobs", navigateTo: "BrowserView", navigationParams: { uri: config.JOBS, title: 'Jobs' } },
  { key: 'about-us', title: "About Us (Baazi Games)", iconName: "more-about", navigateTo: "BrowserView", navigationParams: { uri: config.ABOUT_US, title: 'About Us (Baazi Games)' } },
  { key: 'terms-of-use', title: "Terms of Use", iconName: "more-terms", navigateTo: "BrowserView", navigationParams: { uri: config.TERMS_OF_USE, title: 'Terms of Use' } },
  { key: 'legality', title: "Legality", iconName: "more-legal", navigateTo: "BrowserView", navigationParams: { uri: config.LEGALITY, title: 'Legality' } },
]

const ITEM_HEIGHT = 57

export const LobbyMore: React.FunctionComponent<LobbyMoreProps> = observer(() => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const navigation = useNavigation()

  const handleNavigate = useRef((item) => {
    if (item.key === 'poker-school') {
      Linking.openURL(item.navigationParams.uri)
    } else if (item.key === 'helpdesk') {
      const queryString = store.UserStore.getProfileQueryString()
      const newNavigationParams = { ...item.navigationParams, uri: `${item.navigationParams.uri}?${queryString}` }
      navigation.navigate(item.navigateTo, newNavigationParams)
    } else {
      if (item.key === 'baazi-fair-play') {
        trackEventCleverTap(TRACK_EVENTS.BAAZI_FAIR_PLAY_CLICK, store.AuthStore)
      }
      navigation.navigate(item.navigateTo, item.navigationParams)
    }
  }).current

  const renderItem = ({ item }) => {
    return (
      <CustomTouchableOpacity
        style={styles.Content}
        onPress={() => handleNavigate(item)}>
        <View style={styles.LabelContainer}>
          <Icon color={colors.inverseBlackWhiteColor} name={item.iconName} size={20} />
          <CustomFastText style={styles.Label}>{item.title}</CustomFastText>
        </View>
        <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.black}/>
      </CustomTouchableOpacity>
    )
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  return (
    <View style={styles.Container}>
      <ScreenHeader avatarImage={store.AuthStore.avatarImage} activeAvatar= {store.AuthStore.activeAvatar} avatarExternalImage={store.AuthStore.avatarExternalImage} containerStyle={styles.HeaderContainer} />

      <FlatList
        data={options}
        renderItem={renderItem}
        keyExtractor={(item) => item.key}
        getItemLayout={getItemLayout}
        ListFooterComponent={<View style={styles.ListFooter}/>}
      />

      <CardView style={styles.NeedHelpContainer}>
        <CustomTouchableOpacity hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
          style={styles.NeedHelp}
          onPress={() => {
            const queryString = store.UserStore.getProfileQueryString()
            navigation.navigate('BrowserView', {
              uri: `${config.CHAT_WITH_US}?${queryString}`,
              title: 'Helpdesk',
              showHeader: false,
            })
          }}>
          <Icon name={'more-help'} size={18} color={colors.palette.white} />
          <CustomFastText style={styles.LabelNeedHelp}>Chat with us</CustomFastText>
        </CustomTouchableOpacity>
      </CardView>
    </View>
  )
})
