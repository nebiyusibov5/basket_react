import { Outlet } from "react-router-dom"
import NavBar from "./NavBar"

function MainLayout() {
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
    </div>
  )
}

export default MainLayout
