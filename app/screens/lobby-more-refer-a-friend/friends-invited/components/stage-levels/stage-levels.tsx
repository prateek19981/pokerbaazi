import React from 'react'
import { Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { translate } from '@translate'

import { StageLevelProps } from './stage-levels.props'
import { makeStyles } from './stage-levels.styles'
import { useTheme } from '@theme'

const StageLevels: React.FunctionComponent<StageLevelProps> = observer(props => {
  const { data, onPressNudge, item } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const renderPokeFriendsButton = title => {
    return (
      <CustomTouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(title, item.referralName)}>
        <Text style={styles.NudgeButtonText}>{translate('inviteAndEarn.friendsInvited.pokeFriendButton')}</Text>
      </CustomTouchableOpacity>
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
        <Text style={styles.FriendReferralInfoHeading}>{DOC.releaseMethod === 'aadhaar' ? 'Aadhaar Verification' : 'KYC Verification'}</Text>
        <View style={styles.RowCentered}>
          {DOC.status === 'missed' && (
            <Text style={styles.PANMissedText}>{translate('inviteAndEarn.friendsInvited.missed')} </Text>
          )}
          <CustomImage source={images['image_money']} style={styles.MoneyImage} />
          <Text style={styles.PANMissedText}>
            {' '}
            {DOC.earned} {DOC.coinType}
          </Text>
        </View>
        {DOC.status === 'active' && (
          <CustomTouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(DOC.releaseMethod, item.referralName)}>
            <Text style={styles.NudgeButtonText}>{translate('inviteAndEarn.friendsInvited.activeStagePokeButton')}</Text>
          </CustomTouchableOpacity>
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
            <Text style={styles.FriendsInvitedSubText}>{translate('inviteAndEarn.friendsInvited.currentCoins')}: </Text>
            <CustomImage source={images['image_reward_icon']} style={styles.Image} />
            <Text style={styles.FriendsInvitedSubText}>
              {' '}
              {Math.floor(stage.totalCoins)} | {translate('inviteAndEarn.friendsInvited.earning')}:{' '}
            </Text>
            <CustomImage source={images['image_money']} style={styles.Image} />
          </>
        )
      case 'completed':
        return (
          <>
            <Text style={styles.FriendsInvitedSubText}>{translate('inviteAndEarn.friendsInvited.earning')}: </Text>
            <CustomImage source={images['image_money']} style={styles.Image} />
          </>
        )
      default:
        return (
          <Text style={styles.FriendsInvitedSubText}>{translate('inviteAndEarn.friendsInvited.expectedEarning')}:</Text>
        )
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
