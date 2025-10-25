export type Awaitable<T = void> = Promise<T> | T
export type Maybe<T> = T | undefined | null

export interface ListItem {
  id: string
  name: string
  date: string
  type: '+' | '-'
  value: number
}
export interface Data {
  total: number
  list: ListItem[]
}
