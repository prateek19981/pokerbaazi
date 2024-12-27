import { ModalType, SwipeModal } from '@components'
import { PoyLeaderboardInfo } from '@screens'
import React, { memo } from 'react'
import InfoPageModal from '../../../../../poy-leaderboard/components/info-page-modals/info-page-modal.tsx'
import { styles } from './career-skill-board.styles'

export interface ICareerSkillBoardProps {
  onCancelPress: () => void
}

export const CareerSkillBoard = memo((props: ICareerSkillBoardProps) => {
  const { onCancelPress } = props

  return (
    <>
      <SwipeModal
        isVisible={true}
        tag={'PokerModalUserInfo'}
        onBackdropPress={onCancelPress}
        showHeader={false}
        modalType={ModalType.NON_ANIMATED}
        onModalHide={onCancelPress}
        modalStyle={styles.ModalStyle}
        containerStyle={styles.InnerContainer}
      >
        <PoyLeaderboardInfo isModal />
      </SwipeModal>
      <InfoPageModal />
    </>
  )
})
