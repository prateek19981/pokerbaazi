import { getImage } from '@assets'
import { CustomImage, CustomTouchableOpacity } from '@components'
import React, { ForwardedRef, forwardRef, memo, useImperativeHandle, useState } from 'react'
import { styles } from './splash-placeholder.styles.ts'

export interface ISplashPlaceholderRef {
  setIsVisible: (value: boolean) => void
}

interface ISplashPlaceholderProps {
  handleSplashStatsOpen: () => void
}

const SplashPlaceholderComponent = forwardRef((props: ISplashPlaceholderProps, ref: ForwardedRef<ISplashPlaceholderRef>) => {

  const { handleSplashStatsOpen } = props

  const [isVisible, setIsVisible] = useState<boolean>(true)

  useImperativeHandle(ref, () => ({ setIsVisible }))

  if (!isVisible) {
    return null
  }

  return (
    <CustomTouchableOpacity style={styles.SplashPotIconContainer} onPress={handleSplashStatsOpen}>
      <CustomImage contentFit="cover" source={getImage('splash_icon')} style={styles.SplashPotIcon} />
    </CustomTouchableOpacity>
  )
})

export const SplashPlaceholder = memo(SplashPlaceholderComponent)
