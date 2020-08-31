import * as React from 'react'
import { FunctionComponent, useState } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { Tooltip } from 'react-native-elements'

import { IconHeader, InternetError, LobbyReconnectingLoader } from '../../components'
import { colors, Icon } from '@theme'
import { useStores } from '@models'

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
  },
  {
    title: 'Registered Tourneys',
    IconName: 'registered-tourneys',
  },
  {
    title: 'Leaderboards',
    IconName: 'leader-boards',
  },
  {
    title: 'Tutorial',
    IconName: 'leader-boards',
  },
  {
    title: 'How to play tournaments',
    IconName: 'leader-boards',
  },
]

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = () => {
  const [isShowReconnectingLoader] = useState(false)
  const store = useStores()

  const { isTimeoutError } = store.CashGameStore.groups

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title }, index) => (
        <TouchableOpacity key={`-${index}`} activeOpacity={buttonActiveOpacity} style={styles.DropDownItem}>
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
        size={24}
        style={[styles.TableRoundButton, styles.IconWallet]}/>
      <Tooltip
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
      <FilterButtons filterDetails={store.CashGameStore.groups.filterDetails} />
      <View style={styles.ListContainer}>
        {
          isTimeoutError
            ? (<InternetError connectionStatus={() => {}} />)
            : (<List connected={!isShowReconnectingLoader} groups={store.CashGameStore.groups} />)
        }
      </View>
      {isShowReconnectingLoader && <LobbyReconnectingLoader visible={false} />}
    </View>
  )
}
