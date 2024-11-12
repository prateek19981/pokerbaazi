import React, { forwardRef, memo, Ref, useImperativeHandle, useRef, useState } from 'react'
import { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { CustomImageProps, ICustomImageSource, ReanimatedCustomImage } from '@components'
import { styles } from './custom-image-xfade.styles'

export interface ICustomImageXFadeProps extends CustomImageProps {
  source: ICustomImageSource
}

export interface ICustomImageXFadeRef {
  setSource: (source: ICustomImageSource, animationDuration?: number) => void
}

const CustomImageXFadeComponent = forwardRef((props: ICustomImageXFadeProps, ref: Ref<ICustomImageXFadeRef>) => {
  const { source, style, ...rest } = props

  const [currentSource, setCurrentSource] = useState<ICustomImageSource>(source)
  const [newSource, setNewSource] = useState<ICustomImageSource | null>(null)
  const isLoaded = useRef<boolean>(false)
  const animationDuration = useRef<number>(0)
  const currentSourceRef = useRef<string>(source.uri)

  const opacity = useSharedValue<number>(0)

  const setSource = (source: ICustomImageSource, duration = 1000) => {
    if (currentSourceRef.current !== source.uri) {
      currentSourceRef.current = source.uri
      if (duration) {
        isLoaded.current = false
        animationDuration.current = duration
        if (currentSource.uri !== source.uri || newSource?.uri !== source.uri) {
          setNewSource(source)
        }
      } else {
        setCurrentSource(source)
      }
    }
  }

  const reset = () => {
    opacity.value = 0
    newSource && setCurrentSource(newSource)
    setTimeout(() => {
      setNewSource(null)
    }, 250)
  }

  const handleNewImageLoad = () => {
    if (!isLoaded.current) {
      isLoaded.current = true
      opacity.value = 0
      opacity.value = withTiming(1, { duration: animationDuration.current }, (finished) => {
        if (finished) {
          runOnJS(reset)()
        }
      })
    }
  }

  const newImageAnimatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }))

  const currentImageAnimatedStyle = useAnimatedStyle(() => ({ opacity: 1 - opacity.value }))

  useImperativeHandle(ref, () => ({
    setSource
  }))

  return (
    <>
      <ReanimatedCustomImage style={[style, currentImageAnimatedStyle]} source={currentSource} {...rest} />
      {newSource ? (
        <ReanimatedCustomImage
          style={[styles.NewXFadeImage, style, newImageAnimatedStyle]}
          source={newSource}
          onLoadEnd={handleNewImageLoad}
          {...rest}
        />
      ) : null}
    </>
  )
})

export const CustomImageXFade = memo(CustomImageXFadeComponent)
