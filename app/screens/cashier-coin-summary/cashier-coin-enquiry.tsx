import React, { useEffect, useState } from 'react'
import { Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { GenericErrorLottie, LoadProgress, ScreenHeader, useToaster } from '@components'
import { Device, images } from '@utils'
import { observer } from 'mobx-react-lite'
import { styles } from './cashier-coin-enquiry.styles'
import DateRangeIcon from './assets/date-range-icon.svg'
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import moment from 'moment'
import { useStores } from '@models'
import CoinsAccumulated from './assets/coins-accumulated.svg'
import { translate } from '@translate'

export interface CashierCoinEnquiryProps {}

const ScreenID = 'Cashier.CoinEnquiry'

export const CashierCoinEnquiry: React.FunctionComponent<CashierCoinEnquiryProps> = observer((props) => {
  const rootStore = useStores()
  const [startDate, setStartDate] = useState(moment().subtract(30, 'day').format('YYYY-MM-DD'))
  const [endDate, setEndDate] = useState(moment().format('YYYY-MM-DD'))
  const [isStartDatePickerVisible, setStartDatePickerVisibility] = useState(false)
  const [isEndDatePickerVisible, setEndDatePickerVisibility] = useState(false)
  const { postUserCoinSummary, totalCoins, isLoadingCoinsEnquiry } = rootStore.UserStore

  useToaster(ScreenID, rootStore.UserStore)

  useEffect(() => {
    postUserCoinSummary(ScreenID, startDate, endDate)
  }, [])

  const hideStartDatePicker = () => {
    setStartDatePickerVisibility(false)
  }

  const hideEndDatePicker = () => {
    setEndDatePickerVisibility(false)
  }

  const handleEndConfirm = () => {
    hideEndDatePicker()
  }

  const handleStartDateConfirm = (date) => {

    const selectedStartDate = moment(date).format('YYYY-MM-DD')
    hideStartDatePicker()
    const selectedEndDate = selectedStartDate > endDate ? selectedStartDate : endDate
    setEndDate(selectedEndDate)
    setStartDate(selectedStartDate)
    postUserCoinSummary(ScreenID, selectedStartDate, selectedEndDate)
  }

  const handleEndDateConfirm = (date) => {

    const selectedEndDate = moment(date).format('YYYY-MM-DD')
    hideEndDatePicker()
    const selectedStartDate = selectedEndDate < startDate ? selectedEndDate : startDate
    setEndDate(selectedEndDate)
    setStartDate(selectedStartDate)
    postUserCoinSummary(ScreenID, selectedStartDate, selectedEndDate)
  }

  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Coin Enquiry'} />
      <View style={styles.InnerContainer}>
        <View>
          <View style={styles.DateSectionContainer}>
            <View style={styles.DateContainer}>
              <Text style={styles.DateText}>{moment(startDate).format('MMM DD YYYY')}</Text>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.IconContainer}
                onPress={() => setStartDatePickerVisibility(true)}
              >
                <DateRangeIcon height={24} width={24} />
              </TouchableOpacity>
            </View>
            <Text style={styles.DateSeperator}> - </Text>
            <View style={styles.DateContainer}>
              <Text style={styles.DateText}>{moment(endDate).format('MMM DD YYYY')}</Text>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.IconContainer}
                onPress={() => setEndDatePickerVisibility(true)}
              >
                <DateRangeIcon height={24} width={24} />
              </TouchableOpacity>
            </View>
          </View>

          <Text style={totalCoins.length > 0 ? styles.DiscriptionText : styles.ErrorDiscriptionText}>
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

      <DateTimePickerModal
        date={new Date(startDate)}
        customCancelButtonIOS={props1 => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={{ justifyContent: 'center' }}
        isVisible={isStartDatePickerVisible}
        mode='date'
        headerTextIOS={'Select Start Date'}
        display={Platform.OS === 'ios' ? 'inline' : 'default'}
        maximumDate={new Date()}
        onConfirm={handleStartDateConfirm}
        onCancel={hideStartDatePicker}
      />

      <DateTimePickerModal
        date={new Date(endDate)}
        customCancelButtonIOS={props1 => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={{ justifyContent: 'center' }}
        isVisible={isEndDatePickerVisible}
        mode='date'
        headerTextIOS={'Select End Date'}
        display={Platform.OS === 'ios' ? 'inline' : 'default'}
        maximumDate={new Date()}
        onConfirm={handleEndDateConfirm}
        onCancel={hideEndDatePicker}
      />
    </SafeAreaView>

  )
})
