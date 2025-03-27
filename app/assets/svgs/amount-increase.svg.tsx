import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={12}
    height={12}
    fill="none"
    {...props}
  >
    <Path fill="#0F5845" d="m6 3 3.464 6H2.536L6 3Z" />
  </Svg>
)
export default SvgComponent
