import {  RouterProvider } from "react-router";
import { router } from '@/routes'
// import Preview from '@/Preview'


function App() {
  // return <HomePage />
  // return <Preview />
  return (
      <RouterProvider router={router} />

  )

  

  
}

export default App
