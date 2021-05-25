import * as React from 'react'
import { FunctionComponent, useRef } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from '../../components/tooltip/tooltip'
import { IconHeader } from '../../components'
import { colors, Icon } from '@theme'
import { CommonActions, useNavigation } from '@react-navigation/native'
import { styles } from './home-practice-games.styles'
import { ScreenHeader } from '../../components/screen-header/screen-header'
import { LobbyType } from '../../models/constants'
import { useStores } from '@models'
import { URL } from '../static-screen-urls'
import { HomePracticeGamesTopNavigator } from '../../navigation/home-practice-games-navigator'

const buttonActiveOpacity = 0.6

export interface HomePracticeGamesProps {
  route: {
    params: {
      tab?: string,
      from?: string
    }
  }
}

const customProps = {
  title: 'Freerolls & Practice',
  dropDownHeight: 180,
  dropDownWidth: 230,
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'DrawerMyTickets',
    navigationParams: {}
  },
  {
    title: 'Registered Tourneys',
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LobbyType.practiceGame }
  },
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: { goBackRoute: null, goBackRouteParams: null }
  },
  {
    title: 'How to play poker',
    IconName: 'leader-boards',
    navigateTo: 'BrowserView',
    navigationParams: { uri: URL.HOW_TO_PLAY_POKER }
  },
]

export const HomePracticeGames: FunctionComponent<HomePracticeGamesProps> = props => {
  const navigation = useNavigation()
  const tooltipRef = useRef(null)
  const store = useStores()
  const { tab } = props.route?.params || { tab: 'FreerollsTourney' }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <TouchableOpacity
          key={`key-${index}`}
          activeOpacity={buttonActiveOpacity}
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
    <>
      <IconHeader icon="header-wallet"
        color={colors.palette.white}
        onPress={() => navigation.navigate('Cashier')}
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}/>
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
    </>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={() => {
          navigation.dispatch((state) => (
            CommonActions.reset({
              ...state,
              history: []
            })))
          navigation.navigate('LobbyNavigator')
        }}
      />
      <View style={styles.ListContainer}>
        <HomePracticeGamesTopNavigator {...props}/>
      </View>
    </View>
  )
}
