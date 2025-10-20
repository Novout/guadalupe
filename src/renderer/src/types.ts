export type Awaitable<T = void> = Promise<T> | T
export type Maybe<T> = T | undefined | null

export interface ListItem {
  id: string
  name: string
  date: string
  value: string
}
export interface Data {
  total: string
  list: ListItem[]
}
