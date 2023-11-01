import React, { useRef } from 'react'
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
import { TourneyType } from '@constants'
import { useTheme } from '@theme'

import PlayersIcon from '../../../../components/common-assets/tournament-players-icon.svg'
import { ITEM_HEIGHT, makeStyles } from './tables.styles'
import { ListLoader } from '../loader/loader'

export interface TablesScreenProps {
  tourney: TourneyType,
  navigation: any
  openTable: FunctionType
}

export const Tables: React.FunctionComponent<TablesScreenProps> = observer((props: TablesScreenProps) => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { openTable } = props
  const HomeTourneysDetails = store.HomeTourneysDetails
  const tableList = HomeTourneysDetails.tableList
  const isLoading = HomeTourneysDetails.isLoading

  const renderItem = useRef(({ item }) => {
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
            <PlayersIcon width={14} height={14} style={styles.SecondItemOfRowIcon}/>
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
  }).current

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
