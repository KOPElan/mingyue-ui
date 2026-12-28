import type { InjectionKey, Ref } from 'vue'

export type MyFormErrors = Record<string, string>
export const formErrors: InjectionKey<Readonly<Ref<MyFormErrors>>> = Symbol('MyForm.errors')
