import { Separator } from "@/components/ui/separator"

export default function NotFound() {
  return (
    <div className="flex min-h-svh justify-center items-center">
      <div className="flex h-6 items-center gap-4">
        <h1 className="text-3xl font-bold">404</h1>
        <Separator orientation="vertical" />
        <p className="text-muted-foreground">Страница не найдена</p>
      </div>
    </div>
  )
}
