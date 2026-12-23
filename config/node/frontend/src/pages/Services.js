import React from 'react';
import {Button} from "@mui/material";
import {Link} from 'react-router-dom'

function Services(props) {
    return (
        <div className={'services'}>
            <h1 className={'services__title'}>Services</h1>
            <div className={'services__buttons'}>
                <Button
                    className={'service__button'}
                    component={Link}
                    to ='/map'
                    variant='contained'
                    size='large'
                >
                    Mapa
                </Button>

                <Button
                    className={'service__button'}
                    component={Link}
                    to ='/listofitems'
                    variant='contained'
                    size='large'
                >
                    List of items
                </Button>

                <Button
                    className={'service__button'}
                    component={Link}
                    to ='/newuser'
                    variant='contained'
                    size='large'
                >
                    New user
                </Button>
                <Button
                className={'service__button'}
                component={Link}
                to="/weather"
                variant='contained'
                size='large'
            >
                Weather
            </Button>
            </div>
        </div>
    );
}

export default Services;