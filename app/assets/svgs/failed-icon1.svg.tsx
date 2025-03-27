import * as React from "react"
import Svg, {
  SvgProps,
  Circle,
  Path,
  Defs,
  LinearGradient,
  Stop,
} from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={60}
    height={60}
    fill="none"
    {...props}
  >
    <Circle cx={30} cy={30} r={30} fill="url(#a)" opacity={0.3} />
    <Circle cx={30} cy={30} r={24} fill="#D53649" />
    <Path
      fill="#fff"
      stroke="#fff"
      d="m22.762 36.394.462-.191.233.35-.353.352a1.576 1.576 0 0 0 2.228 0l4.922-4.921 4.921 4.921a1.576 1.576 0 0 0 2.228-2.228l-4.921-4.921 4.921-4.922a1.581 1.581 0 0 0 0-2.217l-.353.353.354-.353a1.574 1.574 0 0 0-2.229 0l-4.92 4.91-4.923-4.92a1.576 1.576 0 1 0-2.228 2.227l4.922 4.922-4.922 4.921.354.354-.354-.354a1.576 1.576 0 0 0-.341 1.717Z"
    />
    <Defs>
      <LinearGradient
        id="a"
        x1={0}
        x2={59.76}
        y1={30}
        y2={30}
        gradientUnits="userSpaceOnUse"
      >
        <Stop stopColor="#F48E62" />
        <Stop offset={1} stopColor="#E10103" />
      </LinearGradient>
    </Defs>
  </Svg>
)
export default SvgComponent
