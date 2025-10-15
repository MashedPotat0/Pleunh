import { BottomNavigation, Box, Container, Paper, Typography } from "@mui/material";
import NavBar from "../../Components/Navbar/NavBar";

function Home() {
    return (
        <Container sx={{bgcolor: '#EEE', p:2, px:0, minHeight:'100vh'}}>
            <NavBar />
            <Paper elevation={3} sx={{p:2, m:2}}>
                <Typography alignSelf="auto" variant="h1" sx={{my:4, color:'primary.main'}}>
                    Welcome to PleunHub!
                </Typography>
            </Paper>
            <Box sx={{ display:'flex', flexDirection:{md:'row', xs:'column'}, alignItems:'top', justifyContent:'center', flexWrap:'wrap'}}>
            <Paper elevation={3} sx={{p:2, m:2, width:{md:'40%', xs:'90%'}}}>
            <Box>
                <Typography variant="h2">What is PleunHub?</Typography>
                <Typography variant="body1" sx={{p:2}}>
                    My name is Pleun and PleunHub is my personal website where I share my projects, experiences, and contact information. 
                    I started this project as a way to learn more about web development and to have a platform to showcase my work. 
                    Feel free to explore and learn more about me!
                </Typography>
            </Box>
            </Paper>
            <Paper elevation={3} sx={{p:2, m:2, width:{md:'40%', xs:'90%'}}}>
                <Box>
                    <Typography variant="h2">What technologies are used?</Typography>
                    <Typography variant="body1" sx={{p:2}}>
                        This site is built using React and Material-UI for the frontend. The server side is hosted on an old laptop that is optimized for low power consumption.

                        The backend uses PocketBase, a lightweight backend solution that provides a real-time database and authentication features.
                    </Typography>
                    <Typography variant="body1" sx={{p:2}}>
                        The source code for this website is available on <a href="https://github.com/MashedPotat0/sendit">GitHub</a>.
                    </Typography>
                </Box>
            </Paper>
            </Box>
            <BottomNavigation sx={{ width: '100%', position: 'fixed', bottom: 0, left: 0, bgcolor: '#013E87', color:'white', p:1, mt:4}}>
                <Typography sx={{alignSelf:'center'}}>footer</Typography>
            </BottomNavigation>
        </Container>);
}

export default Home;