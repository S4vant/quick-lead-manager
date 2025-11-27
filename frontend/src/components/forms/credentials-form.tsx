import { usePasswordToggle } from "@/hooks/use-password-toggle"
import { CredentialsData, credentialsSchema } from "@/validation/auth"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Eye, EyeClosed } from "lucide-react"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"
import { Button } from "@/components/ui/button"

interface CredentialsFormProps {
  buttonTitle: string
  onSubmit: (data: CredentialsData) => void
}

export function CredentialsForm({
  onSubmit,
  buttonTitle,
}: CredentialsFormProps) {
  const form = useForm<CredentialsData>({
    resolver: zodResolver(credentialsSchema),
    defaultValues: { email: "", password: "" },
  })

  const { hidden, toggle } = usePasswordToggle()

  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Электронная почта</FormLabel>
              <FormControl>
                <Input placeholder="example@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Пароль</FormLabel>
              <FormControl>
                <InputGroup>
                  <InputGroupInput
                    {...field}
                    placeholder="******"
                    type={hidden ? "password" : "text"}
                  />
                  <InputGroupButton onClick={toggle}>
                    {hidden ? <EyeClosed /> : <Eye />}
                  </InputGroupButton>
                </InputGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">{buttonTitle}</Button>

        <div className="text-center text-sm text-muted-foreground">
          Нет аккаунта?{" "}
          <Link href={ROUTES.REGISTER} className="underline">
            Зарегистрироваться
          </Link>
        </div>
      </form>
    </Form>
  )
}
