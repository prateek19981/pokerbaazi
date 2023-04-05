import React from 'react'
import { View } from 'react-native'

import { Button, CustomImage, CustomText, CustomTouchableOpacity, Icon } from '@components'
import { DATE_FORMAT, formatDate, images } from '@utils'
import { colors } from '@theme'

import { styles } from './store-reward-modal-ui.styles'

interface StoreRewardModalUIProps {
  header?: string
  subHeader?: string
  costHeading?: string
  rewardPoints?: string
  note?: string
  tournamentName?: string
  tournamentDate?: string
  buttons?: any
  crossIconHandler: (val) => void
  isLoading?: boolean
}

export const StoreRewardModalUI: React.FunctionComponent<StoreRewardModalUIProps> = (props) => {

  const { header, subHeader = '', costHeading, rewardPoints, note, tournamentName, tournamentDate, crossIconHandler, isLoading } = props
  const buttons = props.buttons || []

  const closeModal = () => {
    crossIconHandler(false)
  }

  const onConfirm = (action = () => {}) => {
    action()
  }

  return (
    <View style={styles.Container}>
      <View style={styles.CrossIconContainer}>
        <CustomTouchableOpacity onPress={closeModal}>
          <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
        </CustomTouchableOpacity>
      </View>
      <View style={styles.InfoContainer}>
        <View style={styles.InfoHeader}>
          {header ? <CustomText style={styles.TitleText}>{header}</CustomText> : null}
          {subHeader ? <CustomText style={styles.SubTitleText}>{subHeader}</CustomText> : null}
          {costHeading ? <CustomText style={styles.CostTitleText}>{costHeading}</CustomText> : null}
          {rewardPoints ? <View style={styles.RewardsPointsContainer}>
            <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
            <CustomText style={styles.RewardsPointsText}>{rewardPoints}</CustomText>
          </View> : null}
        </View>
        {subHeader.toLowerCase().includes('ticket') ? <View style={styles.TournamentHeader}>
          <View style={styles.TournamentSubHeader1}>
            <CustomText style={styles.TournamentText}>Eligible Tournament</CustomText>
            <CustomText style={styles.TournamentName}>{tournamentName}</CustomText>
          </View>
          <View style={styles.TournamentSubHeader2}>
            <CustomText style={styles.TournamentText}>Tournament Date</CustomText>
            <CustomText style={styles.TournamentName}>{formatDate(tournamentDate, DATE_FORMAT.DD_MM_YYYY)}</CustomText>
          </View>
        </View> : null}
        {note && <CustomText style={styles.NoteText}>{note}</CustomText>}
        <View style={styles.ButtonWrapper}>
          {buttons.map(({ actionText, action, style }) => {
            const { button, text } = style || {}
            return (
              <View key={actionText} style={styles.VerificationButtonContainer}>
                <Button
                  title={actionText}
                  type="solid"
                  disabled={actionText === 'Yes' && isLoading}
                  buttonStyle={[styles.ButtonContainer, button]}
                  titleStyle={[styles.ButtonText, text]}
                  onPress={() => onConfirm(action)}
                  loading={actionText === 'Yes' && isLoading}
                />
              </View>
            )
          })}
        </View>
      </View>
    </View>
  )
}
