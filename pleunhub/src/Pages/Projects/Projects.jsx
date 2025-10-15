import { Container, Paper, Stack, Typography } from "@mui/material";
import NavBar from "../../Components/Navbar/NavBar";
import TimelineOBJ from "./TimelineOBJ";

function Projects() {
    return (
        <Container sx={{bgcolor: '#EEE', p:2, px:0, minHeight:'100vh'}}>
            <NavBar />
            <Paper elevation={3} sx={{p:2, m:2}}>
            <Typography alignSelf="auto" variant="h1" sx={{my:4, color:'primary.main'}}>
                Projects
            </Typography>
            <Typography variant="body1" sx={{p:2}}>
                This is the Projects page, it's still a work in progress. Here you can find a list of my projects and their descriptions.
            </Typography>
            </Paper>
            <TimelineOBJ />
        </Container>
    );
}

export default Projects;