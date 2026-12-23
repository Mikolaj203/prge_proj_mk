import React, {useEffect, useState} from 'react';
import OutlinedCard from '../components/UserCard.js';
import TextField from '@mui/material/TextField';

function ListOfItems(props) {

    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetch('http://localhost:10004/app/users_db')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(error => console.log(error));
    }, []);

    const filteredUsers = users.filter(user =>
        user.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className='listOfItems'>
            <h1 className='listOfItems__title'>Lista użytkowników</h1>

            <TextField
                className='white-input'
                label='Szukaj użytkownika'
                variant='outlined'
                onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className='listOfItems__listbox'>
                {filteredUsers.length > 0
                    ? filteredUsers.map(user =>
                        <OutlinedCard
                            key={user.id}
                            id={user.id}
                            name={user.name}
                            location={user.location}
                            posts={user.posts}
                        />
                    )
                    : 'Nie znaleziono'}
            </div>
        </div>
    );
}

export default ListOfItems;