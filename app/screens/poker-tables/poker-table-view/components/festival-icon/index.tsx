import React, { JSX } from 'react'
import { CustomImage } from '@components'
import { ImageStyle, StyleSheet } from 'react-native'
import { useStores } from '@models'

const styles = StyleSheet.create({

  FestivalIcon: {
    position: 'absolute',
    width: 22,
    height: 19,
    top: -2,
    right: -1
  } as ImageStyle,

  TabFestivalIcon: {
    width: 72,
    height: 13
  } as ImageStyle

})

interface FestivalIconProps {
  isTab?: boolean
}

export const FestivalIcon = ({ isTab }: FestivalIconProps): JSX.Element => {
  const store = useStores()

  const { tabIcon, icon } = store.AppStaticConfigStore?.festivitiesConfig ?? {}

  const uri = isTab ? tabIcon : icon

  return (
    <CustomImage
      source={{ uri }}
      style={[styles.FestivalIcon, isTab && styles.TabFestivalIcon]}
      contentFit={'contain'}
    />
  )
}
