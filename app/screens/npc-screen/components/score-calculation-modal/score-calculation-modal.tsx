import { getImage } from '@assets'
import { CustomImage, CustomText, CustomView, SwipeModal } from '@components'
import { colors } from '@theme'
import React from 'react'
import { makeStyles } from './score-calculation-modal.styles'

interface ScoreCalculationModalProps {
  scoreCalculationModalVisible: boolean
  updateScoreCalculationModal: FunctionType
  isFromAllStateLeaderbaord?: boolean
}
export const ScoreCalculationModal: React.FC<ScoreCalculationModalProps> = (props: ScoreCalculationModalProps) => {
  const { scoreCalculationModalVisible, updateScoreCalculationModal, isFromAllStateLeaderbaord } = props

  const onModalHide = (): void => {
    updateScoreCalculationModal(false)
  }

  const medalList = [
    { index: 0, icon: getImage('image_gold_medal'), text: '1 Gold Medal:', points: '10 Points' },
    { index: 1, icon: getImage('image_silver_medal'), text: '1 Silver Medal:', points: '5 Points' },
    { index: 2, icon: getImage('image_bronze_medal'), text: '1 Bronze Medal:', points: '2 Points' }
  ]

  const styles = makeStyles(colors)

  return (
    <SwipeModal
      tag={'ClaimDialog'}
      isVisible={scoreCalculationModalVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      animationOffset={-500}
      showHeader={false}
      onModalClosing={onModalHide}
      enableSwipe={true}
      containerStyle={styles.InfoModalContainer}
    >
      <CustomView style={styles.MainContainer}>
        <CustomView style={styles.Dragger} />
        <CustomText style={styles.HeadingText}>{!isFromAllStateLeaderbaord ? ' Points Calculation' : 'Medal Tally'}</CustomText>
        {!isFromAllStateLeaderbaord
          ? (
            <CustomView style={styles.MedalContainer}>
              {medalList.map((item) => (
                <CustomView key={item.index} style={styles.Row}>
                  <CustomImage source={item.icon} style={styles.MedalIcon} />
                  <CustomText style={styles.MedalText}>{item.text}</CustomText>
                  <CustomText style={styles.MedalPointsText}>{` ${item.points}`}</CustomText>
                </CustomView>
              ))}
            </CustomView>
          )
          : (
            <CustomView style={styles.MedalContainer}>
              <CustomText style={styles.PointText}>Total number of medals secured by players from the state.</CustomText>
            </CustomView>
          )}
      </CustomView>
    </SwipeModal>
  )
}
