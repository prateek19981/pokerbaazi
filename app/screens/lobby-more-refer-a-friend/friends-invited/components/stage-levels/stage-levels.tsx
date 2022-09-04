import React from 'react'
import { View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomText, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { translate } from '@translate'
import { useTheme } from '@theme'

import { StageLevelProps } from './stage-levels.props'
import { makeStyles } from './stage-levels.styles'

const StageLevels: React.FunctionComponent<StageLevelProps> = observer(props => {
  const { data, onPressNudge, item } = props
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const renderPokeFriendsButton = title => {
    return (
      <CustomTouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(title, item.referralName)}>
        <CustomText style={styles.NudgeButtonText}>{translate('inviteAndEarn.friendsInvited.pokeFriendButton')}</CustomText>
      </CustomTouchableOpacity>
    )
  }

  const renderEarnings = stage => {
    return (
      <CustomText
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
      </CustomText>
    )
  }

  const renderDOCVerifyStage = DOC => {
    return (
      <View
        key={DOC.title}
        style={DOC.status === 'active' ? styles.FriendReferralActiveStage : styles.FriendReferralInactiveStage}
      >
        <CustomText style={styles.FriendReferralInfoHeading}>{DOC.releaseMethod === 'aadhaar' ? 'Aadhaar Verification' : 'KYC Verification'}</CustomText>
        <View style={styles.RowCentered}>
          {DOC.status === 'missed' && (
            <CustomText style={styles.PANMissedText}>{translate('inviteAndEarn.friendsInvited.missed')} </CustomText>
          )}
          <CustomImage source={images['image_money']} style={styles.MoneyImage} />
          <CustomText style={styles.PANMissedText}>
            {' '}
            {DOC.earned} {DOC.coinType}
          </CustomText>
        </View>
        {DOC.status === 'active' && (
          <CustomTouchableOpacity style={styles.NudgeButton} onPress={() => onPressNudge(DOC.releaseMethod, item.referralName)}>
            <CustomText style={styles.NudgeButtonText}>{translate('inviteAndEarn.friendsInvited.activeStagePokeButton')}</CustomText>
          </CustomTouchableOpacity>
        )}
      </View>
    )
  }

  const renderStageTitle = stage => {
    return (
      <View style={styles.RowCentered}>
        <CustomText
          style={
            stage.status === 'active'
              ? styles.FriendReferralActiveInfoHeading
              : stage.status === 'completed'
                ? styles.ReferralCompletedText
                : styles.FriendReferralInactiveInfoHeading
          }
        >
          {stage.title}:{' '}
        </CustomText>
        <CustomText
          style={
            stage.status === 'active'
              ? styles.FriendReferralActiveInfoText
              : stage.status === 'completed'
                ? styles.ReferralCompletedText
                : styles.FriendReferralInactiveInfoText
          }
        >
          {stage.slabRange}
        </CustomText>
      </View>
    )
  }

  const renderStageSubText = stage => {
    switch (stage.status) {
      case 'active':
        return (
          <>
            <CustomText style={styles.FriendsInvitedSubText}>{translate('inviteAndEarn.friendsInvited.currentCoins')}: </CustomText>
            <CustomImage source={images['image_reward_icon']} style={styles.Image} />
            <CustomText style={styles.FriendsInvitedSubText}>
              {' '}
              {Math.floor(stage.totalCoins)} | {translate('inviteAndEarn.friendsInvited.earning')}:{' '}
            </CustomText>
            <CustomImage source={images['image_money']} style={styles.Image} />
          </>
        )
      case 'completed':
        return (
          <>
            <CustomText style={styles.FriendsInvitedSubText}>{translate('inviteAndEarn.friendsInvited.earning')}: </CustomText>
            <CustomImage source={images['image_money']} style={styles.Image} />
          </>
        )
      default:
        return (
          <CustomText style={styles.FriendsInvitedSubText}>{translate('inviteAndEarn.friendsInvited.expectedEarning')}:</CustomText>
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
