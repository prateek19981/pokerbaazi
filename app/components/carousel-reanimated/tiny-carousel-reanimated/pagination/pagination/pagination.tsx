import { StyleProp, View, ViewStyle } from 'react-native'
import React, { useMemo } from 'react'
import { PaginationItem } from '../pagination-item/pagination-item'
import { useTheme } from '@theme'
import { makeStyles } from './pagination.styles'

export interface PaginationProps {
  length: number;
  style?: StyleProp<ViewStyle>;
  progressValue?: any;
  inactiveColor?: string;
  activeColor?: string;
  dotSize?: number;
  inactiveScaleSize?: number;
  activeScaleSize?: number;
  dotStyle?: StyleProp<ViewStyle>;
  inactiveOpacity?: number;
  activeOpacity?: number;
  activeIndex?: number;
}

export const Pagination: React.FunctionComponent<PaginationProps> = (props) => {
  const {
    length,
    style,
    progressValue,
    inactiveColor = '#707070',
    activeColor = '#707070',
    dotSize = 6,
    inactiveScaleSize = 0.8,
    activeScaleSize = 1,
    dotStyle,
    inactiveOpacity = 0.5,
    activeOpacity = 1,
    activeIndex,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const dataLength = useMemo(() => [...Array(length).keys()], [length])

  const renderItem = (item:any, index:number) => {
    return (
      <PaginationItem
        animValue={progressValue}
        index={index}
        key={index}
        length={length}
        inactiveColor={inactiveColor}
        activeColor={activeColor}
        dotStyle={dotStyle}
        dotSize={dotSize}
        inactiveScaleSize={inactiveScaleSize}
        activeScaleSize={activeScaleSize}
        inactiveOpacity={inactiveOpacity}
        activeOpacity={activeOpacity}
        activeIndex={activeIndex}
      />
    )
  }

  return (
    <View pointerEvents={'box-none'} style={[styles.WrapDot, style]}>
      {dataLength.map(renderItem)}
    </View>
  )
}

export default Pagination
