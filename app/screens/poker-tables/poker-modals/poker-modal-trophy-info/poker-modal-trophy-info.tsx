import React, { forwardRef, Ref, useImperativeHandle, useRef, useState } from 'react'

import { CustomFastText, CustomImage, CustomImageBackground, CustomView, SwipeModal } from '@components'
import { addCommasToNumber, DATE_FORMAT, formatDate } from '@utils'

import { styles } from './poker-modal-trophy-info.styles'
import { ModalAnimation, ModalType, SwipeModalRef } from '@baazi-games/rn-components-swipe-modal'
import { PlayerTrophyListData } from '@services'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'
import { getImage } from '@assets'
import { useStores } from '@models'

export interface PokerModalTrophyInfoRef {
  show: (_trophyInfo: PlayerTrophyListData) => void
}

interface PokerModalTrophyInfoProps {
  sharedComponents: SharedComponentsRef
}

export const PokerModalTrophyInfo = forwardRef(({ sharedComponents }: PokerModalTrophyInfoProps, ref: Ref<PokerModalTrophyInfoRef>) => {
  const store = useStores()
  const isTrophyCabinetEnabled = store.AppStaticConfigStore?.trophyCabinetConfig?.enabled

  const [trophyInfo, setTrophyInfo] = useState<PlayerTrophyListData | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  const trophyInfoModalRef = useRef<SwipeModalRef>(null)

  const show = useRef((_trophyInfo: PlayerTrophyListData) => {
    setIsVisible(true)
    setTrophyInfo(_trophyInfo)
  }).current

  const hide = useRef(() => {
    trophyInfoModalRef?.current?.hide()
  }).current

  const onModalHide = useRef(() => {
    sharedComponents?.userInfo?.current?.moveIn()
    setTrophyInfo(null)
    setIsVisible(false)
  }).current

  useImperativeHandle(ref, () => ({ show }))

  if (!isTrophyCabinetEnabled && (!isVisible || !trophyInfo?.img || !trophyInfo?.tournamentName)) {
    return null
  }

  return (
    <SwipeModal
      isVisible={isVisible}
      onBackdropPress={hide}
      onModalHide={onModalHide}
      showHeader={false}
      modalStyle={styles.Modal}
      containerStyle={styles.ModalContainer}
      contentContainerStyle={styles.ModalContentContainerStyle}
      modalType={ModalType.REANIMATED}
      inOutAnimation={ModalAnimation.SLIDE}
      animationOffset={-150}
      tag={'PokerModalTrophyInfo'}
      ref={trophyInfoModalRef}
    >
      <CustomView style={styles.ParentWrapper}>
        <CustomImage resizeMode='contain' source={getImage('trophy_bottom_sheet')} style={styles.BgBackgroundImage} />
        <CustomView style={styles.TrophyIconContainer}>
          <CustomImage source={getImage('trophy_back_side')} style={styles.TrophyIconBack} />
          <CustomImage source={{ uri: trophyInfo?.img || '' }} style={styles.TrophyIcon} />
          <CustomImage source={getImage('trophy_front_side')} style={styles.TrophyIconFront} />
        </CustomView>
        <CustomFastText style={styles.TourneyTitle}  numberOfLines={2}>{trophyInfo?.tournamentName}</CustomFastText>
        <CustomView style={styles.WinnerInfoWrapper}>
          <CustomImageBackground source={getImage('trophy_rectangle')} style={styles.WonSectionBorderImg}>
            <CustomView style={styles.EntriesContainer}>
              <CustomImage source={getImage('trophy_star')} style={styles.EntriesImage} />
              <CustomView>
                <CustomFastText
                  style={styles.EntriesNumber}
                >{`${addCommasToNumber(trophyInfo?.rank || 0)}/${addCommasToNumber(trophyInfo?.noOfParticipants || 0)}`}</CustomFastText>
                <CustomFastText style={styles.EntriesText}>Entries</CustomFastText>
              </CustomView>
              <CustomImage source={getImage('trophy_star')} style={styles.EntriesImage} />
            </CustomView>
            <CustomView style={styles.DateContainer}>
              <CustomImage source={getImage('trophy_calendar')} style={styles.DateImage} />
              <CustomFastText style={styles.DateText}>
                {formatDate(trophyInfo?.tournamentDate || '', DATE_FORMAT.MMM_DD_YYYY)}
              </CustomFastText>
            </CustomView>
          </CustomImageBackground>
          <CustomImageBackground source={getImage('trophy_won_bg')} style={styles.WonBackgroundImg}>
            <CustomFastText style={styles.WonText}>{`WON - ₹${addCommasToNumber(trophyInfo?.winnings || 0)}`}</CustomFastText>
          </CustomImageBackground>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})

PokerModalTrophyInfo.displayName = 'PokerModalTrophyInfo'
