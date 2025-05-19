import { getAvatarIcon, getEmojiImage, getImage } from '@assets'
import { BottomSheetScrollView } from '@gorhom/bottom-sheet'
import { StoreRef } from '@models'
import { colors, darkColors, pokerTableLightColors, useTheme } from '@theme'
import React, { FC, JSX, memo } from 'react'
import { View } from 'react-native'
import { AICJoinButton } from '../../aic-join-button'
import { CustomFastText, CustomImage, CustomTouchableOpacity } from '../../custom-native-components'
import { IconAvatar } from '../../icon-avatar'
import { BottomSheetDialogProps } from '../../toaster'
import { aicGameComponentMakeStyles as makeStyles } from './aic-game-components.styles'

export const AllInClubMembershipBenefits = (): JSX.Element => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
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
            <IconAvatar icon={getAvatarIcon(2001)} style={styles.ExperienceAvatar} />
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
}

interface IAllInClubInfoPopUpProps {
  isPowerUp: boolean
  title?: string
  message: string
  message2?: string
  isAicMember: boolean
  onPress?: () => void
  isDark: boolean
}

export const AIC_INFO_POPUP_ID: string = 'AIC_INFO_POPUP'

export const AllInClubInfoPopUp: FC<IAllInClubInfoPopUpProps> = memo((props) => {
  const { isPowerUp = false, title = '', message = '', message2 = '', isAicMember, onPress, isDark = true } = props

  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  return (
    <BottomSheetScrollView style={styles.ParentContainer} contentContainerStyle={styles.ParentContentContainer}>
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
      {!isAicMember ? <AICJoinButton onPress={onPress} bottomSheetId={AIC_INFO_POPUP_ID} /> : null}
    </BottomSheetScrollView>
  )
})

const getBottomSheetData = (isDark: boolean = true): BottomSheetDialogProps => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return {
    id: AIC_INFO_POPUP_ID,
    header: '',
    message: '',
    children: null,
    enableDynamicSizing: true,
    snapPoints: [],
    backgroundStyle: styles.BottomSheetBackgroundStyle,
    animationConfigs: { duration: 300 },
    containerStyle: styles.BottomSheetContainerStyle,
    handleComponent: null
  } as BottomSheetDialogProps
}

export const onPressAICGameInfo = (isDark: boolean, isPowerUp: boolean, isAicMember: boolean, title: string, message: string, message2: string, onPress?: (() => void) | undefined): void => {
  const children = (
    <AllInClubInfoPopUp
      onPress={onPress}
      isDark={isDark}
      isPowerUp={isPowerUp}
      isAicMember={isAicMember}
      title={title}
      message={message}
      message2={message2}
    />
  )
  const data: BottomSheetDialogProps = { children }
  const bottomSheetData = getBottomSheetData(isDark)
  StoreRef.store?.ToasterStore.showBottomSheetDialog({ ...bottomSheetData, ...data })
}

export enum AICTagTypes {
  Emoji,
  Theme,
  Avatar,
  Throwable
}

const AIC_TAGS = ['Emojis', 'Themes', 'Avatars', 'Throwables']

interface IAICMemberTagProps {
  isAICMember: boolean
  type?: AICTagTypes
  isDark?: boolean
  onPress?: () => void
}

export const AICMemberTag: FC<IAICMemberTagProps> = memo(({ isAICMember, type = AICTagTypes.Emoji, isDark = true, onPress = undefined }): JSX.Element => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  const isThemeTag = type === AICTagTypes.Theme
  const isAvatarTag = type === AICTagTypes.Avatar
  const isThrowableTag = type === AICTagTypes.Throwable
  const tagType: AICTagTypes = isThemeTag ? AICTagTypes.Theme : isAvatarTag ? AICTagTypes.Avatar : isThrowableTag ? AICTagTypes.Throwable : AICTagTypes.Emoji

  const handleAICInfoModal = (localType = AICTagTypes.Emoji): void => {
    const title = `ALL-IN CLUB ${AIC_TAGS[localType]}`
    const message = `Become an ALL-IN Club member to use this exclusive ${String(AIC_TAGS[localType]).toLowerCase().slice(0, -1)}`
    onPressAICGameInfo(isDark, false, isAICMember, title, message, '', onPress)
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
