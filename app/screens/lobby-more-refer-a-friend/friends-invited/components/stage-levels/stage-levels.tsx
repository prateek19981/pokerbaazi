import React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CustomImage } from '@components'
import { images } from '@utils'
import { styles } from './stage-levels.styles'

export interface FriendsInvitedProps {
  data: any
  onPressNudge: (title: string, name: string) => void
  item: any
}

const StageLevels: React.FunctionComponent<FriendsInvitedProps> = observer(props => {
  const { data, onPressNudge, item } = props
  const renderPokeFriendsButton = title => {
    return (
      <TouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(title, item.referralName)}>
        <Text style={styles.NudgeButtonText}>Poke Friend</Text>
      </TouchableOpacity>
    )
  }

  const renderEarnings = stage => {
    return (
      <Text
        style={
          stage.status === 'active'
            ? styles.FriendsInvitedSubText
            : stage.status === 'completed'
              ? styles.RenderCompleteStageEarnings
              : styles.FriendsInvitedSubText
        }
      >
        {' '}
        {stage.status === 'active' || stage.status === 'completed' ? stage.rakebackEarned : stage.expectedEarnings}
      </Text>
    )
  }

  const renderDOCVerifyStage = DOC => {
    return (
      <View
        key={DOC.title}
        style={DOC.status === 'active' ? styles.FriendReferralActiveStage : styles.FriendReferralInactiveStage}
      >
        <Text style={styles.FriendReferralInfoHeading}>{DOC.releaseMethod === 'aadhaar' ? 'Aadhaar Verification' : 'PAN Verification Sign Up Bonus'}</Text>
        <View style={styles.RowCentered}>
          {DOC.status === 'missed' && <Text style={styles.PANMissedText}>Missed </Text>}
          <CustomImage source={images['image_money']} style={styles.MoneyImage} />
          <Text style={styles.PANMissedText}>
            {' '}
            {DOC.earned} {DOC.coinType}
          </Text>
        </View>
        {DOC.status === 'active' && (
          <TouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(DOC.releaseMethod, item.referralName)}>
            <Text style={styles.NudgeButtonText}>Poke Friend</Text>
          </TouchableOpacity>
        )}
      </View>
    )
  }

  const renderStageTitle = stage => {
    return (
      <View style={styles.RowCentered}>
        <Text
          style={
            stage.status === 'active'
              ? styles.FriendReferralActiveInfoHeading
              : stage.status === 'completed'
                ? styles.ReferralCompletedText
                : styles.FriendReferralInactiveInfoHeading
          }
        >
          {stage.title}:{' '}
        </Text>
        <Text
          style={
            stage.status === 'active'
              ? styles.FriendReferralActiveInfoText
              : stage.status === 'completed'
                ? styles.ReferralCompletedText
                : styles.FriendReferralInactiveInfoText
          }
        >
          {stage.slabRange}
        </Text>
      </View>
    )
  }

  const renderStageSubText = stage => {
    switch (stage.status) {
      case 'active':
        return (
          <>
            <Text style={styles.FriendsInvitedSubText}>Current Coins: </Text>
            <CustomImage source={images['image_reward_icon']} style={styles.StageIconsImage} />
            <Text style={styles.FriendsInvitedSubText}> {Math.floor(stage.totalCoins)} | Earning: </Text>
            <CustomImage source={images['image_money']} style={styles.StageIconsImage} />
          </>
        )
      case 'completed':
        return (
          <>
            <Text style={styles.FriendsInvitedSubText}>Earning: </Text>
            <CustomImage source={images['image_money']} style={styles.StageIconsImage} />
          </>
        )
      default:
        return <Text style={styles.FriendsInvitedSubText}>Expected Earning:</Text>
    }
  }

  return (
    <View style={styles.FriendReferralInfoBlock}>
      {data.map(i => {
        if (i.key === 'registration') {
          return renderDOCVerifyStage(i)
        } else {
          return (
            <View
              key={i.title}
              style={i.status === 'active' ? styles.FriendReferralActiveStage : styles.FriendReferralInactiveStage}
            >
              {renderStageTitle(i)}
              <View style={styles.RowCentered}>
                {renderStageSubText(i)}
                {renderEarnings(i)}
              </View>
              {i.status === 'active' && renderPokeFriendsButton(i.title)}
            </View>
          )
        }
      })}
    </View>
  )
})

export default StageLevels
