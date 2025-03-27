import * as React from "react"
import Svg, { SvgProps, Circle, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <Circle cx={16} cy={15.948} r={15} />
    <Circle cx={16} cy={15.948} r={11} />
    <Path d="M28.004 20.948a13.045 13.045 0 0 1-4.504 5.62M12.5 3.424a13.029 13.029 0 0 0-8.873 8.524M13 12.948c0-1 .6-3 3-3 1 0 3 .6 3 3 0 .5-.3 1.65-1.5 2.25-1.5.75-2.25 1.35-2.25 3.75" />
    <Circle cx={15.25} cy={21.573} r={1.125} fill="#041B67" />
  </Svg>
)
export default SvgComponent
