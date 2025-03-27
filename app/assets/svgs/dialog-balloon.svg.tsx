import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={44}
    height={27}
    fill="none"
    {...props}
  >
    <Path
      fill="#385682"
      fillRule="evenodd"
      d="M21.676 25.8a1 1 0 0 0 1.648 0L28 19h6.5a9.5 9.5 0 0 0 0-19h-25a9.5 9.5 0 1 0 0 19H17l2.75 4 1.926 2.8Z"
      clipRule="evenodd"
    />
  </Svg>
)
export default SvgComponent
