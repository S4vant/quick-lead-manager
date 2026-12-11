import { User } from "@/types/user"

export type Operator = Omit<User, "role">
