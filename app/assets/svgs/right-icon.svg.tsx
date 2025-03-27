import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'

const ArrowIcon = (props: SvgProps) => (
  <Svg width={8} height={14} viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <Path
      d="M1 13L7 7L1 1"
      stroke="#A6A7A9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
)

export default ArrowIcon
