import React from 'react'
import Sidebar from "./Sidebar"
import WorkArea from "./WorkArea"
import './mainContainer.css'

const MainContainer = () => {
  return (
    <div className="main-container">
      <Sidebar />
      <WorkArea />
    </div>
  )
}

export default MainContainer
