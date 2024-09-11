import React, { forwardRef, Ref, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { ActivityIndicator, StatusBar, View } from 'react-native'
import { MODAL_WIDTH, styles } from './modal-hand-history-ofc.styles'

import { CustomFastText, CustomImage, CustomText, CustomTouchableOpacity, GenericErrorLottie, Icon, ModalType, SwipeModal } from '@components'
import { Device, images } from '@utils'
import { colors } from '@theme'
import { translate } from '@translate'
import { PlayerHand } from './components'
import { FlatList } from 'react-native-gesture-handler'
import { OFCHandHistoryHandInterface } from '@baazi-games/js-api-services'
import { useStores } from '@models'
import { RaiseABugIngressButton, RaiseABugIngressButtonProps } from '../../../../raise-a-bug/components'
import { RAISE_A_BUG_NAVIGATION_FROM } from '@constants'

export interface ModalHandHistoryOFCRef {
  show: () => void
  hide: () => void
}

export interface ModalHandHistoryOFCProps {
  ref: Ref<ModalHandHistoryOFCRef>
}

interface ModalHandHistoryOFCDataRef {
  loaded: boolean
  handHistory: OFCHandHistoryHandInterface[]
}

const InitialOFCHandHistoryData: ModalHandHistoryOFCDataRef = {
  loaded: false,
  handHistory: []
}

const ARROW_IN_ACTIVE_OPACITY = 0.2

const Loader = () => (
  <View style={styles.LoaderContainer}>
    <ActivityIndicator color={colors.palette.white} size={'large'} />
  </View>
)

const EmptyHandHistory = () => (
  <View style={styles.LoaderContainer}>
    <GenericErrorLottie
      detail={translate('emptyStateMessages.noHandHistoryAvailableText')}
      lottieSource={images.image_no_chats}
      isLottie={false}
      isImage={true}
    />
  </View>
)

export const ModalHandHistoryOFC = forwardRef((props: ModalHandHistoryOFCProps, ref: Ref<ModalHandHistoryOFCRef>) => {

  const store = useStores()

  const table = store.PokerTables.activeTable
  const modalRef = useRef(null)
  const isModalOpen = useRef(false)
  const ofcHandHistoryDataRef = useRef<ModalHandHistoryOFCDataRef>(null)
  const [ofcHandHistoryData, setOfcHandHistoryData] = useState<ModalHandHistoryOFCDataRef>(InitialOFCHandHistoryData)
  const [currentHandIndex, setCurrentHandIndex] = useState(0)
  const [isVisible, setIsVisible] = useState<boolean>(false)

  const showLeftArrow = (ofcHandHistoryData.handHistory?.length && currentHandIndex < ofcHandHistoryData.handHistory.length - 1)
  const showRightArrow = (ofcHandHistoryData.handHistory?.length && currentHandIndex !== 0)

  const goToPreviousHand = useCallback(() => {
    if (currentHandIndex < ofcHandHistoryData.handHistory.length - 1) {
      setCurrentHandIndex(currentHandIndex + 1)
    }
  }, [currentHandIndex, ofcHandHistoryData.handHistory])

  const goToNextHand = useCallback(() => {
    if (currentHandIndex > 0) {
      setCurrentHandIndex(currentHandIndex - 1)
    }
  }, [currentHandIndex])

  const putData = useRef(() => {
    if (isModalOpen.current && ofcHandHistoryDataRef.current) {
      setOfcHandHistoryData(ofcHandHistoryDataRef.current)
    }
  }).current

  const getData = useRef(async () => {
    const table = store.PokerTables.activeTable
    const data: OFCHandHistoryHandInterface[] = await store.GamingHistoryStore.getOFPTableHandHistory(table?.roomId)
    ofcHandHistoryDataRef.current = {
      loaded: true,
      handHistory: data
    }
    putData()
  }).current

  const show = useRef(() => {
    setCurrentHandIndex(0)
    setIsVisible(true)
    getData()
  }).current

  const hide = useRef(() => {
    modalRef.current?.hide()
  }).current

  const onModalShow = useRef(() => {
    isModalOpen.current = true
    putData()
  }).current

  const onModalHide = useRef(() => {
    setIsVisible(false)
    setOfcHandHistoryData(InitialOFCHandHistoryData)
    setCurrentHandIndex(-1)
    isModalOpen.current = false
    ofcHandHistoryDataRef.current = null
  }).current

  const renderPlayerHand = useCallback(({ item }) => (<PlayerHand playerDetails={item} />), [])

  const handHistory = useMemo(() => {
    const handDetails = ofcHandHistoryData.handHistory?.[currentHandIndex]
    if (!handDetails || !handDetails.playerDetails?.length) {
      return null
    }

    return (
      <FlatList
        data={handDetails.playerDetails}
        renderItem={renderPlayerHand}
        horizontal={false}
        style={styles.HandHistoryContainer}
      />
    )
  }, [currentHandIndex, ofcHandHistoryData.handHistory])

  const tableIdSplitted = String(table?.roomId || '')?.split(' ')
  const tableId = tableIdSplitted?.[tableIdSplitted?.length - 1]
  const handInfo: RaiseABugIngressButtonProps['handInfo'] = {
    handId: ofcHandHistoryData.handHistory?.[currentHandIndex]?.handId || '',
    tableId,
    gameInfo: {
      isCashGame: false,
      isPrivateTable: false,
      isSng: false,
      isFreeRollTourney: false,
      isTournament: false,
      isAllInFold: false,
      isPracticeGame: false,
      isZoomGame: false,
      isOfc: true
    },
    pointValue: ofcHandHistoryData.handHistory?.[currentHandIndex]?.pointValue || ''
  }
  const playerDetails = ofcHandHistoryData.handHistory?.[currentHandIndex]?.playerDetails?.map((item) => ({ username: item.userName }))
  const HandHistoryData = () => (
    <View
      style={[
        styles.SafeAreaContainer,
        { paddingTop: Device.isAndroid ? StatusBar.currentHeight : Math.max(Device.insetTop, 20), paddingBottom: Device.insetBottom }
      ]}
    >
      <View style={styles.HeaderTextContainer}>
        <View style={styles.HandHistoryIconContainer}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
          <CustomText style={styles.HeaderText}>Hand History</CustomText>
        </View>
        <RaiseABugIngressButton handInfo={handInfo} variant={RAISE_A_BUG_NAVIGATION_FROM.TABLE} playerDetails={playerDetails} />
      </View>
      <View style={styles.IdContainer}>
        <CustomFastText style={styles.HandId}>{translate('ofc.handId')}</CustomFastText>
        <CustomFastText style={styles.HandIdText}>{ofcHandHistoryData.handHistory?.[currentHandIndex]?.handId ?? '--'}</CustomFastText>
      </View>
      {handHistory}
      <View style={styles.FooterContainer}>
        <CustomFastText style={styles.HandSummary}>{translate('ofc.handSummary')}</CustomFastText>
        <View style={styles.HandNavigationContainer}>
          <CustomTouchableOpacity
            disabled={!showLeftArrow}
            onPress={goToPreviousHand}
            style={!showLeftArrow && { opacity: ARROW_IN_ACTIVE_OPACITY }}
            debounceDelay={0}
          >
            <CustomImage style={styles.Icon} source={images?.image_left_arrow} />
          </CustomTouchableOpacity>
          <View style={styles.totalHistoryWrapper}>
            <CustomFastText style={styles.RecordText}>
              {`${ofcHandHistoryData.handHistory.length - currentHandIndex} / ${ofcHandHistoryData.handHistory.length}`}
            </CustomFastText>
            <View style={styles.RecordHelper}>
              <CustomFastText style={styles.RecordHelperText}>
                {`Showing last ${ofcHandHistoryData.handHistory.length} hands`}
              </CustomFastText>
            </View>
          </View>
          <CustomTouchableOpacity
            disabled={!showRightArrow}
            onPress={goToNextHand}
            style={!showRightArrow && { opacity: ARROW_IN_ACTIVE_OPACITY }}
            debounceDelay={0}
          >
            <CustomImage style={styles.Icon} source={images?.image_right_arrow} />
          </CustomTouchableOpacity>
        </View>
      </View>
    </View>
  )

  useImperativeHandle(ref, () => ({ show, hide }))

  if (!isVisible) {
    return null
  }

  return (
    <SwipeModal
      ref={modalRef}
      isVisible={true}
      tag="ModalHandHistoryOFC"
      onBackdropPress={hide}
      horizontal={true}
      showHeader={false}
      animatedContainerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContainer}
      animationOffset={-MODAL_WIDTH}
      animationInDuration={250}
      animationOutDuration={250}
      slideDirection={'left'}
      modalType={ModalType.REANIMATED}
      lazy={false}
      enableSwipe={true}
      onModalHide={onModalHide}
      onModalShow={onModalShow}
    >
      {!ofcHandHistoryData.loaded
        ? <Loader />
        : !ofcHandHistoryData?.handHistory?.length
          ? <EmptyHandHistory />
          : <HandHistoryData />
      }
    </SwipeModal>
  )
})
