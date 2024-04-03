import React, { useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomView, EmailDialog, LoadProgress, OtpModal, ScreenHeader, TransactionCtaModal } from '@components'
import { useStores } from '@models'

import { CashierTransactionsTopNavigator } from '../../navigation/cashier-transactions-navigator'
import { CashierRafModal, TransactionList } from './components'

import { makeStyles } from './cashier-transactions.styles'
import { useTheme } from '@theme'
import { trackCustomEventFirebase, TRACK_EVENTS, delay } from '@utils'
import {
  CASHIER_TRANSACTIONS_FILTERS,
  DIALOG_STATE,
  TRANSACTIONS_FILTERS_DEFAULT_STATE,
  TRANSACTIONS_FILTER_TYPE,
  TransactionType,
} from '@constants'
import { CashierTransactionsFilterButtons } from './components/cashier-transactions-filter-buttons'
import { CashierTransactionFilterModal } from './components/cashier-transactions-filter-modal'
import { runOnJS, useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated'
import { TransactionDownloadButton } from './components/transactions-download-button'
import { CashierTransactionDownloadModal } from './components/cashier-transactions-download-modal'
import { Keyboard } from 'react-native'

const screenId = 'MyTransaction'

export interface CashierTransactionsProps {
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: any
      shouldFetchLastTransaction?: boolean
    }
  }
}

export const CashierTransactions: React.FunctionComponent<CashierTransactionsProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { personalInformation } = store.UserStore
  const { isOTPDialogOpen, sendingOTP, otpError } = store.OtpStore
  const { isRevertSuccessful, filterValues, totalRecordDetails, transactions, apiError } = store.WalletTransactionStore
  const { showCashierRafModal } = store.WithDrawStore

  const goBackRoute = props.route.params?.goBackRoute
  const goBackRouteParams = props.route.params?.goBackRouteParams

  const revertData = useRef({ type: '', transactionId: '', transactionType: '' }).current
  // const selectedFilter = filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY]
  const [selectedFilter, setSelectedFilter] = useState(props.route.params?.tab || filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY])
  const [isVisibleRevertModal, setIsVisibleRevertModal] = useState(false)
  const [showRevertModal, setShowRevertModal] = useState(false)
  const [isVisibleFilterModal, setIsVisibleFilterModal] = useState(false)
  const [isVisibleDownloadModal, setIsVisibleDownloadModal] = useState(false)
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const [isLargeSupportButtonVisible, setLargeSupportButtonVisible] = useState(true)
  const [showEmail, setShowEmail] = useState(false)
  const [filterCount, setFilterCount] = useState(0)
  const [isDownloading, setIsDownloading] = useState(false)
  const [isDownloadSuccess, setIsDownloadSuccess] = useState(false)
  const [isPageLoading, setIsPageLoading] = useState(true)
  const [isRenderedEmailDialog, setIsRenderedEmailDialog] = useState(false)

  const revertDetails = useRef({ transId: '', transactionType: '', type: '' })
  const downloadParams = useRef({ fromDate: '', toDate: '', type: '' })

  const isEmailVerified = !!personalInformation.emailVerified

  const updateFilterValues = (filterValues) => {
    setSelectedFilter(filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY])
    store.WalletTransactionStore.updateFilterValues(filterValues)
  }

  const resetFilters = () => {
    setSelectedFilter(TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.CATEGORY])
    store.WalletTransactionStore.resetFilters()
  }

  useEffect(() => {
    setIsPageLoading(true)
    store.WalletTransactionStore.toggleTdsEnable(false)
    store.WalletTransactionStore.toggleFetchDynamicTab(true)
    resetFilters()
    if (props.route.params?.tab) {
      applyFilter(props.route.params?.tab)
    }
    setIsPageLoading(false)
  }, [])

  useEffect(() => {
    let filtersCount = 0
    filtersCount +=
      filterValues[TRANSACTIONS_FILTER_TYPE.CATEGORY] !== TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.CATEGORY] ? 1 : 0
    filtersCount +=
      filterValues[TRANSACTIONS_FILTER_TYPE.DURATION] !== TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.DURATION] ? 1 : 0
    filtersCount +=
      filterValues[TRANSACTIONS_FILTER_TYPE.SORT] !== TRANSACTIONS_FILTERS_DEFAULT_STATE[TRANSACTIONS_FILTER_TYPE.SORT] ? 1 : 0
    setFilterCount(filtersCount)
  }, [filterValues])

  const scrollPosition = useSharedValue(0)

  const onRafModalClose = useRef(() => {
    store.WithDrawStore.toggleShowCashierRafModal(false)
  }).current

  const sendOtpRequest = useRef(() => {
    const payload = { send_for: 'revert-withdraw' }
    store.OtpStore.requestOtp(screenId, payload)
  }).current

  const onOtpModalClose = useRef(() => {
    store.OtpStore.toggleOTPDialog(screenId, false)
  }).current

  const openDialog = (header, message, note = '', status = DIALOG_STATE.NONE, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons }, { translate: false })
  }

  const onClickRevert = useRef((transId, transactionType, type = 'cash', showRevertModal = true) => {
    // console.log({ showRevertModal })
    if (showRevertModal) {
      revertDetails.current = { transId, transactionType, type }
      setIsVisibleRevertModal(true)
      setShowRevertModal(true)
      store.WalletTransactionStore.setIsModalVisible(true)
    } else {
      onRevert(transId, transactionType, type)
    }
  }).current

  const onRevert = useRef((transId, transactionType, type = 'cash') => {
    revertData.type = type
    revertData.transactionId = transId
    revertData.transactionType = transactionType
    // sendOtpRequest()
    onOtpSubmit('')
  }).current

  const onOtpSubmit = useRef((otp) => {
    trackCustomEventFirebase(TRACK_EVENTS.WITHDRAW_REVERT_REQUESTED, store.AuthStore, {
      clicked_item_text: 'REVERT',
      withdraw_transaction_id: String(revertData.transactionId),
    })
    store.WalletTransactionStore.revertTransaction(screenId, revertData.transactionType, revertData.transactionId, revertData.type, otp)
  }).current

  const onBackButtonPress = () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.goBack()
    }
  }

  const navigateToAddCash = () => {
    navigation.navigate('CashierAddCash')
  }

  const closeRevertModal = () => {
    setIsVisibleRevertModal(false)
    setTimeout(() => {
      setShowRevertModal(false)
      store.WalletTransactionStore.setIsModalVisible(false)
    }, 1000)
  }

  const closeFilterModal = () => {
    setTimeout(() => {
      setIsVisibleFilterModal(false)
      store.WalletTransactionStore.setIsModalVisible(false)
    }, 250)
  }

  const closeDownloadModal = () => {
    setIsVisibleDownloadModal(false)
    setIsDownloading(false)
    setTimeout(() => {
      setShowDownloadModal(false)
      setIsDownloadSuccess(false)
      store.WalletTransactionStore.setIsModalVisible(false)
    }, 250)
  }

  const toggleDownloadButtonSize = () => {
    if (isLargeSupportButtonVisible) {
      setLargeSupportButtonVisible(false)
    }
  }

  const onScroll = useAnimatedScrollHandler((nativeEvent) => {
    const height = nativeEvent.contentSize.height
    const layoutHeight = nativeEvent.layoutMeasurement.height
    const positionY = nativeEvent.contentOffset.y
    const offset = height - layoutHeight

    if (positionY >= 0 && positionY <= offset) {
      if (positionY > 100) {
        runOnJS(toggleDownloadButtonSize)()
      } else {
        runOnJS(toggleDownloadButtonSize)()
      }

      scrollPosition.value = positionY
    }
  })

  const onDownloadAfterEmailVerification = async () => {
    setShowEmail(false)
    setTimeout(() => {
      setIsRenderedEmailDialog(false)
    }, 250)
    setIsDownloading(true)
    const { fromDate, toDate, type } = downloadParams.current
    const result = await store.WalletTransactionStore.downloadTransactionReport(fromDate, toDate, type)
    if (result) {
      setIsDownloadSuccess(true)
    }
    setIsDownloading(false)
  }

  const onDownload = async (fromDate, toDate, type) => {
    setIsDownloading(true)
    downloadParams.current = { fromDate, toDate, type }
    if (isEmailVerified) {
      const result = await store.WalletTransactionStore.downloadTransactionReport(fromDate, toDate, type)
      if (result) {
        setIsDownloadSuccess(true)
      }
    } else {
      setShowEmail(true)
      setIsRenderedEmailDialog(true)
    }
    setIsDownloading(false)
  }

  const applyFilter = (filterKey) => {
    updateFilterValues({ ...filterValues, [TRANSACTIONS_FILTER_TYPE.CATEGORY]: filterKey })
  }

  const showDownloadButton = (selectedFilter === TransactionType.DEPOSIT || selectedFilter === TransactionType.WITHDRAWALS) && transactions?.length > 0 && !apiError

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader title={'My Transactions'} onBackButtonPress={onBackButtonPress} />
      {(sendingOTP || isRevertSuccessful) && <LoadProgress visible={true} containerStyle={styles.LoaderContainer} />}
      {/* <View style={styles.NavigationContainer}>
        <CashierTransactionsTopNavigator
          {...props}
          onRevert={onClickRevert}
          ListComponent={TransactionList}
        />
      </View> */}
      {!isPageLoading && <CashierTransactionsFilterButtons
        filters={CASHIER_TRANSACTIONS_FILTERS}
        onViewAllFiltersPress={() => {
          setIsVisibleFilterModal(true)
          store.WalletTransactionStore.setIsModalVisible(true)
        }}
        filterDetails={{ applyFilter }}
        mainFilterTitle={'Filter'}
        selectedFilter={selectedFilter}
        filterCount={filterCount}
        resetFilters={resetFilters}
        activeFilterValues={filterValues}
        totalRecordDetails={totalRecordDetails}
      />}
      {!isPageLoading && <TransactionList transactionType={selectedFilter} onRevert={onClickRevert} shouldFetchLastTransaction={false} onScroll={showDownloadButton && isLargeSupportButtonVisible && onScroll} resetFilters={resetFilters} navigateToAddCash={navigateToAddCash} />}
      {showDownloadButton && (
        <TransactionDownloadButton
          isFullButtonVisible={isLargeSupportButtonVisible}
          onPressDownload={() => {
            setIsVisibleDownloadModal(true)
            setShowDownloadModal(true)
            store.WalletTransactionStore.setIsModalVisible(true)
          }}
        />
      )}
      <OtpModal
        enabled={isOTPDialogOpen[screenId]}
        phoneNo={String(personalInformation.mobile)}
        email={personalInformation.email}
        onOTPSubmit={onOtpSubmit}
        onResend={sendOtpRequest}
        onClose={onOtpModalClose}
        isIncorrectOtp={otpError}
      />

      <CashierRafModal visible={showCashierRafModal} onClose={onRafModalClose} />
      {isVisibleFilterModal && (
        <CashierTransactionFilterModal
          visible={isVisibleFilterModal}
          closeModal={closeFilterModal}
          transactionType={selectedFilter}
          filters={filterValues}
          updateFilterValues={updateFilterValues}
          resetFilters={resetFilters}
          totalRecordDetails={totalRecordDetails}
        />
      )}
      {showDownloadModal && (
        <CashierTransactionDownloadModal
          visible={isVisibleDownloadModal}
          closeModal={closeDownloadModal}
          onProceed={onDownload}
          isDownloading={isDownloading}
          isDownloadSuccess={isDownloadSuccess}
          email={personalInformation?.email || ''}
          totalRecordDetails={totalRecordDetails}
          transactionType={selectedFilter}
        />
      )}
      {showRevertModal && (
        <TransactionCtaModal
          tag={'CashierTransactionRevertDialogue'}
          isVisible={isVisibleRevertModal}
          closeModal={closeRevertModal}
          message={'Do you really want to revert this transactions?'}
          onCancel={closeRevertModal}
          cancelText={'No'}
          onProceed={() => {
            onRevert(revertDetails.current.transId, revertDetails.current.transactionType, revertDetails.current.type)
            closeRevertModal()
          }}
          proceedText={'Yes'}
        />
      )}
      {isRenderedEmailDialog && <EmailDialog
        isVisible={showEmail}
        onModalHide={() => {
          setShowEmail(false)
          setTimeout(() => {
            setIsRenderedEmailDialog(false)
          }, 250)
        }}
        onBackButtonPress={() => {
          setShowEmail(false)
          setTimeout(() => {
            setIsRenderedEmailDialog(false)
          }, 250)
        }}
        successCallback={onDownloadAfterEmailVerification}
        placeHolders={{
          heading: 'Verify your Email ID',
          subHeading: 'Get timely your statement on registered mail ID'
        }}
      />}
    </CustomView>
  )
})
