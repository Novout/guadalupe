import { Maybe } from '@/types'
import { destr } from 'destr'

export const useIPC = () => {
  const { ipcRenderer } = window.require('electron')

  const data = () => {
    const get = async (key: string): Promise<Maybe<Record<string, any> | string> | undefined> => {
      const data = await ipcRenderer.invoke('store-get', key)

      return destr(data)
    }

    const set = async (key: string, value: string | Record<string, any>) => {
      await ipcRenderer.invoke('store-set', key, JSON.stringify(value))
    }

    const remove = async (key: string) => {
      await ipcRenderer.invoke('store-delete', key)
    }

    return { get, set, remove }
  }

  return { data }
}
