import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const bull = (
  <Box
    component="span"
    sx={{ display: 'inline-block', mx: '2px', transform: 'scale(0.8)' }}
  >
    •
  </Box>
);

const card = (
  <React.Fragment>

    {/*<CardActions>*/}
    {/*  <Button size="small">Learn More</Button>*/}
    {/*</CardActions>*/}
  </React.Fragment>
);

export default function OutlinedCard({id, name, location, posts}) {
    console.log(name)
  return (
    <Box sx={{ minWidth: 275 }}>
      <Card
          key={id}
          name={name}
          location={location}
          posts={posts}
          variant="outlined">{card}
          <CardContent>
              {/*imie*/}
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Znajomy
              </Typography>
              <Typography variant="h5" component="div">
                  {name}
              </Typography>

              {/*lokalizacja*/}
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Przebywa w
              </Typography>
              <Typography variant="h5" component="div">
                  {location}
              </Typography>

              {/*posty*/}
              <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                  Opublikował
              </Typography>
              <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>{posts} postów</Typography>
              <Typography variant="body2">
                  well meaning and kindly.
                  <br />
                  {'"a benevolent smile"'}
      </Typography>
    </CardContent>
      </Card>
    </Box>
  );
}