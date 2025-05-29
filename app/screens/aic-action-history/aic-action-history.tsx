import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import React, { useEffect, useRef, useState } from 'react'

import { CustomImage, CustomView, ScreenHeader } from '@components'
import { StoreRef, useStores } from '@models'

import { getImage } from '@assets'
import {
  ACTION_HISTORY_FILTER_TYPE,
  ACTION_HISTORY_FILTERS_DEFAULT_STATE,
  AIC_ACTION_HISTORY_FILTERS,
  SNACKBAR_STATUS,
  SnackbarDuration
} from '@constants'
import { useTheme } from '@theme'
import { makeStyles } from './aic-action-history.styles'
import { ActionHistoryFilterButtons } from './components/action-history-filter-buttons'
import { ActionHistoryFilterModal } from './components/action-history-filter-modal'
import { ActionHistoryList } from './components/aic-action-history-list'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'
import RgInfoModal from '../responsible-gaming/components/rg-info-modal/rg-info-modal'

const screenId = 'MyTransaction'

export interface AICActionHistoryProps {
  route: {
    params: {
      tab?: string
      goBackRoute?: string
      goBackRouteParams?: any
      shouldFetchLastTransaction?: boolean
      errorMessage?: string
    }
  }
}

export const AICActionHistory: React.FunctionComponent<AICActionHistoryProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const navigation = useNavigation()

  const { personalInformation } = store.UserStore
  const { filterValues, aicTransactions, apiError } = store.AICStore

  const goBackRoute = props.route.params?.goBackRoute
  const goBackRouteParams = props.route.params?.goBackRouteParams

  const revertData = useRef({ type: '', transactionId: '', transactionType: '' }).current
  const [selectedFilter, setSelectedFilter] = useState(props.route.params?.tab || filterValues[ACTION_HISTORY_FILTER_TYPE.CATEGORY])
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
  const [isInfoModalVisible, setIsInfoModalVisible] = useState(false)

  const revertDetails = useRef({ transId: '', transactionType: '', type: '' })
  const downloadParams = useRef({ fromDate: '', toDate: '', type: '' })

  const isEmailVerified = !!personalInformation.emailVerified
  const paymentButtonsDebounce = store.AppStaticConfigStore.cashierConfig?.paymentButtonsDebounce || 1000

  const updateFilterValues = (filterValues) => {
    setSelectedFilter(filterValues[ACTION_HISTORY_FILTER_TYPE.CATEGORY])
    store.AICStore.updateFilterValues(filterValues)
  }

  const resetFilters = () => {
    setSelectedFilter(ACTION_HISTORY_FILTERS_DEFAULT_STATE[ACTION_HISTORY_FILTER_TYPE.CATEGORY])
    store.AICStore.resetFilters()
  }

  useEffect(() => {
    setIsPageLoading(true)
    resetFilters()
    if (props.route.params?.tab) {
      applyFilter(props.route.params?.tab)
      const errorMessage = props.route?.params?.errorMessage
      if (errorMessage) {
        store.ToasterStore.showSnackbar({
          id: screenId,
          status: SNACKBAR_STATUS.ERROR,
          error: errorMessage

        }, { translate: false, duration: SnackbarDuration.LONG })
      }
    }
    setIsPageLoading(false)
  }, [])

  useEffect(() => {
    let filtersCount = 0
    filtersCount +=
      filterValues[ACTION_HISTORY_FILTER_TYPE.CATEGORY] !== ACTION_HISTORY_FILTERS_DEFAULT_STATE[ACTION_HISTORY_FILTER_TYPE.CATEGORY] ? 1 : 0
    filtersCount +=
      filterValues[ACTION_HISTORY_FILTER_TYPE.DURATION] !== ACTION_HISTORY_FILTERS_DEFAULT_STATE[ACTION_HISTORY_FILTER_TYPE.DURATION] ? 1 : 0
    setFilterCount(filtersCount)
  }, [filterValues])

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

  const closeFilterModal = () => {
    setTimeout(() => {
      setIsVisibleFilterModal(false)
      store.AICStore.setIsFilterModalVisible(false)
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

  const applyFilter = (filterKey) => {
    updateFilterValues({ ...filterValues, [ACTION_HISTORY_FILTER_TYPE.CATEGORY]: filterKey })
    trackEventCleverTap(TRACK_EVENTS.AIC_DB_HISTORY_FILTER_CLICKED, StoreRef.store.AuthStore, {
      category: filterKey
    })
  }

  return (
    <CustomView style={styles.Container}>
      <CustomView>
        <CustomImage source={getImage('image_aic_header_bg')} style={styles.HeaderBg} resizeMode={'stretch'} />
        <ScreenHeader title='Savings History' containerStyle={styles.HeaderStyle} onBackButtonPress={onBackButtonPress} />
      </CustomView>
      {/* {(sendingOTP || isRevertSuccessful) && <LoadProgress visible={true} containerStyle={styles.LoaderContainer} />} */}
      {!isPageLoading && <ActionHistoryFilterButtons
        filters={AIC_ACTION_HISTORY_FILTERS}
        onViewAllFiltersPress={() => {
          setIsVisibleFilterModal(true)
          store.AICStore.setIsFilterModalVisible(true)
        }}
        filterDetails={{ applyFilter }}
        mainFilterTitle={'Filter'}
        selectedFilter={selectedFilter}
        filterCount={filterCount}
        resetFilters={resetFilters}
        activeFilterValues={filterValues}
      />}
      {!isPageLoading && <ActionHistoryList transactionType={selectedFilter} openInfoModal={() => setIsInfoModalVisible(true)}/>}

      {isVisibleFilterModal && (
        <ActionHistoryFilterModal
          visible={isVisibleFilterModal}
          closeModal={closeFilterModal}
          transactionType={selectedFilter}
          filters={filterValues}
          updateFilterValues={(filterValues) => {
            updateFilterValues(filterValues)
            trackEventCleverTap(TRACK_EVENTS.AIC_DB_HISTORY_FILTER_CLICKED, StoreRef.store.AuthStore, {
              category: filterValues?.[ACTION_HISTORY_FILTER_TYPE.CATEGORY],
              duration: filterValues?.[ACTION_HISTORY_FILTER_TYPE.DURATION]
            })
          }}
          resetFilters={resetFilters}
        />
      )}

      <RgInfoModal
        title="Discount/Free Ticket Deduction"
        subTitle="The value of discounted or free ticket used to enter the tournament will be deducted from the total winnings to show actual payout."
        isVisible={isInfoModalVisible}
        onModalHide={() => setIsInfoModalVisible(false)}
        ctaButtonStyle={styles.ModalCtaButton}
      />
    </CustomView>
  )
})
