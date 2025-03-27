import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    fill="none"
    {...props}
  >
    <Path
      fill="#041B67"
      d="M5.523 12.404a5.155 5.155 0 1 0 .931-6.13h2.12a.735.735 0 0 1 0 1.47H4.899c-.01 0-.02-.005-.03-.005l-.006-.001a.732.732 0 0 1-.7-.729V3.332a.735.735 0 1 1 1.471 0v1.71a6.607 6.607 0 1 1-1.404 8.06.735.735 0 1 1 1.294-.698Z"
    />
  </Svg>
)
export default SvgComponent
