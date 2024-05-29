import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, FlatList, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomFastText, CustomImage, CustomText, FilterButton, OpenFaceTableListItem, ScreenHeader } from '@components'
import { AppHaptics, convertNumberToCommasKLC, GameLobbyUtils, images } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { getPointsText, OFPGameVariants, OPEN_FACE_TABLES_FILTERS } from '@constants'

import { makeStyles } from './home-open-face-item-modal.styles'
import { OpenFaceGameTypeImage } from '../../components/open-face-list/open-face-game-type-image/open-face-game-type-image'

interface IHomeOpenFaceItemModalProps {
  route: {
    params: {
      ofcGameGroupItem?: OFCGameGroupType
    }
  }
}

const ITEM_HEIGHT = 65

const getItemLayout = (_data: OpenFaceItemType[], index: number) => ({ length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index })

export const HomeOpenFaceItemModal: React.FunctionComponent<IHomeOpenFaceItemModalProps> = observer(props => {
  const { ofcGameGroupItem } = props.route.params

  const store = useStores()
  const { ofcTableList, filterDetails, isLoading } = store.HomeOpenFaceTables

  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const [isFetchingData, setFetchingData] = useState(true)

  const buttonsRef = useRef(OPEN_FACE_TABLES_FILTERS.map(() => null)).current

  const gameTitle = `₹${ofcGameGroupItem.pointValue} ${OFPGameVariants[ofcGameGroupItem.fantasyGroupId || 1] || OFPGameVariants[1]}`

  useEffect(() => {
    (async () => {
      if (store.HomeOpenFaceGroupsStore.isOFCOGEEnabled) {
        await GameLobbyUtils.fetchOFCTableListing(ofcGameGroupItem.pointValue, ofcGameGroupItem.fantasyGroupId, ofcGameGroupItem.coinType)
        setFetchingData(false)
      }
    })()
  }, [store.HomeOpenFaceGroupsStore.isOFCOGEEnabled])

  useEffect(() => {
    return () => {
      store.HomeOpenFaceTables.clearList()
    }
  }, [])

  const onItemPress = useRef((item: OpenFaceItemType) => {
    GameLobbyUtils.onOFCItemPress(item, navigation)
  }).current

  const onFilterButtonPress = useRef(async (key: string, index: number) => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const currentValue = filterDetails[key]
    await buttonsRef[index]?.toggleFilter(currentValue ? 0 : 1)
    filterDetails.set(key, !currentValue)
  }).current

  const renderItem = useCallback(({ item }) => {
    const isOpenTable = store.PokerTables?.openTablesRoomIds?.includes(item.ofcId)
    const onPress = () => onItemPress(item)
    return (
      <OpenFaceTableListItem
        onPress={onPress}
        isOpenTable={isOpenTable}
        tableItem={item}
      />
    )
  }, [])

  const RightComponent = useMemo(() => (
    <CustomText style={styles.RightComponent}>
      {ofcTableList?.length ? `${ofcTableList.length} table${ofcTableList.length > 1 ? 's' : ''}` : ``}
    </CustomText>
  ), [ofcTableList])

  const TitleComponent = useMemo(() => (
    <View style={styles.CenterComponent}>
      <CustomText style={styles.CenterComponentText}>{gameTitle}</CustomText>
    </View>
  ), [gameTitle])

  const ListEmptyComponent = useMemo(() => (
    <View style={styles.EmptyList}>
      <CustomText style={styles.TextCaption}>
        All tables for your selected stakes are occupied, but should be available soon. How about a few hands at other stakes?
      </CustomText>
    </View>
  ), [])

  const ListFooterComponent = useMemo(() => (
    <View style={styles.FooterContainer} />
  ), [])

  const TableListing = useMemo(() => {
    if (!isLoading && !isFetchingData) {
      return (
        <FlatList
          contentContainerStyle={[styles.FlatListContainer, !ofcTableList?.length && styles.FlatListContainerHeight]}
          data={ofcTableList}
          bounces={true}
          scrollEnabled={!isLoading}
          showsVerticalScrollIndicator={false}
          overScrollMode={'always'}
          renderItem={renderItem}
          ListFooterComponent={ListFooterComponent}
          keyExtractor={item => String(item.ofcId)}
          getItemLayout={getItemLayout}
          ListEmptyComponent={ListEmptyComponent}
          initialNumToRender={10}
        />
      )
    }
    return <ActivityIndicator size="large" animating={true} color={colors.inverseLoaderColor} />
  }, [ofcTableList, isLoading, isFetchingData])

  const FiltersContainer = useMemo(() => {
    return OPEN_FACE_TABLES_FILTERS.length ? (
      <View style={styles.FilterButtonContainer}>
        {OPEN_FACE_TABLES_FILTERS.map(({ title, key }, index) => {
          return (
            <FilterButton
              ref={(ref) => (buttonsRef[index] = ref)}
              key={'button-' + index}
              title={title}
              filterKey={key}
              onPress={() => onFilterButtonPress(key, index) }
              totalFilterCount={0}
              iconPosition={'right'}
              isInitialSelected={store.HomeOpenFaceTables.filterDetails[key]}
            />
          )
        })}
      </View>
    ) : null
  }, [])

  const ModalHeader = useMemo(() => {
    return (
      <View style={styles.ModalHeader}>
        <View style={styles.ModalHeaderContainer}>
          <OpenFaceGameTypeImage points={getPointsText(ofcGameGroupItem.pointValue)} fantasyGroupId={ofcGameGroupItem.fantasyGroupId} />
          <View style={styles.ContentItemContainer}>
            <View style={styles.ContentValueContainer}>
              <CustomImage style={styles.ContentIcon} source={images.image_games_tournament_players} />
              <CustomFastText style={styles.ContentValue}>{ofcGameGroupItem.playersCount}</CustomFastText>
            </View>
            <CustomFastText style={styles.ContentLabel}>{'Playing'}</CustomFastText>
          </View>
          <View style={styles.ContentItemContainer}>
            <View style={styles.ContentValueContainer}>
              <CustomImage style={styles.ContentIcon} source={images.image_games_tournament_entry} />
              <CustomFastText style={styles.ContentValue}>
                {convertNumberToCommasKLC(ofcGameGroupItem.minBuyIn, true, false, false)}
              </CustomFastText>
            </View>
            <CustomFastText style={styles.ContentLabel}>{'Buy-in'}</CustomFastText>
          </View>
        </View>
        {FiltersContainer}
      </View>
    )
  }, [isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader rightComponent={RightComponent} centerComponent={TitleComponent} containerStyle={styles.HeaderContainer} />
      {ModalHeader}
      {TableListing}
    </View>
  )
})
