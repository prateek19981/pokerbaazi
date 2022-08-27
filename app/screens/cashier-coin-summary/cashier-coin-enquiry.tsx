import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomSafeAreaView,
  CustomTouchableOpacity,
  GenericErrorLottie,
  LoadProgress,
  RNDateTimePickerModal,
  ScreenHeader,
} from '@components'
import { DATE_FORMAT, Device, formatDate, images, subtractFromDate, TIME_HANDS } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'

import DateRangeIcon from './assets/date-range-icon.svg'
import CoinsAccumulated from './assets/coins-accumulated.svg'

import { makeStyles } from './cashier-coin-enquiry.styles'
import { useTheme } from '@theme'
import { CoinFilterModal } from './components/coin-filter-modal/coin-filter-modal'

export interface CashierCoinEnquiryProps {}

export type CoinSummaryFilterType = {
  startDate: string
  endDate: string
  gameTypes?: Array<number>
  tournamentTypes?: Array<number>,
  stakeFrom?: number,
  stakeTo?: number
}

const screenId = 'Cashier.CoinEnquiry'

export const CashierCoinEnquiry: React.FunctionComponent<CashierCoinEnquiryProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const [startDate, setStartDate] = useState(subtractFromDate(null, 30, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD))
  const [endDate, setEndDate] = useState(formatDate(null, DATE_FORMAT.YYYY_MM_DD))
  const [isStartDatePickerVisible, setStartDatePickerVisibility] = useState(false)
  const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false)
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false)

  const { postUserCoinSummary, totalCoins, isLoadingCoinsEnquiry } = rootStore.UserStore
  

  useEffect(() => {
    const filterParams: CoinSummaryFilterType = {
      startDate,
      endDate
    }
    postUserCoinSummary(screenId, filterParams)
  }, [])

  const hideStartDatePicker = () => {
    setStartDatePickerVisibility(false)
  }

  const hideEndDatePicker = () => {
    setEndDatePickerVisibility(false)
  }

  const handleStartDateConfirm = (date) => {
    const selectedStartDate = formatDate(date, DATE_FORMAT.YYYY_MM_DD)
    hideStartDatePicker()
    const selectedEndDate = selectedStartDate > endDate ? selectedStartDate : endDate
    setEndDate(selectedEndDate)
    setStartDate(selectedStartDate)
    const filterParams: CoinSummaryFilterType = {
      startDate: selectedStartDate,
      endDate: selectedEndDate
    }
    postUserCoinSummary(screenId, filterParams)
  }


  const handleEndDateConfirm = (date) => {
    const selectedEndDate = formatDate(date, DATE_FORMAT.YYYY_MM_DD)
    hideEndDatePicker()
    const selectedStartDate = selectedEndDate < startDate ? selectedEndDate : startDate
    setEndDate(selectedEndDate)
    setStartDate(selectedStartDate)
    const filterParams: CoinSummaryFilterType = {
      startDate: selectedStartDate,
      endDate: selectedEndDate
    }
    postUserCoinSummary(screenId, filterParams)
  }

  const handleShowFilterModal = useRef(() => setIsFilterModalVisible(true)).current

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Coin Enquiry'} />
      <View style={styles.InnerContainer}>
        <View>
          <View style={styles.DateSectionContainer}>
            <View style={styles.DateContainer}>
              <Text style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
              <CustomTouchableOpacity style={styles.IconContainer} onPress={() => setStartDatePickerVisibility(true)}>
                <DateRangeIcon fill={isDark ? colors.palette.whiteEA : colors.palette.blue04} height={24} width={24} />
              </CustomTouchableOpacity>
            </View>
            <Text style={styles.DateSeparator}> - </Text>
            <View style={styles.DateContainer}>
              <Text style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
              <CustomTouchableOpacity style={styles.IconContainer} onPress={() => setEndDatePickerVisibility(true)}>
                <DateRangeIcon fill={isDark ? colors.palette.whiteEA : colors.palette.blue04} height={24} width={24} />
              </CustomTouchableOpacity>
            </View>
          </View>

          <Text style={totalCoins? styles.DescriptionText : styles.ErrorDescriptionText}>
            Select start and end date to view your accumulated coins
          </Text>
          <CustomTouchableOpacity onPress={handleShowFilterModal} style={styles.FilterIconContainer}>
            <CustomImage source={images['filter_icon']} tintColor={ isDark ? colors.palette.grey9E : colors.palette.blue04} style={styles.FilterIcon} resizeMode={'contain'} />
            <Text style={styles.FilterText}>
              Filter
            </Text>
          </CustomTouchableOpacity>
        </View>

        <ScrollView style={styles.DetailsContainer} scrollEnabled={(Device.windowHeight <= 740)} showsVerticalScrollIndicator={false}>
          {isLoadingCoinsEnquiry ? (<LoadProgress visible={true} />) : (<>
            {totalCoins
              ? <>
                <CoinsAccumulated style={styles.CoinsIcon} />
                <Text style={styles.CoinAccumulatedText}>
                  TOTAL COINS ACCUMULATED
                </Text>
                <Text style={styles.SubText}>Used to calculate leaderboard points and deposit code criteria</Text>
                <Text style={styles.CoinAccumulatedValueText}>
                  {totalCoins}
                </Text></>
              : <GenericErrorLottie
                detail={translate(`emptyStateMessages.noCoinsEarned`)}
                lottieSource={images['image_no_results']}
                isLottie={false}
                isImage={true}
              />
            }
          </>)
          }
        </ScrollView>

      </View>

      <RNDateTimePickerModal
        date={new Date(startDate)}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={isStartDatePickerVisible}
        mode='date'
        headerTextIOS={'Select Start Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        maximumDate={new Date()}
        onConfirm={handleStartDateConfirm}
        onCancel={hideStartDatePicker}
      />

      <RNDateTimePickerModal
        date={new Date(endDate)}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={isEndDatePickerVisible}
        mode='date'
        headerTextIOS={'Select End Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        maximumDate={new Date()}
        onConfirm={handleEndDateConfirm}
        onCancel={hideEndDatePicker}
      />
      <CoinFilterModal
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        setFilterModalVisible={setIsFilterModalVisible}
        isFilterModalVisible={isFilterModalVisible}
      />
    </CustomSafeAreaView>

  )
})
