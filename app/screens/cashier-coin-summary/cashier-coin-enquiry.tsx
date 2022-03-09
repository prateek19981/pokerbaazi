import React, { useEffect, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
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

export interface CashierCoinEnquiryProps {}

const screenId = 'Cashier.CoinEnquiry'

export const CashierCoinEnquiry: React.FunctionComponent<CashierCoinEnquiryProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const rootStore = useStores()
  const [startDate, setStartDate] = useState( subtractFromDate( null, 30, TIME_HANDS.DAYS, DATE_FORMAT.YYYY_MM_DD ) )
  const [endDate, setEndDate] = useState(formatDate(null , DATE_FORMAT.YYYY_MM_DD))
  const [isStartDatePickerVisible, setStartDatePickerVisibility] = useState(false)
  const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false)
  const { postUserCoinSummary, totalCoins, isLoadingCoinsEnquiry } = rootStore.UserStore

  useEffect(() => {
    postUserCoinSummary(screenId, startDate, endDate)
  }, [])

  const hideStartDatePicker = () => {
    setStartDatePickerVisibility(false)
  }

  const hideEndDatePicker = () => {
    setEndDatePickerVisibility(false)
  }

  const handleStartDateConfirm = (date) => {

    const selectedStartDate = formatDate(null , DATE_FORMAT.YYYY_MM_DD)
    hideStartDatePicker()
    const selectedEndDate = selectedStartDate > endDate ? selectedStartDate : endDate
    setEndDate(selectedEndDate)
    setStartDate(selectedStartDate)
    postUserCoinSummary(screenId, selectedStartDate, selectedEndDate)
  }

  const handleEndDateConfirm = (date) => {

    const selectedEndDate = formatDate(date , DATE_FORMAT.YYYY_MM_DD)
    hideEndDatePicker()
    const selectedStartDate = selectedEndDate < startDate ? selectedEndDate : startDate
    setEndDate(selectedEndDate)
    setStartDate(selectedStartDate)
    postUserCoinSummary(screenId, selectedStartDate, selectedEndDate)
  }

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

          <Text style={totalCoins.length > 0 ? styles.DescriptionText : styles.ErrorDescriptionText}>
            Select start and end date to view your accumulated coins
          </Text>
        </View>

        <ScrollView style={styles.DetailsContainer} scrollEnabled={(Device.windowHeight <= 740)} showsVerticalScrollIndicator={false}>
          {isLoadingCoinsEnquiry ? (<LoadProgress visible={true} />) : (<>
            {totalCoins.length > 0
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
    </CustomSafeAreaView>

  )
})
