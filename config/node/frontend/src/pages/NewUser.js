import React, {useState} from 'react';
import {Container, Paper, Box, TextField, Button} from '@mui/material';


function NewUser() {
    const [userName, setUserName] = useState('')
    const [userLocation, setUserLocation] = useState('')
    const [userPosts, setUserPosts] = useState('')

    const handleSubmit = async (e) => {
        console.log('klinales w formularz')
        e.preventDefault()
        //console.log(userName, userLocation, userPosts)
        try {
            const response = await fetch('http://localhost:10004/app/insert_user',
                {
                    method:'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: userName,
                        location: userLocation,
                        posts: userPosts
                    })
                },
            )
        } catch (error) {
            console.log(error)
        }

    }
    return (
        <div className='new_user'>
            <Container>
                <Paper elevation={3} sx={{p:4}}>
                    <Box
                        component='form'
                        onSubmit={handleSubmit}
                    >

                        <TextField
                            label='Imie'
                            variant='outlined'
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                        />

                        <TextField
                            label='location'
                            variant='outlined'
                            value={userLocation}
                            onChange={(e) => setUserLocation(e.target.value)}

                        />

                        <TextField
                            label='liczba postów'
                            variant='outlined'
                            value={userPosts}
                            onChange={(e) => setUserPosts(e.target.value)}
                        />

                        <Button type='submit' variant='contained'>Dodaj użytkownika</Button>
                    </Box>
                </Paper>
            </Container>
        </div>
    );
}

export default NewUser;