import React, { memo } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './store-reward-modal-ui.styles'
import { colors, fonts, Icon } from '@theme'
import { Button, CustomImage } from '@components'
import { images } from '@utils'
import moment from 'moment'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'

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
}

export const StoreRewardModalUI: React.FunctionComponent<StoreRewardModalUIProps> = observer((props) => {

  const { header, subHeader = '', costHeading, rewardPoints, note, tournamentName, tournamentDate, crossIconHandler } = props
  const buttons = props.buttons || []

  const rootStore = useStores()
  const { isLoading } = rootStore.MyRewardStore

  const closeModal = () => {
    crossIconHandler(false)
  }

  const onConfirm = (action = () => {}, actionText) => {
    action()
  }

  return (
    <View style={styles.Container}>
      <View style={styles.CrossIconContainer}>
        <TouchableOpacity activeOpacity={0.6} onPress={closeModal}>
          <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
        </TouchableOpacity>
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
            <Text style={styles.TournamentName}>{moment(tournamentDate).format('DD/MM/YYYY')}</Text>
          </View>
        </View> : null}
        {note && <Text style={styles.NoteText}>{note}</Text>}
        <View style={styles.ButtonWrraper}>
          {buttons.map(({ actionText, action, style }, index) => {
            const { button, text } = style || {}
            return (
              <View key={actionText} style={styles.VerificationButtonContainer}>
                <Button
                  title={actionText}
                  type="solid"
                  disabled={actionText === 'PLACE ORDER' && isLoading}
                  buttonStyle={[styles.ButtonContainer, button]}
                  titleStyle={[styles.ButtonText, text]}
                  onPress={() => onConfirm(action, actionText)}
                  loading={actionText === 'PLACE ORDER' && isLoading}
                />
              </View>
            )
          })}
        </View>
      </View>
    </View>
  )
})
