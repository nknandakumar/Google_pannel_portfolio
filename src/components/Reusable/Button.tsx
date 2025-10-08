import { Button as UIButton } from '../ui/button';

import { cn } from "@/lib/utils"
const Button = ({value, selected}: {value?: string, selected?: boolean}) => {
  return (
    <UIButton variant="ghost" className={cn(" rounded-full h-8 px-4 md:px-6 md:py-5 py-4  bg-[#3A3F50] hover:bg-secondary text-foreground text-[14px] leading-[18px]  ", selected && " bg-transparent border border-white/30 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] ")}>{value}</UIButton>
  )
}

export default Button