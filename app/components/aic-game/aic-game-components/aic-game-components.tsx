import { getEmojiImage, getImage } from '@assets'
import { CustomFastText, CustomImage, CustomTouchableOpacity, IconAvatar, AICJoinButton } from '@components'
import { useStores } from '@models'
import React, { FC, JSX, memo } from 'react'
import { View } from 'react-native'
import { AICGameComponentsStyles as styles } from './aic-game-components.styles'

export const AllInClubMembershipBenefits = (): JSX.Element => (
  <View style={styles.ParentContainer}>
    <CustomImage
      style={[styles.AICInfoPopupBackground, styles.BenefitsPopupBackground]}
      contentFit={'contain'}
      source={getImage('aic_info_popup_background')}
    />
    <View style={styles.BenefitsHeaderContainer}>
      <View style={styles.BenefitsHeader}>
        <CustomImage contentFit={'contain'} source={getImage('aic_member_icon')} style={styles.PowerUpInfoIcon} />
        <CustomFastText style={styles.PowerUpHeader}>{'ALL-IN CLUB Privileges'}</CustomFastText>
      </View>
      <CustomFastText style={styles.BenefitsSubHeader}>{'Enjoy exclusive privileges & a premium gaming experience'}</CustomFastText>
    </View>
    <View style={[styles.PopUpContainer, styles.BenefitsDescriptionContainer]}>
      <CustomImage source={getImage('aic_power_up_benefits_background')} contentFit={'contain'} style={styles.BenefitsPowerUpBackground} />
      <View style={styles.BenefitsHeadingContainer}>
        <CustomImage source={getImage('aic_power_up_icon')} contentFit={'contain'} style={styles.BenefitsIcons} />
        <CustomFastText style={styles.BenefitsHeading}>Power-Up</CustomFastText>
      </View>
      <CustomFastText style={styles.BenefitsDescription}>
        Activate Power-Up from the side drawer to enjoy 12 hours of boosted cashback
      </CustomFastText>
    </View>
    <View style={[styles.PopUpContainer, styles.BenefitsDescriptionContainer]}>
      <CustomImage
        source={getImage('aic_gaming_experience_background')}
        contentFit={'contain'}
        style={styles.BenefitsExperienceBackground}
      />
      <View style={styles.BenefitsHeadingContainer}>
        <CustomImage source={getImage('aic_gaming_experience_icon')} contentFit={'contain'} style={styles.BenefitsIcons} />
        <CustomFastText style={styles.BenefitsHeading}>Stand Out on Game Tables</CustomFastText>
      </View>
      <CustomFastText style={styles.BenefitsDescription}>
        Enhance your gameplay experience using exclusive Avatars, Emojis, and Throwables
      </CustomFastText>
      <View style={styles.ExperiencesContainer}>
        <View style={styles.ExperienceContainer}>
          <IconAvatar icon={'image_avatar_2001'} style={styles.ExperienceAvatar} />
        </View>
        <View style={styles.ExperienceContainer}>
          <CustomImage contentFit={'contain'} source={getEmojiImage('emoji_image_1001')} style={styles.ExperienceEmoji} />
        </View>
        <View style={styles.ExperienceContainer}>
          <CustomImage contentFit={'contain'} source={getEmojiImage('emoji_image_2006')} style={styles.ExperienceEmoji} />
        </View>
      </View>
    </View>
  </View>
)

interface IAllInClubInfoPopUpProps {
  isPowerUp: boolean
  title?: string
  message: string
  message2?: string
  isAicMember: boolean
}

export const AllInClubInfoPopUp: FC<IAllInClubInfoPopUpProps> = memo((props) => {
  const { isPowerUp = false, title = '', message = '', message2 = '', isAicMember } = props
  return (
    <View style={styles.ParentContainer}>
      <CustomImage style={styles.AICInfoPopupBackground} contentFit={'contain'} source={getImage('aic_info_popup_background')} />
      <View style={styles.HeaderContainer}>
        <CustomImage
          contentFit={'contain'}
          source={getImage(isPowerUp ? 'aic_power_up_icon' : 'aic_member_icon')}
          style={[styles.InfoIcon, !isPowerUp && styles.AicInfoIcon]}
        />
        <CustomFastText style={styles.PowerUpHeader}>{title ? title : isPowerUp ? 'Power-Up' : 'ALL-IN CLUB'}</CustomFastText>
      </View>
      <View style={styles.PopUpContainer}>
        <CustomFastText style={styles.PowerUpDescription}>{message}</CustomFastText>
        {message2 ? <CustomFastText style={styles.PowerUpDescription}>{message2}</CustomFastText> : null}
      </View>
      {!isAicMember ? <AICJoinButton bottomSheetId='AllInClubInfoPopUp' /> : null}
    </View>
  )
})

export enum AICTagTypes {
  Emoji,
  Theme,
  Avatar
}

const AIC_TAGS = ['Emojis', 'Themes', 'Avatars']

interface IAICMemberTagProps {
  isAICMember: boolean
  type?: AICTagTypes
}

export const AICMemberTag: FC<IAICMemberTagProps> = memo(({ isAICMember, type = AICTagTypes.Emoji }): JSX.Element => {
  const store = useStores()

  const isThemeTag = type === AICTagTypes.Theme
  const isAvatarTag = type === AICTagTypes.Avatar
  const tagType: AICTagTypes = isThemeTag ? AICTagTypes.Theme : isAvatarTag ? AICTagTypes.Avatar : AICTagTypes.Emoji

  const handleAICInfoModal = (localType = AICTagTypes.Emoji): void => {
    const bottomSheetData = {
      id: 'AllInClubInfoPopUp',
      header: '',
      message: '',
      children: (
        <AllInClubInfoPopUp
          isPowerUp={false}
          isAicMember={isAICMember}
          title={`ALL-IN CLUB ${AIC_TAGS[localType]}`}
          message={`Become an ALL-IN Club member to use this exclusive ${String(AIC_TAGS[localType]).toLowerCase()}`}
        />
      ),
      snapPoints: [isAICMember ? 180 : 230],
      backgroundStyle: styles.BottomSheetBackgroundStyle,
      animationConfigs: { duration: 300 },
      containerStyle: styles.BottomSheetContainerStyle,
      handleComponent: null
    }
    store?.ToasterStore.showBottomSheetDialog(bottomSheetData)
  }

  return (
    <>
      {isAICMember
        ? (
          <CustomImage
            pointerEvents={'none'}
            source={getImage('aic_premium')}
            contentFit={'contain'}
            style={[styles.AICPremiumMemberIcon, isThemeTag && styles.ThemePremiumMemberIcon]}
          />
        )
        : (
          <CustomTouchableOpacity
            onPress={() => handleAICInfoModal(tagType)}
            activeOpacity={0.8}
            style={[styles.PremiumEmojiContainer, isThemeTag && styles.PremiumThemeContainer]}
          >
            <CustomImage
              source={getImage('aic_premium')}
              contentFit={'contain'}
              style={[styles.AICPremiumIcon, isThemeTag && styles.AICPremiumThemeIcon]}
            />
            <CustomImage
              source={getImage('aic_locked')}
              contentFit={'contain'}
              style={[styles.AICLockedIcon, isThemeTag && styles.ThemeLockedIcon, isAvatarTag && styles.AvatarLockedIcon]}
            />
          </CustomTouchableOpacity>
        )}
    </>
  )
})
