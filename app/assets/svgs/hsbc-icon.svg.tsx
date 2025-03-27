import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={41}
    height={21}
    fill="none"
    {...props}
  >
    <Path fill="#fff" d="M30.178 20.156H10.023V0h20.155v20.156Z" />
    <Path fill="#E71D1C" d="m0 10.078 10.078 10.078V0L0 10.078Z" />
    <Path fill="#E71D1C" d="M10.063 20.148h20.155L20.14 10.07 10.062 20.148Z" />
    <Path fill="#E71D1C" d="M20.138 10.078 30.216 0H10.061l10.077 10.078Z" />
    <Path fill="#E71D1C" d="M30.192.01v20.155L40.27 10.088 30.192.01Z" />
  </Svg>
)
export default SvgComponent
