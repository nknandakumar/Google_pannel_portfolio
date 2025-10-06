import { Globe } from "lucide-react"

export function WikiLink() {
  return (
    <div className="my-8 p-4 rounded-lg bg-card/50 flex gap-4 items-start">
      <div className="bg-secondary p-2 rounded-full mt-1">
        <Globe className="w-5 h-5 text-muted-foreground" />
      </div>
      <div>
        <p className="font-semibold text-foreground">Portfolio</p>
        <p className="text-sm text-muted-foreground">nandakumar.dev</p>
        <div className="mt-4 text-sm text-muted-foreground">
        Sir Nanda Kumar M is an Indian Full-stack developer. Known for his Hollywood blockbusters with structurally complex...
        </div>
      </div>
    </div>
  )
}
