import {
  CustomFastText,
  CustomFlashList,
  CustomImage,
  CustomImageBackground,
  CustomTouchableOpacity,
  CustomView,
  FilterComponent,
  FilterItem,
  GenericErrorLottie,
  Icon
} from '@components'
import {
  DAYS_FILTER,
  HAND_HISTORY_CASH_GAMES_FILTERS,
  HAND_HISTORY_FILTER_MINI_GAME_TYPES,
  HAND_SESSION_ITEM_HEIGHT,
  SortingFilterDays
} from '@constants'
import { Portal } from '@gorhom/portal'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { HandItemInterface } from '@screens'
import { colors } from '@theme'
import { translate } from '@translate'
import { images } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { JSX, useCallback, useEffect, useRef, useState } from 'react'
import { EV_SAVINGS_TYPE } from '../../models/ev-savings/ev-savings-store.ts'
import { HandItemCard } from '../../screens/drawer-hand-history-session/components'
import { GAME_HISTORY_LOADER_VARIANT, GameHistoryLoader, WinningsFilter } from '../../screens/drawer-hand-history/components'
import { SortingModal } from '../../screens/drawer-hand-history/components/sorting-modal'
import HorizontalPagination from '../horizontal-pagination/horizontal-pagination.tsx'
import { styles } from './ev-dynamic-listing.styles.ts'
import { getImage } from '@assets'

const EVDynamicListing = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const [listLoading, setListLoading] = useState<boolean>(false)
  const [viewMore, setViewMore] = useState<boolean>(false)
  const [currentIndex, setCurrentIndex] = useState<number>(1)
  const [sortingFilter, setSortingFilter] = useState('lastSevenDays')
  const [isSortingModalVisible, setIsSortingModalVisible] = useState<boolean>(false)
  const showExtendedListing = (): void => {
    store.EVSavingsStore?.setFilter(EV_SAVINGS_TYPE.EXTENDED_LIST, true)
    setViewMore(true)
  }

  const handleFilterPress = (): void => {
    setIsSortingModalVisible(true)
  }

  const handleFilterPopUpModal = (): void => {
    setIsSortingModalVisible(false)
  }

  const handleSortingSelect = (selectedOption: SortingFilterDays) => {
    setSortingFilter(selectedOption)
    store.EVSavingsStore?.setFilter(EV_SAVINGS_TYPE.DATE, selectedOption)
    setIsSortingModalVisible(false)
  }

  const handleSelectedFilter = (filter: Array<string>): void => {
    const filterValue: string[] | undefined = filter?.map((item) => HAND_HISTORY_FILTER_MINI_GAME_TYPES[item])
    store.EVSavingsStore?.setFilter(EV_SAVINGS_TYPE.GAME_TYPE, filterValue)
  }

  const onWinningsFilterChange = (filterValue: boolean): void => {
    store.EVSavingsStore?.setFilter(EV_SAVINGS_TYPE.SORT_BY, filterValue)
  }

  const selectedFilter = store.EVSavingsStore?.selectedFilters
  const tableHistory = store.EVSavingsStore?.tableHistory
  const evSavings  = store.EVSavingsStore?.evSavings || 0
  const isEvUser = store.EVSavingsStore?.isEvUser
  const totalRecords = store.EVSavingsStore?.totalRecords

  useEffect(() => {(async (): Promise<void> => {
    if (!viewMore) {
      setListLoading(true)
    }
    await store.EVSavingsStore.getTableHistory()
    setListLoading(false)
  })()
  }, [selectedFilter])

  const showHandPlayIcon: boolean = store.AppStaticConfigStore?.handReplayerConfig?.enabledForAPI

  const onEmptyListActionPress = useRef(() => {
    navigation.navigate('HomeCashGames')
  }).current

  const getPaginatedData = (offset: number): void => {
    store.EVSavingsStore.setFilter(EV_SAVINGS_TYPE.OFFSET, offset)
  }

  const DaysFilter = useCallback(
    () => (
      <FilterItem
        name={sortingFilter}
        label={SortingFilterDays[sortingFilter]}
        isSelected={true}
        onPress={handleFilterPress}
        rightComponent={<Icon name={'table-arrow-down'} size={12} color={colors.palette.gre7A7} style={styles.RightIcon} />}
        filterItemStyle={styles.DaysFilterMargin}
      />
    ),
    [sortingFilter]
  )

  const ListEmptyComponent = (): JSX.Element => (
    <CustomView style={styles.EmptyListStyle}>
      <GenericErrorLottie
        detail={'No Savings Data Available'}
        errorDetailStyle={styles.EmptyListMessage}
        info={translate('emptyStateMessages.noHandHistoryDrawerAvailableErrorHint')}
        errorInfoStyle={styles.EmptyListInfo}
        actionText={translate('missions.playNow')}
        actionTextStyle={styles.ActionText}
        buttonStyle={styles.ActionButton}
        lottieSource={images.image_no_results}
        isLottie={false}
        isImage
        onPress={onEmptyListActionPress}
      />
    </CustomView>
  )

  const onHandPlayPress = (item, index): void => {
    navigation.navigate('PokerTableReplayer', { index, handHistoryList: tableHistory, isAPIHandHistory: true, tableId: item?.tableId, gameName: item?.gameName, miniGameTypesId: item?.miniGameType })
  }

  const renderItem = useCallback(
    ({ item, index }: { item: HandItemInterface; index: number }): JSX.Element => (
      <HandItemCard data={item} fromMSite={true} showHandPlayIcon={showHandPlayIcon} onHandPlayPress={() => onHandPlayPress(item, index)} />
    ),
    [showHandPlayIcon]
  )

  if (!isEvUser) return null

  return (
    <CustomView style={styles.Container}>
      {
        evSavings > 0
          ? (
            <CustomImageBackground source={getImage('ev_savings_background')} resizeMode='contain' style={styles.ImageBackground}>
              <CustomView style = {styles.SavingsContainer}>
                <CustomView style={styles.SavingsTopSection}>
                  <CustomImage source={getImage('ev_savings_star')} resizeMode='contain' style={styles.SavingsStar}/>
                  <CustomFastText style = {styles.SavingsMainText}>YOUR SAVINGS</CustomFastText>
                  <CustomImage source={getImage('ev_savings_star')} resizeMode='contain' style={styles.SavingsStar}/>
                </CustomView>
                <CustomFastText style={styles.SavingsValue}>{`₹${Math.round(evSavings)}`}</CustomFastText>
              </CustomView>
            </CustomImageBackground>
          )
          : null
      }

      <CustomFastText style={styles.ContainerTitle}>See Hands with Most savings</CustomFastText>
      {listLoading
        ? (
          <GameHistoryLoader variant={GAME_HISTORY_LOADER_VARIANT.SAVINGS_INFO} />
        )
        : (
          <>
            {viewMore
              ? (
                <CustomView style={styles.HandsContainer}>
                  <FilterComponent
                    isMultipleSelect={true}
                    filterItems={HAND_HISTORY_CASH_GAMES_FILTERS}
                    fixedComponent={<DaysFilter />}
                    onSelect={handleSelectedFilter}
                    style={styles.Filters}
                  />
                  <WinningsFilter
                    value={store.EVSavingsStore?.selectedFilters?.sortByWinningsHighToLow}
                    onValueChange={onWinningsFilterChange}
                    style={styles.WinningsFilter}
                  />
                  <CustomView style={styles.FlashListStyle}>
                    {listLoading
                      ? (
                        <GameHistoryLoader variant={GAME_HISTORY_LOADER_VARIANT.SAVINGS_INFO} />
                      )
                      : (
                        <CustomFlashList
                          estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
                          renderItem={renderItem}
                          contentContainerStyle={styles.FlatListContainer}
                          data={tableHistory}
                          ListEmptyComponent={ListEmptyComponent}
                        />
                      )}
                  </CustomView>
                  <HorizontalPagination
                    totalItems={totalRecords}
                    currentIndex={currentIndex}
                    setCurrentIndex={setCurrentIndex}
                    currentBatch={5}
                    onSendOffset={(offset: number) => getPaginatedData(offset)}
                  />
                </CustomView>
              )
              : (
                <CustomView style={styles.ListContainer}>
                  {tableHistory
                    .map((item, id) => (
                      <HandItemCard data={item} fromMSite={true} key={id} onHandPlayPress={() => onHandPlayPress(item, id)} showHandPlayIcon={showHandPlayIcon} />
                    ))}
                  {
                    !tableHistory?.length
                      ? (
                        <ListEmptyComponent />
                      )
                      : null
                  }
                  {(!viewMore && tableHistory?.length)
                    ? (
                      <CustomTouchableOpacity onPress={showExtendedListing} style={styles.ViewMoreBtn}>
                        <CustomFastText>View More</CustomFastText>
                      </CustomTouchableOpacity>
                    )
                    : null}
                </CustomView>
              )}
          </>
        )}

      <Portal hostName={'EVSavings'}>
        <SortingModal
          isVisible={isSortingModalVisible}
          title={translate('handHistory.selectInterval')}
          options={DAYS_FILTER}
          handleModalClose={handleFilterPopUpModal}
          handleSelect={handleSortingSelect}
          selectedOption={sortingFilter}
        />
      </Portal>
    </CustomView>
  )
})

export default EVDynamicListing
