import React, { useCallback, useRef, useState } from 'react'

import { CustomImage, CustomPicker, CustomText, CustomTouchableOpacity, CustomView, Icon, RNDateTimePickerModal, SwipeModal } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './transactions-download-modal.styles'
import { CaretDown } from '../../../../components/deposit-breakup-gst/assets'
import { DATE_FORMAT, Device, formatDate, images, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { TransactionType } from '@constants'
import { ActivityIndicator } from 'react-native'
import { useStores } from '@models'

export interface CashierTransactionDownloadModalProps {
  visible: boolean
  closeModal: any
  onProceed: FunctionType
  isDownloadSuccess: boolean
  isDownloading: boolean
  email: string
  totalRecordDetails?: ObjectType
  transactionType: string
}

const CUSTOM = 'custom'

function getCurrentFinancialYear() {
  const today = new Date()
  const currentMonth = today.getMonth() + 1 // Months are zero-based in JavaScript

  // Determine the start date of the financial year (April 1st of the current year)
  const financialYearStart = new Date(today.getFullYear(), currentMonth >= 4 ? 3 : -9, 1)

  // Determine the end date of the financial year (March 31st of the next year)
  const financialYearEnd = new Date(today.getFullYear() + 1, currentMonth >= 4 ? 2 : -10, 31)

  financialYearStart.setHours(0, 0, 0)
  financialYearEnd.setHours(23, 59, 59)

  return {
    start: financialYearStart,
    end: financialYearEnd,
  }
}

function getLastFinancialYear() {
  const today = new Date()
  const currentMonth = today.getMonth() + 1 // Months are zero-based in JavaScript

  // Determine the start date of the last financial year (April 1st of the previous year)
  const lastFinancialYearStart = new Date(today.getFullYear() - 1, currentMonth >= 4 ? 3 : -9, 1)

  // Determine the end date of the last financial year (March 31st of the current year)
  const lastFinancialYearEnd = new Date(today.getFullYear(), currentMonth >= 4 ? 2 : -10, 31)

  lastFinancialYearStart.setHours(0, 0, 0)
  lastFinancialYearEnd.setHours(23, 59, 59)

  return {
    start: lastFinancialYearStart,
    end: lastFinancialYearEnd,
  }
}

export const CashierTransactionDownloadModal: React.FunctionComponent<CashierTransactionDownloadModalProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const rootStore = useStores()

  const { visible, closeModal, onProceed, isDownloading, isDownloadSuccess, email, totalRecordDetails, transactionType } = props

  const [isVisible, setIsVisible] = useState(true)

  const currentFinancialYear = getCurrentFinancialYear()
  const lastFinancialYear = getLastFinancialYear()

  const items = [
    {
      label: `Current FY (${currentFinancialYear.start.getFullYear()}-${currentFinancialYear.end.getFullYear()})`,
      value: 'currFinancialYear',
      fromDate: currentFinancialYear.start,
      toDate: currentFinancialYear.end
    },
    {
      label: `Last FY (${lastFinancialYear.start.getFullYear()}-${lastFinancialYear.end.getFullYear()})`,
      value: 'lastFinancialYear',
      fromDate: lastFinancialYear.start,
      toDate: lastFinancialYear.end
    },
    {
      label: 'Custom date range ',
      value: CUSTOM
    }
  ]

  const [checkList, setCheckList] = useState([
    {
      title: 'Deposits',
      type: TransactionType.DEPOSIT,
      isSelected: true,
      show: true
    },
    {
      title: 'Withdrawals',
      type: TransactionType.WITHDRAWALS,
      isSelected: totalRecordDetails ? totalRecordDetails?.[TransactionType.WITHDRAWALS] > 0 : true,
      show: totalRecordDetails ? totalRecordDetails?.[TransactionType.WITHDRAWALS] > 0 : true
    }
  ])

  const [selectedOption, setSelectedOption] = useState(items[0])
  const [pickerOption, setPickerOption] = useState(selectedOption)
  const [showItemPicker, setShowItemPicker] = useState(false)
  const [datePickerVisible, setDatePickerVisible] = useState('')
  const activeDatePicker = useRef('')
  const [startDate, setStartDate] = useState(new Date())
  const [endDate, setEndDate] = useState(new Date())

  const isStartDateFilterActive = datePickerVisible === 'fromDate'

  const hideDatePicker = useRef(() => {
    setDatePickerVisible('')
  }).current

  const showDatePicker = useRef((type) => {
    activeDatePicker.current = type
    setDatePickerVisible(type)
  }).current

  const onConfirmDate = useRef((date) => {
    hideDatePicker()
    activeDatePicker.current === 'fromDate' ? setStartDate(date) : setEndDate(date)
  }).current

  const onValueChange = useCallback((itemValue, index) => {
    const { label, value } = items?.[index] || {}
    // setIsDatePicked(label === CUSTOM)
    // label && store.ResponsibleGamingStore.PokerBreakStore.updateSelectedOption({ label, value })
    Device.isAndroid && setSelectedOption(items?.[index])
    setPickerOption(items?.[index])
  }, [items])

  const onModalClose = () => {
    setIsVisible(false)
    closeModal()
  }

  const onClickCheckListRow = (index) => {
    const list = [...checkList]
    list[index].isSelected = !list[index].isSelected
    setCheckList(list)
  }

  const onDownload = () => {
    const startDateObj = new Date(startDate)
    const endDateObj = new Date(endDate)
    startDateObj.setHours(0, 0, 0)
    endDateObj.setHours(23, 59, 59)
    const fromDate = selectedOption.value === CUSTOM ? startDateObj : selectedOption.fromDate
    const toDate = selectedOption.value === CUSTOM ? endDateObj : selectedOption.toDate
    const types = []
    checkList.forEach((item) => {
      if (item.isSelected) {
        types.push(item.type)
      }
    })
    const type = types.join(',')
    trackEventCleverTap(TRACK_EVENTS.STATEMENT_DOWNLOAD_CLICKED, rootStore?.AuthStore, {
      mode: type,
      source: transactionType,
    })
    onProceed(fromDate, toDate, type)
  }

  const renderDownloadSuccess = () => {
    return (
      <CustomView style={styles.FilterModal}>
        <CustomView style={styles.Dragger} />
        <CustomView style={styles.successView}>
          <CustomImage source={images['image_kyc_circle_tick']} style={styles.CircleTickIcon} />
          <CustomText style={styles.Heading}>{'Statement has been sent to your email ID'}</CustomText>
          <CustomText style={[styles.SubHeading, styles.textAlignCenter]}>
            {`Email Id: ${email}`}
          </CustomText>
          {/* <CustomButton
            onPress={() => {
              trackEventCleverTap(TRACK_EVENTS.KYC_EMAIL_SUCCESS_BUTTON_CLICKED, rootStore?.AuthStore, {})
              onModalHide()
            }}
            title={'Okay'}
            type="solid"
            style={styles.OkayButton}
            titleStyle={styles.OkayButtonText}
          /> */}
        </CustomView>
      </CustomView>
    )
  }

  const renderChecklistRow = (item, index) => {
    const isSelected = item.isSelected
    if (!item.show) {
      return null
    }
    return (
      <CustomView key={item.type}>
        <CustomTouchableOpacity onPress={() => onClickCheckListRow(index)} style={styles.CheckListRow}>
            <Icon name={isSelected ? 'checkbox-checked' : 'checkbox-unchecked'} size={20} color={isSelected ? colors.palette.blue67 : colors.palette.gre7A7}/>
            <CustomText style={styles.CheckListRowText}>{item.title}</CustomText>
        </CustomTouchableOpacity>
      </CustomView>
    )
  }

  return (
    <>
      <SwipeModal
        tag={'CashierTransactionDetailsDialogue'}
        isVisible={isVisible}
        onBackdropPress={onModalClose}
        onModalHide={onModalClose}
        slideDirection={'bottom'}
        animationOffset={-500}
        showHeader={false}
        containerStyle={styles.FilterModalContainer}
      >
        {isDownloadSuccess && renderDownloadSuccess()}
        {!isDownloadSuccess && <>
          <CustomView style={styles.FilterModal}>
            <CustomView style={styles.HeadingContainer}>
              <CustomView style={styles.Dragger} />
              <CustomText style={styles.FiltersHeading}>{'Download financial statement'}</CustomText>
              <CustomTouchableOpacity style={styles.DatePickerContainer} onPress={() => setShowItemPicker(true)}>
                <CustomText>{selectedOption.label}</CustomText>
                <CustomView style={styles.Flex1} />
                <CaretDown width={8} height={8} />
              </CustomTouchableOpacity>
              {selectedOption.value === CUSTOM &&
                <CustomView style={styles.CustomDateContainer}>
                  <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker('fromDate')}>
                    <CustomText style={styles.DateText}>{formatDate(startDate, DATE_FORMAT.MMM_DD_YYYY)}</CustomText>
                    <CustomView style={styles.IconContainer}>
                      <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
                    </CustomView>
                  </CustomTouchableOpacity>
                  <CustomView style={styles.DateSeparator}/>
                  <CustomTouchableOpacity style={styles.DateContainer} onPress={() => showDatePicker('endDate')}>
                    <CustomText style={styles.DateText}>{formatDate(endDate, DATE_FORMAT.MMM_DD_YYYY)}</CustomText>
                    <CustomView style={styles.IconContainer}>
                      <Icon name={'calendar'} size={20} color={isDark ? colors.palette.whiteEA : colors.palette.blue04}/>
                    </CustomView>
                  </CustomTouchableOpacity>
                </CustomView>
              }
            </CustomView>

            {/* <CustomView style={styles.CheckListContainer}>
              {checkList.map((item, index) => renderChecklistRow(item, index))}
            </CustomView> */}

            <CustomView style={styles.BottomCTAContainer}>
              <CustomTouchableOpacity onPress={onDownload} style={[styles.ApplyButton, !checkList.find(item => item.isSelected === true) && styles.DisableBg]} disabled={!(checkList.find(item => item.isSelected === true)) || isDownloading}>
                {isDownloading ? <ActivityIndicator size={'small'} color={colors.palette.white}/>
                  : <CustomText style={styles.ApplyText}>{'Download'}</CustomText>}
              </CustomTouchableOpacity>
            </CustomView>
          </CustomView>
          <RNDateTimePickerModal
            date={new Date(isStartDateFilterActive ? startDate : endDate)}
            customCancelButtonIOS={() => null}
            pickerContainerStyleIOS={styles.PickerContainer}
            modalStyleIOS={styles.PickerModal}
            isVisible={!!datePickerVisible}
            mode='date'
            headerTextIOS={isStartDateFilterActive ? 'Select Start Date' : 'Select End Date'}
            display={Device.isIOS ? 'inline' : 'default'}
            minimumDate={new Date(isStartDateFilterActive ? lastFinancialYear.start : startDate)}
            maximumDate={new Date(isStartDateFilterActive ? endDate : Date.now())}
            onConfirm={onConfirmDate}
            onCancel={hideDatePicker}
          />
        </>}
      </SwipeModal>

      <CustomPicker
        items={items || []}
        done={'Done'}
        prompt={'Select'}
        isVisible={showItemPicker}
        selectedValue={pickerOption.value}
        onValueChange={(value, itemIndex) => {
          onValueChange(value, itemIndex)
          Device.isAndroid && setShowItemPicker(false)
        }}
        onBackdropPress={() => {
          setShowItemPicker(false)
          setPickerOption(selectedOption)
        }}
        showPickerText={true}
        onPress={() => {
          // onCloseSelectPicker()
          setShowItemPicker(false)
          setSelectedOption(pickerOption)
        }}
        text={pickerOption.label}
      />
    </>
  )
}
