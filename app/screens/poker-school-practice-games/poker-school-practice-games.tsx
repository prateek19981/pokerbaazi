import React, { FunctionComponent, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { CommonActions, useNavigation } from '@react-navigation/native'

import { Tooltip, IconHeader, ScreenHeader, HeaderAddCashButton, TinyCarousel } from '@components'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { Device } from '@utils'

import { GAME_LIST_TYPE } from '@constants'
import { styles } from './poker-school-practice-games.styles'
import { HomeCashGames as FreerollsGamesList } from '../../screens/home-cash-games/home-cash-games'
import { useStores } from '@models'

export interface PokerSchoolPracticeGamesProps {
  route: {
    params: {
      tab?: string,
      from?: string
    }
  }
}

const customProps = {
  title: 'Practice Games',
  dropDownHeight: 90,
  dropDownWidth: 180,
}

const dropDownData = [
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.STATIC_SCREENS.HOW_TO_PLAY_POKER, title: 'How To Play Poker' }
  },
  {
    title: 'My Profile',
    IconName: 'lobby-drawer-my-profile',
    navigateTo: 'DrawerMyInfo',
    navigationParams: { goBackRoute: null, goBackRouteParams: null }
  },
]

export const PokerSchoolPracticeGames: FunctionComponent<PokerSchoolPracticeGamesProps> = props => {
  const navigation = useNavigation()
  const tooltipRef = useRef(null)
  const store = useStores()

  const { avatarImage } = store.AuthStore
  const practiceGamesFreeBanners = store?.AppConfigStore?.freerRollList

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={config.BUTTON_ACTIVE_OPACITY}
          style={styles.DropDownItem}
          onPress={() => { navigateTo && navigation.navigate(navigateTo, navigationParams); tooltipRef.current.toggleTooltip() } }
        >
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
    <View style={styles.HeaderRightComponentContainer}>
      {Device.isFull && <HeaderAddCashButton/>}
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.palette.white}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}/>
      </Tooltip>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        avatarImage={avatarImage}
        rightComponent={getRightComponent()}
        title={customProps.title}
        titleColor={colors.palette.black}
        barStyle={'dark-content'}
        containerStyle={styles.HeaderContainer}
      />
      <View style={styles.ListContainer}>
        {practiceGamesFreeBanners && <TinyCarousel tournamentBanners={practiceGamesFreeBanners} />}
        <FreerollsGamesList showBanners={true} route={{ params: { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: 'PokerSchoolPracticeGames' } }}/>
      </View>
    </View>
  )
}
