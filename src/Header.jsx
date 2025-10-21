import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { FaBookOpen } from "react-icons/fa";
// TOOTIP
import Tooltip from '@mui/material/Tooltip';
import { Link } from 'react-router-dom';

function Header({ insideHome }) {
    const about = "Coursera is a leading online learning platform that partners with top universities and organizations to offer world-class courses, certificates, and degree programs. Designed for learners everywhere, Coursera provides flexible, affordable, and accessible education that helps individuals build new skills, advance their careers, and achieve their goals — all from the comfort of their own home."

    return (
        <div>

            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" sx={{ backgroundColor: '#c3117cff' }}>
                    <Toolbar>
                        <IconButton
                            size="large"
                            edge="start"
                            color="inherit"
                            aria-label="menu"
                            sx={{ mr: 2 }}
                        >
                            <FaBookOpen className='ms-5' />
                        </IconButton>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontFamily: "Playfair Display", fontWeight: "bold" }}>
                            Coursera
                        </Typography>
                        <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', gap: 2 }}>
                            <Link to={"/"}>
                                <Button color="inherit" className='text-light' sx={{ fontFamily: "Playfair Display" }}>Home</Button>
                            </Link>
                            {
                                
                                    insideHome &&
                                    <>
                                    <Link to={"/Cousre"}>
                                        <Button color="inherit" className='text-light' sx={{ fontFamily: "Playfair Display" }}>Courses</Button>
                                    </Link>

                                    
                                    </>
                                

                            }
                            <Link to={"/Add"}>
                                <Button color="inherit" className='text-light' sx={{ fontFamily: "Playfair Display" }}>Add Courses</Button>
                            </Link>


                        </Box>
                        <Tooltip title={about}>
                            <Button color="inherit" sx={{ fontfamily: "Playfair Display" }}>ABOUT</Button>
                        </Tooltip>

                    </Toolbar>
                </AppBar>
            </Box>
        </div>
    )
}

export default Header
