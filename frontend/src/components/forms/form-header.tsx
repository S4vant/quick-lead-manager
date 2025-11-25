interface FormHeaderProps {
  title: string
  subtitle: string
}

export function FormHeader({ title, subtitle }: FormHeaderProps) {
  return (
    <div className="text-center flex flex-col gap-1">
      <h1 className="font-bold text-xl">{title}</h1>
      <p className="text-sm text-muted-foreground">{subtitle}</p>
    </div>
  )
}
