import * as React from 'react'
import Svg, { SvgProps, Path } from 'react-native-svg'
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <Path fill="#D53649" d="M6 9 2.536 3h6.928L6 9Z" />
  </Svg>
)
export default SvgComponent
