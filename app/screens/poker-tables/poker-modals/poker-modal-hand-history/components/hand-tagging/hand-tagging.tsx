import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import { AnimationType, CustomFastText, CustomImage, CustomPressable, CustomTouchableOpacity, Tooltip, TooltipRef } from '@components'
import { getImage } from '@assets'
import { colors } from '@theme'
import { FadeIn } from 'react-native-reanimated'
import { styles } from './hand-tagging.styles'
import { useStores } from '@models'
import { HandTaggingModal } from '@baazi-games/poker-shots/app/components/hand-listing-card/hand-tagging-modal/hand-tagging-modal'
import { TagCreationErrorModal } from '@baazi-games/poker-shots/app/components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal'
import { PokerTableHandHistoryItemModel } from '../../../../poker-table-main/poker-table-main-state.props'

interface HandTaggingProps {
  handHistory: PokerTableHandHistoryItemModel[]
  currentHandIndex: number
  isTourney: boolean
  isUserPartOfHand: boolean
}

enum HAND_TYPE {
  TOUR = 'tour',
  CASH = 'cash',
}

export const HandTagging = (props: HandTaggingProps) => {
  const { handHistory, currentHandIndex, isTourney, isUserPartOfHand } = props

  const [showTaggingModal, setShowTaggingModal] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [handTaggedData, setHandTaggedData] = useState<Record<string, boolean>>({})
  const [errorMessage, setErrorMessage] = useState<string>('')
  const tooltipRef = useRef<TooltipRef>(null)
  const tooltipTimerRef = useRef<Timeout>(null)
  const store = useStores()

  const { gameTableHandTaggingInfoTooltipCount, incrementGameTableHandTaggingInfoTooltipCount } = store?.AppStateStore || {}
  const { untaggedTooltipMessage, taggedTooltipMessage, showUntaggedTooltipMessageCount, showTaggedTooltipMessage } =
  store?.AppStaticConfigStore?.pokershotConfig?.pokerShotsGameTableConfig || {}

  const currentHandId: string = handHistory?.[currentHandIndex]?.handId !== null ? String(handHistory[currentHandIndex].handId) : ''
  const isCurrentHandTagged = handTaggedData[currentHandId]
  const tooltipMessage = isCurrentHandTagged ? untaggedTooltipMessage || '' : taggedTooltipMessage || ''

  const showTooltip = useCallback((isOnSave = false) => {
    tooltipTimerRef.current = setTimeout(() => {
      if (isOnSave && showTaggedTooltipMessage) {
        tooltipRef.current?.toggleTooltip()
      } else if (!isCurrentHandTagged && gameTableHandTaggingInfoTooltipCount < showUntaggedTooltipMessageCount) {
        tooltipRef.current?.toggleTooltip()
        incrementGameTableHandTaggingInfoTooltipCount()
      }
    }, 300)
  }, [isCurrentHandTagged])

  const onSaveBookmark = useCallback((value: boolean) => {
    setHandTaggedData({ ...handTaggedData, [currentHandId]: value })
    setIsTagCreationErrorModalVisible(false)
    if (value) {
      showTooltip(value)
    }
  }, [currentHandId, handTaggedData, showTooltip])

  useEffect(() => {
    if (!handHistory?.length) return
    const fetchTaggedhandsData = async (): Promise<void> => {
      const handIdList: Array<string> = handHistory?.map((item: PokerTableHandHistoryItemModel, _) => String(item?.handId)) || []
      const handType = isTourney ? HAND_TYPE.TOUR : HAND_TYPE.CASH
      setIsLoading(true)
      const taggedHands = (await store.GamingHistoryStore.getTaggedHands(handIdList, handType)) || {}
      setHandTaggedData(taggedHands)
      setIsLoading(false)

      showTooltip()
    }
    fetchTaggedhandsData()
    return () => {
      if (tooltipTimerRef.current) {
        clearTimeout(tooltipTimerRef.current)
      }
    }
  }, [handHistory])

  if (!Object.keys(handTaggedData).includes(currentHandId) || isLoading) {
    return null
  }

  return (
    <>
      <View>
        <Tooltip
          ref={tooltipRef}
          withPointer={true}
          skipAndroidStatusBar={true}
          containerStyle={styles.HandTagTooltipContainer}
          overlayColor={colors.palette.transparent}
          pointerColor={colors.palette.white}
          height={46}
          width={200}
          popover={<CustomFastText style={styles.HandTagToolTipText}>{tooltipMessage}</CustomFastText>}
        >
          <CustomPressable animationType={AnimationType.OPACITY} useRn={false} animated={true} entering={FadeIn} style={styles.HandTagButton} onPress={() => setShowTaggingModal(true)}>
            <CustomImage source={getImage(isCurrentHandTagged ? 'hand_tag_check' : 'hand_tag_uncheck')} style={styles.HandTagImage} />
          </CustomPressable>
        </Tooltip>
      </View>
      {showTaggingModal
        ? (
          <HandTaggingModal
            editingTag={showTaggingModal}
            onUpdateIsEditingTag={setShowTaggingModal}
            handId={currentHandId}
            isDarkTheme={true}
            onSaveBookmark={onSaveBookmark}
            isTournament={isTourney}
            onUpdateIsTagCreationErrorModalVisible={setIsTagCreationErrorModalVisible}
            setErrorMessage={setErrorMessage}
            isRivalHand={!isUserPartOfHand}
          />
        )
        : null}
      {isTagCreationErrorModalVisible
        ? (
          <TagCreationErrorModal
            onUpdateIsTagCreationErrorModalVisible={setIsTagCreationErrorModalVisible}
            isTagCreationErrorModalVisible={isTagCreationErrorModalVisible}
            selectedGameType={isTourney ? 'tournament' : 'cashgame'}
            isDarkTheme={true}
            errorMessage={errorMessage}
          />
        )
        : null}
    </>
  )
}
