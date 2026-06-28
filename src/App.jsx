import React from 'react'
import Routes from './Pages/Routes'
import "./App.scss"
import "bootstrap/dist/js/bootstrap.bundle"
import ScreenLoader from './Components/Misc/screenLoader'
import { useAuth } from './Context/Auth'

const App = () => {
  const { isAppLoading } = useAuth();

  return (
    <>
      {isAppLoading ? (
        <ScreenLoader />
      ) : (
        <Routes />
      )}
    </>
  )
}

export default App