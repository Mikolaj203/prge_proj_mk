import React from 'react';
import {Button, Typography} from '@mui/material'
import {Link} from 'react-router-dom'
import './Home.css'

function Home(){
    return (
        <div className="home">
            <h1 className='home__title'>GEOPORTAL</h1>
            <Typography className='home__subtitle'>
                Geoportal tematyczny poświęcony danym przestrzennym
            </Typography>
            <Button
                className='home__button'
                component ={Link}
                to="/services"
                variant='contained'
                size = 'large'
            >
                START
            </Button>

        </div>
    )
}

export default Home;