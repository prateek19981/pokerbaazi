import React, { useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import {
  AnimatedNumber,
  CustomImage,
  CustomPressable,
  CustomSafeAreaView,
  CustomText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  Icon,
  LoadProgress,
  RNDateTimePickerModal,
  ScreenHeader
} from '@components'
import { addCommasToNumber, DATE_FORMAT, Device, fixedToDecimal, formatDate, images } from '@utils'
import { useStores } from '@models'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { DATE_FILTERS } from '../cashier-coins-enquiry-filter-modal/filters'
import { CashierCoinsEnquiryFilterModal } from '../cashier-coins-enquiry-filter-modal'

import { makeStyles } from './cashier-coins-enquiry.styles'
import { config } from '@config'
import { useNavigation } from '@react-navigation/native'
import { SVGS, getImage } from '@assets'

const CashierCoinsEnquiryComponent = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  const store = useStores()
  const { totalCoins, coinEnquiryFiltersEdited, isLoadingCoinsEnquiry } = store.UserStore

  const { startDate, endDate } = coinEnquiryFiltersEdited

  const [datePickerVisible, setDatePickerVisible] = useState('')
  const [showAllFilters, setShowAllFilters] = useState(false)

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

  const onViewAllFiltersPress = useRef(() => {
    setShowAllFilters(true)
  }).current

  const onHideAllFilters = useRef(() => {
    setShowAllFilters(false)
  }).current

  useEffect(() => {
    store.UserStore.fetchUserCoins()
  }, [])

  return (
    <CustomSafeAreaView style={styles.Container} edges={Device.isIOS ? ['bottom'] : []}>
      <ScreenHeader title={'Coins Enquiry'} />
      <View style={styles.InnerContainer}>
        <View>
          <View style={styles.DateSectionContainer}>
            <CustomTouchableOpacity style={styles.FilterIconContainer} onPress={onViewAllFiltersPress} >
              <CustomImage source={getImage('filter_icon')} tintColor={ isDark ? colors.palette.grey9E : colors.palette.blue04} style={styles.FilterIcon} contentFit={'contain'} />
              <CustomText style={styles.FilterText}>Filter</CustomText>
            </CustomTouchableOpacity>
            <View style={styles.DateSeparator}/>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker(DATE_FILTERS.START_DATE)}>
              <CustomText style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MM_DD_YYYY)}</CustomText>
              <View style={styles.IconContainer}>
                <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
              </View>
            </CustomTouchableOpacity>
            <View style={styles.DateSeparator}/>
            <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker(DATE_FILTERS.END_DATE)}>
              <CustomText style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MM_DD_YYYY)}</CustomText>
              <View style={styles.IconContainer}>
                <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
              </View>
            </CustomTouchableOpacity>
          </View>

          <CustomText style={styles.DescriptionText}>Select start and end date to view your accumulated coins</CustomText>

        </View>

        <View style={styles.DetailsContainer}>
          {
            isLoadingCoinsEnquiry
              ? <LoadProgress visible={true} absoluteCenter={true}/>
              : (
                <>
                  {
                    totalCoins
                      ? (
                        <>
                          <SVGS.CoinsAccumulated style={styles.CoinsIcon} />
                          <CustomText style={styles.CoinAccumulatedText}>TOTAL COINS ACCUMULATED</CustomText>
                          <CustomText style={styles.SubText}>Used to calculate leaderboard points and deposit code criteria</CustomText>
                          <AnimatedNumber
                            value={addCommasToNumber(fixedToDecimal(totalCoins, 2, true))}
                            numberStyle={styles.CoinAccumulatedValueText}
                            containerStyle={styles.CoinAccumulatedValueContainer}
                            height={60}
                          />
                          <CustomText style={styles.SubText}>Coins are equivalent to Rake generated excluding Service Fee</CustomText>
                        </>
                      )
                      : (
                        <GenericErrorLottie
                          detail={translate('emptyStateMessages.noCoinsEarned')}
                          lottieSource={images.image_no_results}
                          isLottie={false}
                          isImage={true}
                        />
                      )
                  }
                </>
              )
          }
        </View>
        <CustomPressable style={styles.HowContainer} onPress={() => {
          navigation.navigate('BrowserView', { uri: config.LEADERBOARD_COIN_MSITE, showHeader: false })
        }}>
          <CustomText style={styles.HowText}>What Are Coins ?</CustomText>
        </CustomPressable>
      </View>
      <CashierCoinsEnquiryFilterModal isVisible={showAllFilters} onModalClose={onHideAllFilters}/>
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
