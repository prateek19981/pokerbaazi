import { CustomButton, CustomImage, CustomImageSource, CustomText, CustomView, PTGameTypeBadge, SwipeModal } from '@components'
import { useTheme } from '@theme'
import React from 'react'
import { makeStyles } from './pt-eligible-games-modal.styles.ts'
import { getImage } from '@assets'

interface IPtInfoModal {
  isVisible: boolean
  onModalHide: FunctionType
  headerImage?: CustomImageSource
  eligibleGamesModalData?: PtActiveTargetItemType
}

export const PtEligibleGamesModal: React.FunctionComponent<IPtInfoModal> = (props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onModalHide, eligibleGamesModalData } = props

  const {
    gameTypes,
    stakes,
    ofpPoints,
    gameFormat
  } = eligibleGamesModalData || {}

  return (
    <SwipeModal
      tag={'PtInfoModal'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.InfoModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.InfoDetailsContainer}>
        <CustomView style={styles.InfoHeaderRow}>
          <CustomImage style={styles.InfoIcon} source={getImage('image_pt_arrow_icon')} resizeMode={'contain'} />
          <CustomText style={styles.InfoTitle}>{'Eligible Games'}</CustomText>
        </CustomView>
        <CustomView style={styles.InfoDetails}>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{'Game Type'}</CustomText>
              <CustomView style={styles.GameTypeBadgeContainer}>
                {gameTypes?.map((value) => (
                  <PTGameTypeBadge key={value.minigameTypeId} gameId={value.minigameTypeId} containerStyle={styles.GameTypeBadge} />
                ))}
              </CustomView>
            </CustomView>
          </CustomView>
          <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{'Game Format'}</CustomText>
              <CustomText style={styles.InfoSubTitle}>{gameFormat}</CustomText>
            </CustomView>
          </CustomView>
          {!!stakes && <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{'Stakes'}</CustomText>
              <CustomText style={styles.InfoSubTitle}>{stakes}</CustomText>
            </CustomView>
          </CustomView>}
          {!!ofpPoints && <CustomView style={styles.InfoDetailsRow}>
            <CustomView style={styles.Flex1}>
              <CustomText style={styles.InfoDetailsTitle}>{'OFP Points'}</CustomText>
              <CustomText style={styles.InfoSubTitle}>{ofpPoints}</CustomText>
            </CustomView>
          </CustomView>}
        </CustomView>
        <CustomButton title={'Okay'} type="solid" style={styles.ButtonStyle} titleStyle={styles.ButtonTextStyle} onPress={onModalHide} />
      </CustomView>
    </SwipeModal>
  )
}
