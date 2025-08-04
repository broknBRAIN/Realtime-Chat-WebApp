import React from 'react'
import './mainContainer.css'

//icons
import { IconButton } from '@mui/material'; //makes the button clickable
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import SearchIcon from '@mui/icons-material/Search';
import ConvoItems from './ConvoItems';

const Sidebar = () => {
  return (
    <div className="sidebar-container">
        <div className="sb-header">
            {/* left side */}
            <div>
                <IconButton><AccountCircleIcon/></IconButton>
            </div>
            
            {/* right side */}
            <div>
                <IconButton><PersonAddAltIcon/></IconButton>
                <IconButton><GroupAddIcon/></IconButton>
                <IconButton><AddCircleOutlineIcon/></IconButton>
                <IconButton><DarkModeIcon/></IconButton>
            </div>
            
        </div>



        <div className="sb-search">
            <IconButton><SearchIcon/></IconButton>
            <input placeholder='search' className="search-box"/>
        </div>



        <div className="sb-conversation">
            <ConvoItems></ConvoItems>
        </div>
    </div>
    
  )
}

export default Sidebar
