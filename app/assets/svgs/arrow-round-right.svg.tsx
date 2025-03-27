import * as React from "react"
import Svg, { SvgProps, Circle, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <Circle
      cx={8}
      cy={8}
      r={7.75}
      fill="#fff"
      stroke="#041B67"
      strokeWidth={0.5}
    />
    <Path
      stroke="#041B67"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m7 11 3-3-3-3"
    />
  </Svg>
)
export default SvgComponent
