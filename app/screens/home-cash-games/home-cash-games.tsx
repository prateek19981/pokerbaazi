import * as React from 'react'
import { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from 'react-native-elements'
import { translate } from '../../i18n/translate'
import { observer } from 'mobx-react-lite'
import { IconHeader, InternetError } from '../../components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'

import { FilterButtons, List } from './components'
import { styles } from './home-cash-games.styles'
import { ScreenHeader } from '../../components/screen-header/screen-header'

const buttonActiveOpacity = 0.6

export interface HomeCashGamesProps {
}

const customProps = {
  title: 'Cash Games',
  dropDownHeight: 220,
  dropDownWidth: 230,
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'MyTickets'
  },
  {
    title: 'Registered Tourneys',
    IconName: 'registered-tourneys',
    navigateTo: ''
  },
  {
    title: 'Leaderboards',
    IconName: 'leader-boards',
    navigateTo: ''
  },
  {
    title: 'Tutorial',
    IconName: 'leader-boards',
    navigateTo: ''
  },
  {
    title: 'How to play tournaments',
    IconName: 'leader-boards',
    navigateTo: ''
  },
]

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = observer((props) => {
  const [isShowReconnectingLoader] = useState(false)
  const navigation = useNavigation()
  const store = useStores()
  const tooltipRef = useRef(null)

  const groups = store.HomeCashGamesGroups
  const { isTimeoutError, filterDetails } = store.HomeCashGamesGroups

  useEffect(() => {
    if (store.PokerTables.isTransitionComplete) {
      store.PokerTables.setTransitionComplete(false)
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo }, index) => (
        <TouchableOpacity key={`key-${index}`} activeOpacity={buttonActiveOpacity} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo); tooltipRef.current.toggleTooltip() } }>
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
      />
      <FilterButtons filterDetails={filterDetails}/>
      <View style={styles.ListContainer}>
        {
          isTimeoutError
            ? (<InternetError connectionStatus={() => {}}/>)
            : (<List connected={!isShowReconnectingLoader} groups={groups}/>)
        }
      </View>
    </View>
  )
})
