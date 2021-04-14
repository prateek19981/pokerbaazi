import React, { useEffect, useCallback, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { View, Text, TouchableOpacity } from 'react-native'
import { useNavigation } from '@react-navigation/native'

import { colors, Icon } from '@theme'
import { styles } from '../lobby-more/lobby-more.styles'
import { CardView, ScreenHeader } from '@components'
import { URL } from '../static-screen-urls'

import { useStores } from '@models'
import { FlatList } from 'react-native-gesture-handler'
import { Hansel } from '@services'

export interface LobbyMore {}
const options = [
  { title: "Invite Friends, Earn Money", iconName: "more-invite", navigateTo: "Referral", navigationParams: {} },
  { title: "How To Play Poker", iconName: "table-hands", navigateTo: "BrowserView", navigationParams: { uri: URL.HOW_TO_PLAY_POKER, title: 'How To Play Poker' } },
  { title: "Responsible Gaming", iconName: "more-responsible", navigateTo: "ResponsibleGaming", navigationParams: {} },
  { title: "Helpdesk", iconName: "lobby-drawer-help-desk", navigateTo: "BrowserView", navigationParams: { uri: URL.HELP_DESK, title: 'Helpdesk' } },
  { title: "PokerBaazi School", iconName: "more-school", navigateTo: "BrowserView", navigationParams: { uri: URL.POKERBAAZI_SCHOOL, title: 'PokerBaazi School' } },
  { title: "Security & Privacy Policy", iconName: "more-security", navigateTo: "BrowserView", navigationParams: { uri: URL.SECURITY_PP, title: 'Security & Privacy Policy' } },
  { title: "RNG Certification", iconName: "more-certification", navigateTo: "BrowserView", navigationParams: { uri: URL.RNG_CERTIFICATIONS, title: 'RNG Certification' } },
  { title: "Careers", iconName: "more-jobs", navigateTo: "BrowserView", navigationParams: { uri: URL.JOBS, title: 'Jobs' } },
  { title: "About Us (Baazi Games)", iconName: "more-about", navigateTo: "BrowserView", navigationParams: { uri: URL.ABOUT_US, title: 'About Us (Baazi Games)' } },
  { title: "Terms of Use", iconName: "more-terms", navigateTo: "BrowserView", navigationParams: { uri: URL.TERMS_OF_USE, title: 'Terms of Use' } },
  { title: "Legality", iconName: "more-legal", navigateTo: "BrowserView", navigationParams: { uri: URL.LEGALITY, title: 'Legality' } },
]

const ITEM_HEIGHT = 57

export const LobbyMore: React.FunctionComponent<LobbyMore> = observer(() => {
  // Pull in one of our MST stores
  // const { someStore, anotherStore } = useStores()
  // OR
  const store = useStores()
  const authDetails = store.AuthDetails
  // Pull in navigation via hook

  const navigation = useNavigation()

  const handleNavigate = useRef((item) => {
    navigation.navigate(item.navigateTo, item.navigationParams)
  }).current

  const renderItem = ({ item, index }) => {
    return (
      <TouchableOpacity activeOpacity={0.6}
        style={styles.Content}
        onPress={() => handleNavigate(item)}>
        <View style={styles.LabelContainer}>
          <Icon name={item.iconName} size={20} />
          <Text style={styles.Label}>{item.title}</Text>
        </View>
        <Icon name={'more-arrow'} size={10} />
      </TouchableOpacity>
    )
  }

  const getItemLayout = useCallback((data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }, [ITEM_HEIGHT])

  useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      console.log(store.NavigationState.currentRouteName)
      if (store.NavigationState.currentRouteName !== 'More') {
        Hansel.trackEvent('more_tab_press', { userId: store.AuthDetails.userId, username: store.AuthDetails.userNickname })
      }
    })
    return unsubscribe
  }, [navigation])

  return (
    <View style={styles.Container}>
      <ScreenHeader
        showUserAvatar={true}
        avatarImage={authDetails.avatarImage}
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
              uri: URL.NEED_HELP,
              title: 'Need Help?',
            })
          }}>
          <Icon name={'more-help'} size={18} color={colors.palette.white} />
          <Text style={styles.LabelNeedHelp}>Need Help?</Text>
        </TouchableOpacity>
      </CardView>
    </View>
  )
})
