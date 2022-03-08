import React from 'react'
import { Text, View } from 'react-native'

import { colors, Icon } from '@theme'
import { Button, CustomImage, CustomTouchableOpacity } from '@components'
import { DATE_FORMAT, formatDate, images } from '@utils'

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
          {header ? <Text style={styles.TitleText}>{header}</Text> : null}
          {subHeader ? <Text style={styles.SubTitleText}>{subHeader}</Text> : null}
          {costHeading ? <Text style={styles.CostTitleText}>{costHeading}</Text> : null}
          {rewardPoints ? <View style={styles.RewardsPointsContainer}>
            <CustomImage source={images['image_diamond_reward_icon']} style={styles.DiamondIcon} />
            <Text style={styles.RewardsPointsText}>{rewardPoints}</Text>
          </View> : null}
        </View>
        {subHeader.toLowerCase().includes('ticket') ? <View style={styles.TournamentHeader}>
          <View style={styles.TournamentSubHeader1}>
            <Text style={styles.TournamentText}>Eligible Tournament</Text>
            <Text style={styles.TournamentName}>{tournamentName}</Text>
          </View>
          <View style={styles.TournamentSubHeader2}>
            <Text style={styles.TournamentText}>Tournament Date</Text>
            <Text style={styles.TournamentName}>{formatDate(tournamentDate, DATE_FORMAT.DD_MM_YYYY)}</Text>
          </View>
        </View> : null}
        {note && <Text style={styles.NoteText}>{note}</Text>}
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
