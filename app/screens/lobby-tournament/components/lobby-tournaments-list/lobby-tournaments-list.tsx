import * as React from 'react'
import { useState } from 'react'
import { FlatList, Text, View } from 'react-native'

import { lobbyTournamentsListStyles as styles } from './lobby-tournaments-list.styles'
import LateReg from './assets/late-reg-available-icon.svg'
import Starting from './assets/starting-next-hours-icon.svg'
import StartingLater from './assets/starting-later-icon.svg'
import StartedFinished from './assets/started-finished-icon.svg'

import { LobbyTournamentsListItem } from '../lobby-tournaments-list-item/lobby-tournaments-list-item'
import { LobbyTournamentBanner } from '../lobby-tournament-banner/lobby-tournament-banner'

import data from './assets/data.json'

export interface LobbyTournamentsListProps {
}

export const LobbyTournamentsList: React.FunctionComponent<LobbyTournamentsListProps> = (props) => {
  const [refresh, setRefresh] = useState(false)

  // @ts-ignore
  const _renderListItem = ({ item }) => {
    if (item.id === 'banners') {
      return (
        <View style={styles.LobbyTournamentBannerWrapper}>
          <LobbyTournamentBanner/>
        </View>
      )
    } else if (item.header) {
      return (
        <View style={styles.Content}>
          {item.headerIcon === 'LateReg' && <LateReg style={styles.ContentIcon}/>}
          {item.headerIcon === 'Registering' && <Starting style={styles.ContentIcon}/>}
          {item.headerIcon === 'Announced' && <StartingLater style={styles.ContentIcon}/>}
          {item.headerIcon === 'Finished' && <StartedFinished style={styles.ContentIcon}/>}
          <Text style={styles.ContentValue}>{item.header}</Text>
        </View>
      )
    } else if (!item.header) {
      return (
        <LobbyTournamentsListItem
          gameCardTitle={item.gameCardTitle}
          gameCardIcon={item.gameCardIcon}
          featured={item.featured}
          totalValue={item.totalValue}
          totalPlayersCount={item.totalPlayersCount}
          minBuyInValue={item.minBuyIn}
          currentDate={item.currentDate}
          currentTime={item.currentTime}
          preset={item.preset}
          onViewTapped={() => {
            return true
          }}
          showTicket={item.showTicket}
        />
      )
    }
  }
  const _renderEmptyListComponent = () => {
    return (
      <View style={styles.EmptyListComponent}>
        <Text>No tables match your filter criteria.</Text>
      </View>
    )
  }

  return (
    <View style={styles.Wrapper}>
      <FlatList
        contentContainerStyle={styles.ContentContainerStyle}
        data={data}
        bounces={true}
        overScrollMode={'always'}
        renderItem={_renderListItem}
        keyExtractor={(item) => item.id}
        refreshing={refresh}
        onRefresh={() => {
          setRefresh(true)
          setTimeout(() => {
            setRefresh(false)
          }, 1000)
        }}
        ListEmptyComponent={_renderEmptyListComponent}
      />
    </View>
  )
}
