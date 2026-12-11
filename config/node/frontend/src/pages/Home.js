import React from 'react';
import {Button} from '@mui/material'
import {Link} from 'react-router-dom'
import './Home.css'

function Home(){
    return (
        <div className="home">
            <h1>Geoportal</h1>
            <h2>Geoportal tematyczny poświecony tematyce geograficznej</h2>
            <Button
                component ={Link}
                to="/services"
            >
                START
            </Button>

        </div>
    )
}

export default Home;