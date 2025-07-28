import React, { FC, useCallback, useEffect, useState } from 'react'
import { AnimationType, CustomImage, CustomPressable } from '@components'
import { getImage } from '@assets'
import { FadeIn } from 'react-native-reanimated'
import { styles } from './hand-tagging.styles'
import { useStores } from '@models'
import { HandTaggingModal } from '@baazi-games/poker-shots/app/components/hand-listing-card/hand-tagging-modal/hand-tagging-modal'
import { TagCreationErrorModal } from '@baazi-games/poker-shots/app/components/hand-listing-card/tag-creation-error-modal/tag-creation-error-modal'

interface HandTaggingProps {
  handIdList: string[]
  currentHandId: string
  isUserPartOfHand: boolean
  isTourney: boolean
}

enum HAND_TYPE {
  TOUR = 'tour',
  CASH = 'cash',
}

export const HandTagging: FC<HandTaggingProps> = (props) => {
  const { handIdList, isTourney, currentHandId, isUserPartOfHand } = props

  const [showTaggingModal, setShowTaggingModal] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isTagCreationErrorModalVisible, setIsTagCreationErrorModalVisible] = useState(false)
  const [handTaggedData, setHandTaggedData] = useState<Record<string, boolean>>({})
  const [errorMessage, setErrorMessage] = useState<string>('')
  const store = useStores()

  const isCurrentHandTagged = handTaggedData[currentHandId]

  const onSaveBookmark = useCallback((value: boolean) => {
    setHandTaggedData({ ...handTaggedData, [currentHandId]: value })
    setIsTagCreationErrorModalVisible(false)
  }, [currentHandId, handTaggedData])

  const fetchTaggedHandsData = useCallback(async (): Promise<void> => {
    const handType = isTourney ? HAND_TYPE.TOUR : HAND_TYPE.CASH
    setIsLoading(true)
    const taggedHands = await store.GamingHistoryStore.getTaggedHands(handIdList, handType)
    setHandTaggedData(taggedHands || {})
    setIsLoading(false)
  }, [handIdList, isTourney])

  useEffect(() => {
    if (!handIdList?.length) {
      return
    }
    fetchTaggedHandsData()
  }, [handIdList])

  if (!Object.keys(handTaggedData).includes(currentHandId) || isLoading) {
    return null
  }

  return (
    <>
      <CustomPressable animationType={AnimationType.OPACITY} useRn={false} animated={true} entering={FadeIn} style={styles.HandTagButton} onPress={() => setShowTaggingModal(true)}>
        <CustomImage source={getImage(isCurrentHandTagged ? 'hand_tag_check' : 'hand_tag_uncheck')} style={styles.HandTagImage} />
      </CustomPressable>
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
