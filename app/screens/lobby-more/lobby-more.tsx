import React, { useCallback, useEffect, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CardView, ScreenHeader } from '@components'
import { colors, Icon, palette, useTheme } from '@theme'
import { useStores } from '@models'
import { FlatList, TRACK_EVENTS, trackCustomEventHansel } from '@utils'
import { config } from '@config'

import { makeStyles } from '../lobby-more/lobby-more.styles'

export interface LobbyMoreProps {}
const options = [
  { title: "Invite Friends, Earn Money", iconName: "more-invite", navigateTo: "Referral", navigationParams: {} },
  { title: "How To Play Poker", iconName: "table-hands", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.HOW_TO_PLAY_POKER, title: 'How To Play Poker' } },
  { title: "Responsible Gaming", iconName: "more-responsible", navigateTo: "ResponsibleGaming", navigationParams: {} },
  { title: "Helpdesk", iconName: "lobby-drawer-help-desk", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.HELP_DESK, title: 'Helpdesk', showHeader: false } },
  { title: "PokerBaazi School", iconName: "more-school", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.POKERBAAZI_SCHOOL, title: 'PokerBaazi School' } },
  { title: "Security & Privacy Policy", iconName: "more-security", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.SECURITY_PP, title: 'Security & Privacy Policy' } },
  { title: "RNG Certification", iconName: "more-certification", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.RNG_CERTIFICATIONS, title: 'RNG Certification' } },
  { title: "Careers", iconName: "more-jobs", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.JOBS, title: 'Jobs' } },
  { title: "About Us (Baazi Games)", iconName: "more-about", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.ABOUT_US, title: 'About Us (Baazi Games)' } },
  { title: "Terms of Use", iconName: "more-terms", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.TERMS_OF_USE, title: 'Terms of Use' } },
  { title: "Legality", iconName: "more-legal", navigateTo: "BrowserView", navigationParams: { uri: config.STATIC_SCREENS.LEGALITY, title: 'Legality' } },
]

const ITEM_HEIGHT = 57

export const LobbyMore: React.FunctionComponent<LobbyMoreProps> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const authDetails = store.AuthStore
  const navigation = useNavigation()

  const handleNavigate = useRef((item) => {
    navigation.navigate(item.navigateTo, item.navigationParams)
  }).current

  const renderItem = ({ item }) => {
    return (
      <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY}
        style={styles.Content}
        onPress={() => handleNavigate(item)}>
        <View style={styles.LabelContainer}>
          <Icon color={colors.inverseBlackWhiteColor} name={item.iconName} size={20} />
          <Text style={styles.Label}>{item.title}</Text>
        </View>
        <Icon name={'more-arrow'} size={10} color={isDark ? palette.white : palette.black}/>
      </TouchableOpacity>
    )
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  useEffect(() => {
    return navigation.addListener('tabPress', () => {
      if (store.NavigationState.currentRouteName !== 'More') {
        trackCustomEventHansel(TRACK_EVENTS.MORE_TAB_PRESS, {
          userId: store.AuthStore.userId,
          username: store.AuthStore.userNickname
        })
      }
    })
  }, [navigation])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={authDetails.avatarImage}
        containerStyle={styles.HeaderContainer}
      />

      <FlatList
        data={options}
        renderItem={renderItem}
        keyExtractor={(item, index) => String(index)}
        getItemLayout={getItemLayout}
      />

      <CardView style={styles.NeedHelpContainer}>
        <TouchableOpacity hitSlop={{ top: 10, left: 10, bottom: 10, right: 10 }}
          style={styles.NeedHelp}
          onPress={() => {
            navigation.navigate('BrowserView', {
              uri: config.STATIC_SCREENS.CHAT_WITH_US,
              title: 'Helpdesk',
            })
          }}>
          <Icon name={'more-help'} size={18} color={colors.palette.white} />
          <Text style={styles.LabelNeedHelp}>Chat with us</Text>
        </TouchableOpacity>
      </CardView>
    </View>
  )
})
