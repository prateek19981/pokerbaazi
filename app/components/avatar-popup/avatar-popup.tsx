import { getAvatarIcon } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { ACTIVE_AVATAR, HEADER_HEIGHT } from '@constants'
import { BottomSheetFlatList } from '@gorhom/bottom-sheet'
import { StoreRef, useStores } from '@models'
import { colors, darkColors, pokerTableLightColors } from '@theme'
import { observer } from 'mobx-react-lite'
import React, { FC, JSX, memo, useCallback, useMemo, useRef, useState } from 'react'
import { ActivityIndicator } from 'react-native'
import { Easing } from 'react-native-reanimated'
import { AICMemberTag, AICTagTypes } from '../aic-game'
import { CustomLinearGradient } from '../custom-linear-gradient'
import { CustomFastText, CustomImage, CustomTouchableOpacity, CustomView } from '../custom-native-components'
import { GradientText } from '../gradient-text'
import { Icon } from '../icon'
import { IconAvatar } from '../icon-avatar'
import { BottomSheetDialogProps } from '../toaster/component/bottom-sheet/bottom-sheet'
import { AVATAR_BASE_RADIUS, AVATAR_MARGIN, makeStyles } from './avatar-popup.styles'
import { FlatList } from 'react-native-gesture-handler'

const AVATAR_POPUP_ID = 'AVATAR_POPUP'

const getBottomSheetData = (isDark: boolean = true): BottomSheetDialogProps => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return {
    id: AVATAR_POPUP_ID,
    header: AVATAR_POPUP_ID,
    message: '',
    children: null,
    enableDynamicSizing: false,
    snapPoints: [Math.min(Device.screenHeight, 1000) - HEADER_HEIGHT - 40],
    handleIndicatorStyle: styles.BottomSheetHandleIndicatorStyle,
    backgroundStyle: styles.BottomSheetBackgroundStyle,
    animationConfigs: { duration: 350, overshootClamping: true, easing: Easing.linear },
    containerStyle: styles.BottomSheetContainerStyle,
    handleComponent: null
  } as BottomSheetDialogProps
}

type TAvatarListObject = {
  isAIC?: boolean
  type: 'DATA' | 'HEADER'
  categoryName: string
  categoryImageUrl: string
  avatars: ObjectTypeString
  avatarIds: number[]
}

interface FooterProps {
  disabled: boolean
  onChangePress: () => void
  isDark: boolean
  isLoading: boolean
}

const Footer = (props: FooterProps): JSX.Element => {
  const { disabled, onChangePress, isDark, isLoading = false } = props
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return (
    <CustomView style={styles.Footer}>
      <CustomTouchableOpacity
        disabled={isLoading || disabled}
        style={[styles.ButtonContainer, disabled ? styles.DisabledButtonContainer : {}]}
        onPress={onChangePress}
      >
        {isLoading
          ? (
            <ActivityIndicator size={'small'} color={colors.palette.white} />
          )
          : (
            <CustomFastText style={styles.ButtonText}>Change Avatar</CustomFastText>
          )}
      </CustomTouchableOpacity>
    </CustomView>
  )
}

const AvatarCategoryGradient = memo(({ isReverse, isDark, isAIC }: { isReverse: boolean; isDark: boolean; isAIC: boolean }): JSX.Element => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  const leftColor = isAIC ? colors.palette.grey5657T0 : colors.palette.grey5657T0
  const rightColor = isAIC ? colors.palette.goldenC8BB : colors.palette.greyBA1
  return (
    <CustomLinearGradient
      colors={isReverse ? [rightColor, leftColor] : [leftColor, rightColor]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.GradientLine}
    />
  )
})

const SelectedAvatarOverlay = memo(({ isDark }: { isDark: boolean }): JSX.Element => {
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  return (
    <CustomView style={styles.Overlay}>
      <CustomView style={styles.OverlayIconContainer}>
        <Icon name={'tick'} size={14} color={isDark ? colors.palette.black00 : colors.palette.white} />
      </CustomView>
    </CustomView>
  )
})

interface IAvatarComponentProps {
  currentSelectedAvatarId: number
  avatarId: number
  onAvatarPress: (avatarId: number) => void
  isDark: boolean
  isAicMember?: boolean
  isCategoryAIC?: boolean
}

const AvatarComponent: FC<IAvatarComponentProps> = (props) => {
  const { currentSelectedAvatarId, isAicMember, isCategoryAIC, avatarId, onAvatarPress, isDark = false } = props
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)
  const isSelected = currentSelectedAvatarId === avatarId

  const onPress = useCallback(() => {
    if (isCategoryAIC && !isAicMember) {
      return
    }
    onAvatarPress(avatarId)
  }, [avatarId, isAicMember, isCategoryAIC, onAvatarPress])

  return (
    <CustomTouchableOpacity onPress={onPress} style={styles.AvatarContainer}>
      <IconAvatar showRing={isSelected} style={styles.AvatarImage} icon={getAvatarIcon(avatarId)} />
      {isSelected ? <SelectedAvatarOverlay isDark={isDark} /> : null}
      {isCategoryAIC && <AICMemberTag isDark={isDark} type={AICTagTypes.Avatar} isAICMember={isAicMember ?? false} onPress={() => StoreRef.store?.ToasterStore.removeBottomSheetDialog(AVATAR_POPUP_ID)} />}
    </CustomTouchableOpacity>
  )
}

interface IAvatarRowProps {
  isDark: boolean
  currentSelectedAvatarId: number
  onAvatarPress: (avatarId: number) => void
  avatarCategory: TAvatarListObject
  isAicMember?: boolean
}

const AvatarRow: FC<IAvatarRowProps> = (props) => {
  const { isDark, onAvatarPress, currentSelectedAvatarId, avatarCategory, isAicMember } = props
  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  const scrollRef = useRef<FlatList>(null)

  const renderItem = useCallback(({ item, index }: { item: number; index: number }) => {

    const onPress = (avatarId: number): void => {
      onAvatarPress(avatarId)
      if (index > 2) {
        scrollRef.current?.scrollToOffset({ animated: true, offset: (index * (AVATAR_BASE_RADIUS + AVATAR_MARGIN)) })
      } else {
        scrollRef.current?.scrollToOffset({ animated: true, offset: 0 })
      }
    }

    return (
      <AvatarComponent
        avatarId={item}
        currentSelectedAvatarId={currentSelectedAvatarId}
        onAvatarPress={onPress}
        isDark={isDark}
        isAicMember={isAicMember}
        isCategoryAIC={avatarCategory.isAIC}
      />
    )
  }, [currentSelectedAvatarId, isAicMember, avatarCategory.isAIC, isDark, onAvatarPress])

  return (
    <>
      <FlatList
        ref={scrollRef}
        data={avatarCategory.avatarIds}
        renderItem={renderItem}
        style={styles.AvatarListContainer}
        contentContainerStyle={styles.AvatarListContentContainer}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      />
    </>
  )
}

interface IAvatarPopupProps {
  isDark?: boolean
  onAvatarChange?: (() => void) | undefined
}

const AvatarPopup = observer((props: IAvatarPopupProps) => {
  const { isDark = true, onAvatarChange = undefined } = props

  const styleColors = isDark ? darkColors : { ...colors, ...pokerTableLightColors }
  const styles = makeStyles(styleColors, isDark)

  const store = useStores()

  const { isUpdatingProfileDetails } = store.UserStore
  const [currentSelectedAvatarId, setCurrentSelectedAvatarId] = useState<number>(store.AuthStore.avatarId || 1)
  const disabledFooter = currentSelectedAvatarId === store.AuthStore.avatarId

  const transformedAvatarList: TAvatarListObject[] = useMemo(() => {
    const allAvatars = store.AppStaticConfigStore.allAvatars
    const isAicEnabledForTable = store.AppStaticConfigStore?.aicConfig?.table?.enabled || store.AppStaticConfigStore?.aicConfig?.isAicEnabled

    const list: TAvatarListObject[] = []
    Object.keys(allAvatars).forEach((key: string) => {
      if (allAvatars[key]?.showInAllAvatars) {
        if (allAvatars[key].isAIC && !isAicEnabledForTable) return

        list.push({
          type: 'HEADER',
          categoryName: key,
          avatarIds: allAvatars[key].avatarIds,
          avatars: allAvatars[key].avatars,
          categoryImageUrl: allAvatars[key].categoryImageUrl || '',
          isAIC: allAvatars[key].isAIC
        })
        list.push({
          type: 'DATA',
          categoryName: key,
          avatarIds: allAvatars[key].avatarIds,
          avatars: allAvatars[key].avatars,
          categoryImageUrl: allAvatars[key].categoryImageUrl || '',
          isAIC: allAvatars[key].isAIC
        })
      }
    })
    return list
  }, [])

  const renderItem = useCallback(({ item }: { item: TAvatarListObject }) => {
    if (item.type === 'HEADER') {
      const ViewComponent = item.isAIC ? CustomLinearGradient : CustomView
      return (
        <ViewComponent
          style={styles.SelectedCategoryContainer}
          colors={[colors.palette.golden392, colors.sideDrawerBackgroundColorV2]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        >
          <AvatarCategoryGradient isReverse={false} isDark={isDark} isAIC={item.isAIC === true} />
          <CustomView style={styles.CategoryNameContainer}>
            {
              item.categoryImageUrl
                ? (
                  <CustomImage source={{ uri: item.categoryImageUrl }} style={styles.CategoryImage} />
                )
                : null
            }
            {item.isAIC
              ? (
                <GradientText style={styles.CategoryName} gradientColors={['#B68E4A', '#FFD599', '#B68E4A']}>
                  <CustomFastText style={styles.CategoryName}>{String(item.categoryName || '').replace('_', ' ')}</CustomFastText>
                </GradientText>
              )
              : (
                <CustomFastText style={styles.CategoryName}>{String(item.categoryName || '').replace('_', ' ')}</CustomFastText>
              )
            }
          </CustomView>
          <AvatarCategoryGradient isReverse={true} isDark={isDark} isAIC={item.isAIC === true} />
        </ViewComponent>
      )
    }
    return (
      <AvatarRow
        isDark={isDark}
        currentSelectedAvatarId={currentSelectedAvatarId}
        onAvatarPress={setCurrentSelectedAvatarId}
        avatarCategory={item}
        isAicMember={store.AICStore.aicMemberData.aicActiveMember}
      />
    )
  }, [currentSelectedAvatarId, isDark, store.AICStore.aicMemberData.aicActiveMember])

  const onChangePress = useCallback(async () => {
    const isAvatarChanged = currentSelectedAvatarId !== store.AuthStore.avatarId

    if (isAvatarChanged) {
      await store.UserStore.updateProfileImageDetails({
        avatar_img: currentSelectedAvatarId,
        active_avatar: ACTIVE_AVATAR.INTERNAL,
        avatar_external_image: ''
      })
      onAvatarChange?.()
      StoreRef.store?.ToasterStore.removeBottomSheetDialog(AVATAR_POPUP_ID)
    }
  }, [currentSelectedAvatarId, onAvatarChange, store.AuthStore.avatarId])

  const ListHeaderComponent = () => {
    return <CustomView style={styles.ListHeaderContainer}>
    <CustomView style={styles.HeaderContainer}>
        <CustomFastText style={styles.StatsHeader}>{'Choose Your Avatar'}</CustomFastText>
      </CustomView>
      <IconAvatar
        showRing={true}
        style={styles.SelectedAvatar}
        icon={getAvatarIcon(currentSelectedAvatarId)}
        activeAvatar={ACTIVE_AVATAR.INTERNAL}
      />
    </CustomView>
  }

  return (
    <>
     <BottomSheetFlatList
        data={transformedAvatarList}
        renderItem={renderItem}
        style={styles.ListContainer}
        contentContainerStyle={styles.ListContentContainer}
        horizontal={false}
        scrollEnabled={true}
        stickyHeaderIndices={[0]}
        ListHeaderComponent={ListHeaderComponent}
        showsVerticalScrollIndicator={false}
      />
      <CustomView style={styles.ParentContainer}>
        <Footer isLoading={isUpdatingProfileDetails} disabled={disabledFooter} onChangePress={onChangePress} isDark={isDark} />
      </CustomView>
    </>

  )
})

export const onPressAvatarChange = (onAvatarChange: (() => void) | undefined = undefined, isDark: boolean = true): void => {
  const children = <AvatarPopup isDark={isDark} onAvatarChange={onAvatarChange} />
  const data: BottomSheetDialogProps = { children }
  const bottomSheetData = getBottomSheetData(isDark)
  StoreRef.store?.ToasterStore.showBottomSheetDialog({ ...bottomSheetData, ...data })
}
