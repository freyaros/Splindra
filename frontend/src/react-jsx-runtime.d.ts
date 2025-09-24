// Temporary shim to satisfy editors if node_modules is not installed yet
declare module 'react/jsx-runtime' {
  export * from 'react'
  const _default: any
  export default _default
}

 