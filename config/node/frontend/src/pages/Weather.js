import React, {useState, useEffect} from 'react';
import axios from 'axios';
import {Autocomplete, TextField, Card, CardContent, Typography} from '@mui/material';

function Weather() {

    const [danePogodowe, setDanePogodowe] = useState([]);
    const [wybranaStacja, setWybranaStacja] = useState(null);

    useEffect(() => {
        axios.get('https://danepubliczne.imgw.pl/api/data/synop')
            .then(response => setDanePogodowe(response.data))
            .catch(error => console.log(error));
    }, []);

    const pokaz = (wartosc, jednostka) =>
        wartosc !== null && wartosc !== undefined ? `${wartosc} ${jednostka}` : 'brak danych';

    return (
        <div className='weather'>
            <h1 className='weather__title'>Dane pogodowe</h1>

            <Autocomplete
                className='white-input'
                options={danePogodowe}
                getOptionLabel={(item) => item.stacja}
                isOptionEqualToValue={(option, value) => option.id_stacji === value.id_stacji}
                onChange={(e, value) => setWybranaStacja(value)}
                renderInput={(params) => <TextField {...params} label='Wyszukaj stację'/>}
            />

            {wybranaStacja && (
                <Card className='weather__card'>
                    <CardContent>
                        <Typography className='weather__station' variant='h5'>
                            {wybranaStacja.stacja}
                        </Typography>
                        <Typography className='weather__date'>
                            {wybranaStacja.data_pomiaru}, godz. {wybranaStacja.godzina_pomiaru}:00
                        </Typography>

                        <Typography>Temperatura: {pokaz(wybranaStacja.temperatura, '°C')}</Typography>
                        <Typography>Prędkość wiatru: {pokaz(wybranaStacja.predkosc_wiatru, 'm/s')}</Typography>
                        <Typography>Kierunek wiatru: {pokaz(wybranaStacja.kierunek_wiatru, '°')}</Typography>
                        <Typography>Wilgotność: {pokaz(wybranaStacja.wilgotnosc_wzgledna, '%')}</Typography>
                        <Typography>Suma opadu: {pokaz(wybranaStacja.suma_opadu, 'mm')}</Typography>
                        <Typography>Ciśnienie: {pokaz(wybranaStacja.cisnienie, 'hPa')}</Typography>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}

export default Weather;