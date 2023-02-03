import React, { useCallback } from 'react'
import { Alert, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFlashList,
  CustomImage,
  CustomImageBackground,
  CustomPressable,
  CustomText,
  GenericErrorLottie,
  IconHighlightActiveTable,
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { GameVariants, TourneyType } from '@constants'
import { useTheme } from '@theme'

import PlayersIcon from '../../../../components/common-assets/tournament-players-icon.svg'
import { ITEM_HEIGHT, makeStyles } from './tables.styles'
import { ListLoader } from '../loader/loader'
import { StackActions } from '@react-navigation/native'

export interface TablesScreenProps {
  tourney: TourneyType,
  navigation: any
}

export const Tables: React.FunctionComponent<TablesScreenProps> = observer((props: TablesScreenProps) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { tourney, navigation } = props
  const HomeTourneysDetails = store.HomeTourneysDetails
  const tableList = HomeTourneysDetails.tableList
  const isLoading = HomeTourneysDetails.isLoading
  const openTablesRoomIds = store.PokerTables.openTablesRoomIds

  const navigateToTableNavigator = (item?) => {
    navigation.navigate('PokerTableMain', {
      openTableIds: [item && {
        id: item.id,
        roomId: item.roomId,
        serverId: item.serverId,
        tourneyId: item.tourneyId,
        gameType: item.gameId,
        lobbyId: item.lobbyId,
        serverUrl: item.serverUrl,
        gameId: item.gameId,
        gameTitle: item.gameId ? GameVariants[item.gameId].toUpperCase() : '',
        numberOfSeats: item.maxPlayers,
        coinTypeId: item.coinTypeId,
      }],
      disableAnimation: true
    })
    navigation.dispatch(StackActions.popToTop())
  }

  const onTablePress = useCallback(async item => {
    const tableInfo = await HomeTourneysDetails.observeTable(item.tableId, store.AuthStore.userNickname)
    const isOpenTable = openTablesRoomIds.includes(tableInfo.roomId)

    if (tableInfo && (store.PokerTables.canJoinTables || isOpenTable)) {
      navigateToTableNavigator(tableInfo)
    } else {
      Alert.alert(
        translate('commonMessages.maximumTableOpened'),
        translate('commonMessages.3TablesAllowed'),
        [
          { text: translate('commonMessages.gotoMyTables'), onPress: () => { navigateToTableNavigator() } },
          { text: translate('commonMessages.continue'), onPress: () => { } },
        ],
      )
    }
  }, [tourney.tourneyId])

  const renderItem = useCallback(({ item }) => {
    const tableNumber = item.tableName?.split('#')[1] || 0
    const minStake = convertNumberToCommasKLC(item.minStake, true, false, true)
    const maxStake = convertNumberToCommasKLC(item.maxStake, true, false, true)
    const isEmptyTable = item.status === 0
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    const opacity = isEmptyTable ? 0.5 : 1

    return (
      <View style={styles.ItemContainer}>
        <CustomPressable
          disabled={isEmptyTable}
          animated={true}
          cardView={true}
          style={[styles.ItemContentContainer, { opacity }]}
          onPress={() => onTablePress(item)}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection='right'/>}
          <View style={styles.FirstItemOfRow}>
            <CustomImageBackground source={images['image_table_link']} style={styles.TableImageStyle} >
              <CustomText style={styles.FirstItemOfRowText}># {tableNumber}</CustomText>
            </CustomImageBackground>
          </View>
          <View style={styles.SecondItemOfRow}>
            <PlayersIcon width={14} height={14} style={styles.SecondItemOfRowIcon}/>
            <CustomText style={styles.TextPrimary}>{item.playerCount}</CustomText>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <CustomImage source={images['image_games_chip']} style={styles.ThirdItemOfRowIcon} />
            <CustomText style={styles.ThirdItemOfRowText}>
              {minStake}/{maxStake}
            </CustomText>
          </View>
        </CustomPressable>
      </View>
    )
  }, [])

  const renderHeader = () => {
    return (
      <View>
        <View style={styles.HeaderContainer}>
          <View style={styles.HeaderRowContainer}>
            <View style={styles.HeaderFirstItemOfRow}>
              <CustomText style={styles.TextCaption}>Table No.</CustomText>
            </View>

            <View style={styles.HeaderSecondItemOfRow}>
              <CustomText style={styles.TextCaption}>Players</CustomText>
            </View>

            <View style={styles.HeaderThirdItemOfRow}>
              <CustomText style={styles.TextCaption}>Min/Max</CustomText>
            </View>
          </View>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.Container}>
      {
        isLoading
          ? <ListLoader />
          : <CustomFlashList
              data={tableList?.slice() || []}
              ListHeaderComponent={renderHeader}
              renderItem={renderItem}
              estimatedItemSize={ITEM_HEIGHT}
              contentContainerStyle={styles.FlatListContentContainer}
              ListEmptyComponent={() => (
                <GenericErrorLottie
                  detail={'There are no tables available yet'}
                  lottieSource={images['image_no_results']}
                  actionText={''}
                  onPress={null}
                  isLottie={false}
                  isImage={true}
                />
              )}
            />
      }
    </View>
  )
})
