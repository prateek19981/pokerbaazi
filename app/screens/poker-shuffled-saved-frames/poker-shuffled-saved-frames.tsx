import React, { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { CustomFlatList, CustomImage, CustomFastText, CustomView, CustomTouchableOpacity, Icon, ScreenHeader } from '@components'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { styles } from './poker-shuffled-saved-frames.styles'
import { debounce, generateBranchObjectLink } from '@utils'
import RNShare, { ShareOptions } from 'react-native-share'
import { BackHandler, NativeEventSubscription } from 'react-native'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface Frame { key: string; sourceUri: string; isSelected: boolean }
interface RenderItem { item: Frame; index: number }

export const PokerShuffledSavedFrames: React.FC<{route: {params: { fromShuffled?: boolean }}}> = observer((props) => {

  const fromShuffled  = Boolean(props.route?.params?.fromShuffled)

  const store = useStores()
  const navigation = useNavigation()
  const { savedFrames, getBase64ForSelectedFrames } = store.PokerShuffledStore
  const [frames, setFrames] = useState<Frame[]>([])
  const isAnyFrameSelected = frames.some(item => item.isSelected)
  const hardwareBackListener = useRef<NativeEventSubscription|null>(null)
  const branchLinkRef = useRef('')

  const getBranchData = async (): Promise<void> => {
    if (!branchLinkRef.current) {
      const branchLinkData = await generateBranchObjectLink(
        'PokerBaazi Shuffled \'24',
        'PokerBaazi Shuffled \'24',
        { },
        translate('shuffled.branchShareReferFeature'),
        translate('shuffled.branchShareReferGenericChannel'),
        translate('shuffled.branchShareReferCampaign'),
        translate('shuffled.branchShareReferDesktopUrl')
      )
      if (branchLinkData.url) {
        branchLinkRef.current = branchLinkData.url
      }
    }
  }
  const onPressFrame = (frame: Frame, updateSelectionFlag: boolean): void => {
    setFrames(prevFrames => prevFrames.map(item => ({
      key: item.key,
      sourceUri: item.sourceUri,
      isSelected: (item.key === frame.key) ? updateSelectionFlag : item.isSelected
    })))
  }

  const renderItem = useCallback(({ item }: RenderItem ) => (
    <CustomView style={styles.FrameContainer}>
      <CustomTouchableOpacity style={ styles.PressableFrameContainer } onPress={() => onPressFrame(item, !item.isSelected)} >
        <CustomImage source={{ uri: item.sourceUri }} style={styles.FrameStyle} />
      </CustomTouchableOpacity>
      {
        item.isSelected
          ? <CustomView pointerEvents='box-none' style={styles.FrameSelected}>
            <Icon name="tick-icon" size={24} color={colors.palette.white} />
          </CustomView>
          : <CustomView pointerEvents='box-none' style={styles.FrameNotSelected} />
      }
    </CustomView>
  ), [])

  const handleShareStories = async (): Promise<void> => {
    const base64Data: string[] = await getBase64ForSelectedFrames(frames)

    if (base64Data.length) {
      await getBranchData()
      const options: ShareOptions = {
        title: 'PokerBaazi Shuffled \'24',
        urls: base64Data,
        type: 'image/jpeg',
        failOnCancel: false
      }
      try {
        const result = await RNShare.open(options)
        if (result.success) {
          // some event maybe.
          trackEventCleverTap(TRACK_EVENTS.SHUFFLED_STORY_SHARE, store.AuthStore, {mode: 'multiple_share', source: 'PokerShuffledSavedFrames'})
        }
        if (result.dismissedAction){
          // dismissed share
        }
      } catch (e) {
        console.log('[shuffled]: Error in sharing', e)
      } finally {
        //finaly
      }
    }
  }

  const onSharePress = (): void => {
    debounce(handleShareStories, 500)()
  }

  const onBackToStories = (): void => {
    if (fromShuffled) {
      navigation.goBack()
      navigation.navigate('PokerShuffled')
    } else {
      navigation.goBack()
    }
  }

  useEffect(() => {
    const allFrames: Frame[] = []
    const defaultSelectedKeys: string[] = []
    for (const frameKey of Object.keys(savedFrames)) {
      allFrames.push({ key: frameKey, sourceUri: savedFrames[frameKey]?.devicePath, isSelected: true})
      defaultSelectedKeys.push(frameKey)
    }
    setFrames(allFrames)
  }, [])

  useEffect(() => {
    if (fromShuffled) {
      hardwareBackListener.current = BackHandler.addEventListener('hardwareBackPress', () => {
        onBackToStories()
        return true
      })
    } else {
      hardwareBackListener.current?.remove()
    }
    return (): void => {
      hardwareBackListener.current?.remove()
    }
  }, [fromShuffled])

  return (
    <CustomView style={styles.Container}>
      <ScreenHeader onBackButtonPress={onBackToStories} title={translate('shuffled.savedFramesTitle')} containerStyle={styles.HeaderContainer} />
      <CustomView style={styles.FlexContainer}>
        <CustomFlatList
          columnWrapperStyle={styles.ColumnWrapper}
          contentContainerStyle={styles.ContentContainer}
          numColumns={2}
          style={styles.FlatList}
          data={frames}
          keyExtractor={(item) => item.key}
          renderItem={renderItem}
          scrollEventThrottle={16.67}
        />
        <CustomView style={styles.BottomButtonContainer}>
          <CustomTouchableOpacity activeOpacity={0.8} onPress={onBackToStories} style={ styles.BackButtonContainer} >
            <CustomFastText numberOfLines={1} style={styles.GoBackStyle}>{translate('shuffled.backToStories')}</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity
            activeOpacity={0.8}
            disabled={!isAnyFrameSelected}
            onPress={onSharePress}
            style={isAnyFrameSelected ? styles.ShareButtonContainer : styles.ShareButtonContainerDisabled}
          >
            <CustomFastText numberOfLines={1} style={isAnyFrameSelected ?  styles.ShareStyle : styles.ShareStyleDisabled}>
              {translate('shuffled.shareStories')}
            </CustomFastText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </CustomView>
  )
})
