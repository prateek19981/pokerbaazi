import React from 'react'
import { CustomButton, CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { getImage } from '@assets'
import { styles } from './poker-break-modal.style'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import RgTimer from '../../screens/responsible-gaming/components/rg-timer/rg-timer'
export const PokerBreakModal = observer(() => {
  const store = useStores()
  const { showInfoModal, updateShowInfoModal, pokerBreakEndTime, setRgStatus } = store.ResponsibleGamingStore.PokerBreakStore
  const onModalHide = (): void => {
    updateShowInfoModal(false)
  }
  const isModalVisible = showInfoModal

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={isModalVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.HeaderContainer}>
          <CustomImage source={getImage('clock')} style={styles.icon} />
          <CustomView>
            <CustomText style={styles.HeaderText}>Poker Break</CustomText>
            {showInfoModal &&  <RgTimer cooldownDate={pokerBreakEndTime} timerEndHandler={(): void => {setRgStatus(false, '')}} screenId="PokerBreak" />}
          </CustomView>
        </CustomView>
        <CustomView style={styles.PointsContainer}>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24 '}</CustomText>
            <CustomText style={styles.Tips}>{'Excluded from playing real money games'}</CustomText>
          </CustomView>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24 '}</CustomText>
            <CustomText style={styles.Tips}>{'Deposits are blocked, but withdrawals are allowed.'}</CustomText>
          </CustomView>
          <CustomView style={styles.FlexDirectionRow}>
            <CustomText style={styles.BulletPoint}>{'\u2B24 '}</CustomText>
            <CustomText style={styles.Tips}>{'Spectate games to form better strategies.'}</CustomText>
          </CustomView>
        </CustomView>
        <CustomButton title={'Okay'} containerStyle={styles.ButtonContainer} titleStyle={styles.ButtonText} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
})
