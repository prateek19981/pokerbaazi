import React, { useCallback } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomFlashList,
  CustomImage,
  CustomImageBackground,
  CustomShadowedView,
  CustomText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  IconHighlightActiveTable,
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useStores } from '@models'
import { TOURNEY_LIST_STATUS, TourneyType } from '@constants'
import { useTheme } from '@theme'

import { ITEM_HEIGHT, makeStyles } from './tables.styles'
import { ListLoader } from '../loader/loader'
import { ContentObject, ListHeader } from '../list-header/list-header'

export interface TablesScreenProps {
  tourney: TourneyType,
  navigation: any
  openTable: FunctionType
  tourneyDetails: any
  showMainSatelliteNudge?: boolean
}

export const Tables: React.FunctionComponent<TablesScreenProps> = observer((props) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { openTable, tourneyDetails } = props
  const { tableList, isLoading, status, remainingPlayers } = tourneyDetails || {}

  const activeTableListLength = tableList?.filter((table) => table.status !== 0)?.length || 0
  const tableListCount = convertNumberToCommasKLC(activeTableListLength, false, true, true, false)
  const contents: ContentObject[] = [
    { value: tableListCount, label: 'Total Tables', image: images.image_table_link, imageStyle: styles.TableImageIconStyle }
  ]

  if ([TOURNEY_LIST_STATUS.STARTED, TOURNEY_LIST_STATUS.LATE_REG].includes(status)) {
    const remainingPlayersCount = convertNumberToCommasKLC(remainingPlayers, false, true, true, false)
    contents.push({ value: remainingPlayersCount, label: 'Remaining Players', image: images.image_games_tournament_players })
  }

  const renderItem = useCallback(({ item }) => {
    const tableNumber = item.tableName?.split('#')[1] || 0
    const minStake = convertNumberToCommasKLC(item.minStake, true, false, true)
    const maxStake = convertNumberToCommasKLC(item.maxStake, true, false, true)
    const isEmptyTable = item.status === 0

    const openTablesRoomIds = store.PokerTables.openTablesRoomIds
    const isOpenTable = openTablesRoomIds.includes(item.tableId)
    const opacity = isEmptyTable ? 0.5 : 1

    return (
      <CustomShadowedView style={styles.ItemContainer}>
        <CustomTouchableOpacity
          disabled={isEmptyTable}
          style={[styles.ItemContentContainer, { opacity }]}
          onPress={() => openTable(item.tableId)}>
          {isOpenTable && <IconHighlightActiveTable icon={'white'} iconDirection='right'/>}
          <View style={styles.FirstItemOfRow}>
            <CustomImageBackground source={images['image_table_link']} style={styles.TableImageStyle} >
              <CustomText style={styles.FirstItemOfRowText}># {tableNumber}</CustomText>
            </CustomImageBackground>
          </View>
          <View style={styles.SecondItemOfRow}>
            <CustomImage width={14} height={14} style={styles.SecondItemOfRowIcon} source={images.image_games_tournament_players}/>
            <CustomText style={styles.TextPrimary}>{item.playerCount}</CustomText>
          </View>
          <View style={styles.ThirdItemOfRow}>
            <CustomImage source={images['image_games_chip']} style={styles.ThirdItemOfRowIcon} />
            <CustomText style={styles.ThirdItemOfRowText}>
              {minStake}/{maxStake}
            </CustomText>
          </View>
        </CustomTouchableOpacity>
      </CustomShadowedView>
    )
  }, [isDark])

  const HeaderComponent = () => {
    return (
      <View>
        <ListHeader contents={contents} containerStyle={styles.ListHeaderContainerStyle}/>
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
              ListHeaderComponent={() => <HeaderComponent />}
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
