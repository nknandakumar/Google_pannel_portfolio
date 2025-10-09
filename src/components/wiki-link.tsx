import { Globe } from "lucide-react"

export function WikiLink({linkName, link, name, description,logo,image}: {linkName: string, link: string, name: string, description: string, logo: string, image: string}) {
  return (
    <div className="my- py-4 rounded-lg  cursor-pointer flex  gap-2 items-start">
      <div className="flex flex-col gap-2">
      <a href={link} target="_blank" rel="noopener noreferrer" className="flex gap-2">
          <img src={logo} alt="Git hub Logo" className="w-10 h-10 rounded-full" />
        <div>
          <p className="font-semibold text-foreground">{linkName}</p>
          <p className="text-sm text-muted-foreground">{link}</p>
        </div>
        </a>
        <div className="flex flex-col gap-1">
        <a href={link} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#97C0FB] text-[20px] leading-[26px] hover:underline ">{name}</a>
        <div className=" text-sm text-muted-foreground">
          {description}
        </div>
        </div>
      </div>
        <img src={image} alt="Git hub Logo" className="w-28 h-28 rounded-2xl" />
    </div>
  )
}
