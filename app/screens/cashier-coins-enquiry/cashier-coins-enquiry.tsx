import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomSafeAreaView, CustomTouchableOpacity, GenericErrorLottie, LoadProgress, RNDateTimePickerModal, ScreenHeader } from '@components'
import { addCommasToNumber, DATE_FORMAT, Device, fixedToDecimal, formatDate, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'

import CoinsAccumulated from './assets/coins-accumulated.svg'
import { DATE_FILTERS } from '../cashier-coins-enquiry-filter-modal/filters'

import { makeStyles } from './cashier-coins-enquiry.styles'

export interface CashierCoinEnquiryProps {}

export type CoinSummaryFilterType = {
  startDate: string
  endDate: string
  gameTypes?: Array<number>
  tournamentTypes?: Array<number>,
  stakeFrom?: number,
  stakeTo?: number
}

const CashierCoinsEnquiryComponent: React.FunctionComponent<CashierCoinEnquiryProps> = observer(() => {
  const navigation = useNavigation()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { totalCoins, coinEnquiryFiltersEdited, isLoadingCoinsEnquiry } = store.UserStore

  const { startDate, endDate } = coinEnquiryFiltersEdited

  const [datePickerVisible, setDatePickerVisible] = useState('')

  const activeDatePicker = useRef('')

  const isStartDateFilterActive = datePickerVisible === DATE_FILTERS.START_DATE

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    store.UserStore.updateFilters({ [activeDatePicker.current]: date })
    store.UserStore.fetchUserCoins()
  }).current

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  useEffect(() => {
    store.UserStore.fetchUserCoins()
  }, [])

  const handleShowFilterModal = useRef(() => {
    navigation.navigate('CashierCoinsEnquiryFilterModal')
  }).current

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Coins Enquiry'} />
      <View style={styles.InnerContainer}>
        <View>
          <View style={styles.DateSectionContainer}>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker(DATE_FILTERS.START_DATE)}>
              <Text style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
              <View style={styles.IconContainer}>
                <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
              </View>
            </CustomTouchableOpacity>
            <Text style={styles.DateSeparator}> - </Text>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker(DATE_FILTERS.END_DATE)}>
              <Text style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MM_DD_YYYY)}</Text>
              <View style={styles.IconContainer}>
                <Icon name={'calendar'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
              </View>
            </CustomTouchableOpacity>
          </View>

          <Text style={styles.DescriptionText}>Select start and end date to view your accumulated coins</Text>
          <CustomTouchableOpacity onPress={handleShowFilterModal} style={styles.FilterIconContainer}>
            <CustomImage source={images['filter_icon']} tintColor={ isDark ? colors.palette.grey9E : colors.palette.blue04} style={styles.FilterIcon} resizeMode={'contain'} />
            <Text style={styles.FilterText}>
              Filter
            </Text>
          </CustomTouchableOpacity>
        </View>

        <ScrollView style={styles.DetailsContainer} scrollEnabled={(Device.windowHeight <= 740)} showsVerticalScrollIndicator={false}>
          {
            isLoadingCoinsEnquiry
              ? <LoadProgress visible={true} /> : (
                <>
                  {
                    totalCoins ? (
                      <>
                        <CoinsAccumulated style={styles.CoinsIcon} />
                        <Text style={styles.CoinAccumulatedText}>TOTAL COINS ACCUMULATED</Text>
                        <Text style={styles.SubText}>Used to calculate leaderboard points and deposit code criteria</Text>
                        <Text style={styles.CoinAccumulatedValueText}>{addCommasToNumber(fixedToDecimal(totalCoins, 2, true))}</Text>
                      </>
                    ) : (
                      <GenericErrorLottie
                        detail={translate(`emptyStateMessages.noCoinsEarned`)}
                        lottieSource={images['image_no_results']}
                        isLottie={false}
                        isImage={true}
                      />
                    )
                  }
                </>
              )
          }
        </ScrollView>

      </View>

      <RNDateTimePickerModal
        date={new Date(coinEnquiryFiltersEdited[datePickerVisible])}
        customCancelButtonIOS={() => null}
        pickerContainerStyleIOS={styles.PickerContainer}
        modalStyleIOS={styles.PickerModal}
        isVisible={!!datePickerVisible}
        mode='date'
        headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
        display={Device.isIOS ? 'inline' : 'default'}
        minimumDate={new Date(isStartDateFilterActive ? 0 : startDate)}
        maximumDate={new Date(isStartDateFilterActive ? endDate : Date.now())}
        onConfirm={onConfirmDate}
        onCancel={hideDatePicker}
      />

    </CustomSafeAreaView>
  )
})

export const CashierCoinsEnquiry = React.memo(CashierCoinsEnquiryComponent)
