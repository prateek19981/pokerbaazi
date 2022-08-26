import React, { useEffect, useRef, useState } from 'react'
import {View, Text} from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomButton, CustomImage, CustomTouchableOpacity, SwipeModal } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { FilterList } from './filter-list'
import { BlindsFilter } from '../filters/blinds'
import { GameTypeFilter } from '../filters/gameType'
import { GameFormatFilter } from '../filters/gameFormat'
import { DateFilter } from '../filters/date'
import { useStores } from '@models'
import { CoinSummaryFilterType } from '../../cashier-coin-enquiry'
import {styles} from './coin-filter-modal.styles'

type CoinFilterModal = {
    isFilterModalVisible: boolean
    setFilterModalVisible: (status: boolean) => void
    startDate: string
    setStartDate: (date: string) => void
    endDate: string
    setEndDate: (date: string) => void
}

export enum FILTERS {
    BLINDS = 'blinds',
    GAME_TYPE = 'gameType',
    GAME_FORMAT = 'gameFormat',
    DATE = 'date'
}

const screenId = 'Cashier.CoinEnquiry'

export const CoinFilterModal = observer((props: CoinFilterModal) => {
    const store = useStores()

    const {isFilterModalVisible, setFilterModalVisible, startDate, setStartDate, endDate, setEndDate}  = props
    const [selectedFilter, setSelectedFilter] = useState<FILTERS | string>(FILTERS.GAME_TYPE)
    const [blindFromValue, setBlindFromValue] = useState('')
    const [blindToValue, setBlindToValue] = useState('')
    const [selectedGameType, setSelectedGameType] = useState<{[key: string]: boolean}>({})
    const [selectedGameFormat, setSelectedGameFormat] = useState<{[key: string]: boolean}>({})
    const [blindsList, setBlindsList] = useState([])

    const { postUserCoinSummary, isLoadingCoinsEnquiry, getCoinSummaryBBList, coinSummaryBBList } = store.UserStore

    useEffect(() => {
        getCoinSummaryBBList()
    } ,[])

    const filterBlindList = () => {
        const tempPickerItems = coinSummaryBBList.length ? coinSummaryBBList.map(item => convertNumberToCommasKLC(item.bigBlind)) : []
        const sortedPickerItems = tempPickerItems.sort()
        const uniqueFilterItem = {}
        if(tempPickerItems?.length){
            for(let i = 0; i< sortedPickerItems?.length; i++) {
                uniqueFilterItem[sortedPickerItems[i]] = true
            }
        }
        const filteredItemList = Object.keys(uniqueFilterItem)?.length ? Object.keys(uniqueFilterItem) : []
        setBlindsList(filteredItemList)
    }

    useEffect(() => {
        if(coinSummaryBBList) {
            filterBlindList()
        }
    }, [coinSummaryBBList])

    const filterMapping = {
        [FILTERS.GAME_TYPE]: {
            title: 'Game Type',
            component: <GameTypeFilter
                        selectedFormat={selectedGameType}
                        setSelectedFormat={setSelectedGameType}
                        />,
            selected: Object.keys(selectedGameType).length
        },
        [FILTERS.BLINDS]: {
            title: 'Blinds',
            component: <BlindsFilter
                        blinds={blindsList}
                        setFromValue={setBlindFromValue}
                        fromValue={blindFromValue}
                        setToValue={setBlindToValue}
                        toValue={blindToValue}
                        />,
            selected: blindFromValue && blindToValue ? 1 : 0
        },
        [FILTERS.GAME_FORMAT]: {
            title: 'Game Format',
            component: <GameFormatFilter
                        selectedFormat={selectedGameFormat}
                        setSelectedFormat={setSelectedGameFormat}
                        />,
            selected: Object.keys(selectedGameFormat).length
        },
        [FILTERS.DATE]: {
            title: 'Date',
            component: <DateFilter
                        startDate={startDate}
                        setStartDate={setStartDate}
                        endDate={endDate}
                        setEndDate={setEndDate}
                        />,
            selected: 1
        }
    }


    const closeModal = useRef(() => {
        setFilterModalVisible(false)
    }).current

    const showModal = useRef(() => {
        setFilterModalVisible(true)
    }).current

    const clearAllFilters = useRef(() => {
        setBlindFromValue('')
        setBlindToValue('')
        setSelectedGameType({})
        setSelectedGameFormat({})
    }).current

    const getFilteredCoinSummary = () => {
        const filterParams: CoinSummaryFilterType = {
            startDate,
            endDate
        }
        if(blindFromValue && blindToValue) {
            filterParams.stakeFrom = Number(blindFromValue);
            filterParams.stakeTo = Number(blindToValue);
        }
        if(Object.keys(selectedGameType).length){
            filterParams.gameTypes = Object.keys(selectedGameType).map(item => Number(item))
        }
        if(Object.keys(selectedGameFormat).length){
            filterParams.tournamentTypes = Object.keys(selectedGameFormat).map(item => Number(item))
        }
        postUserCoinSummary(screenId, filterParams)
        closeModal()
    }

    const FilterHeader = () => (
        <View style={styles.FilterHeaderContainer}>
            <View style={styles.HeaderContentContainer}>
                <CustomTouchableOpacity onPress={closeModal}>
                    <CustomImage source={images['close_icon']} style={styles.CloseIcon} resizeMode={'contain'} />
                </CustomTouchableOpacity>
                <Text style={styles.FilterTitleText}>
                    Filters
                </Text>
                <CustomTouchableOpacity onPress={clearAllFilters}>
                    <Text style={styles.ClearFilterText}>
                        Clear All
                    </Text>
                </CustomTouchableOpacity>
            </View>
        </View>
    )

    return(
        <SwipeModal
            onBackdropPress={closeModal}
            onModalHide={closeModal}
            showHeader={false}
            isVisible={isFilterModalVisible}
            onModalShow={showModal}
            inOutAnimation={'fade'}
            slideDirection={'top'}
        >
            <View style={styles.Container} >
                <FilterHeader />
                <View style={styles.ContentContainer}>
                    <View  style={styles.FilterListContainer}>
                        <FilterList
                        filterList={filterMapping}
                        selectedFilter={selectedFilter}
                        setSelectedFilter={setSelectedFilter}
                        />
                    </View>
                    <View style={styles.FilterContainer}>
                        {filterMapping[selectedFilter].component}
                    </View>
                </View>
                <View style={styles.FooterContainer}>
                    <CustomButton
                        title={'APPLY'}
                        type={'solid'}
                        isLoading={isLoadingCoinsEnquiry}
                        onPress={getFilteredCoinSummary}
                        style={styles.ApplyButtonContainer}
                        titleStyle = {styles.ApplyButtonText}
                    />
                </View>
            </View>
        </SwipeModal>
    )
})
