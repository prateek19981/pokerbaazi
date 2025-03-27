import * as React from "react"
import Svg, { SvgProps, Circle, Path } from "react-native-svg"
const SvgComponent = (props: SvgProps) => (
  <Svg
    xmlns="http://www.w3.org/2000/svg"
    width={14}
    height={14}
    fill="none"
    {...props}
  >
    <Circle cx={7} cy={7} r={7} fill="#FFBF51" />
    <Path fill="#F7950B" d="M7 0v7l4.95-4.95A6.978 6.978 0 0 0 7 0Z" />
    <Path
      fill="#FBB33E"
      d="M7 1.198V7l4.112-4.112C9.882 1.748 8.137 1.31 7 1.198Z"
    />
    <Path fill="#F7950B" d="M14 7H7l4.95 4.95A6.978 6.978 0 0 0 14 7Z" />
    <Path
      fill="#FBB33E"
      d="M12.832 7.001H7.03l4.113 4.112c1.139-1.23 1.577-2.975 1.689-4.112Z"
    />
    <Path fill="#F7950B" d="M7 14V7l-4.95 4.95A6.978 6.978 0 0 0 7 14Z" />
    <Path
      fill="#FBB33E"
      d="M7 12.833V7.031l-4.083 4.052c1.23 1.14 2.946 1.638 4.083 1.75Z"
    />
    <Path fill="#F7950B" d="M0 7h7L2.05 2.05A6.978 6.978 0 0 0 0 7Z" />
    <Path
      fill="#FBB33E"
      d="M1.197 7.001h5.802L2.947 2.918C1.807 4.148 1.309 5.864 1.197 7Z"
    />
    <Circle
      cx={7}
      cy={7}
      r={4.667}
      fill="#FFBF51"
      stroke="#BE7F0C"
      strokeWidth={0.35}
    />
    <Circle cx={7} cy={7} r={5.833} stroke="#FFE06E" strokeWidth={0.35} />
  </Svg>
)
export default SvgComponent
