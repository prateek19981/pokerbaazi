import React from 'react'
import { DimensionValue, View, ViewStyle } from 'react-native'
import { CustomView } from '../custom-native-components'
import { styles } from './skeleton-loader.styles'
interface SkeletonProps {
  width?: DimensionValue
  height?: DimensionValue
  marginHorizontal?: DimensionValue
  marginVertical?: DimensionValue
  style?: ViewStyle
  borderRadius?: number
  children?: React.ReactNode
}

const Skeleton = ({ width, height, style, marginHorizontal, marginVertical, borderRadius, children }: SkeletonProps): React.JSX.Element => (
  <CustomView style={[styles.skeleton, { width, height, marginHorizontal, marginVertical, borderRadius }, style]}>{children}</CustomView>
)

interface SkeletonContainerProps {
  flex?: number
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline'
  paddingHorizontal?: DimensionValue
  paddingVertical?: DimensionValue
  gap?: number
  style?: ViewStyle
  children: React.ReactNode
}

const SkeletonContainer = ({
  flex = 1,
  flexDirection = 'column',
  justifyContent,
  alignItems,
  paddingHorizontal,
  paddingVertical,
  style,
  children,
  gap
}: SkeletonContainerProps): React.JSX.Element => (
  <View style={[styles.container, { flex, flexDirection, justifyContent, alignItems, paddingHorizontal, paddingVertical, gap }, style]}>
    {children}
  </View>
)

export { Skeleton, SkeletonContainer }
