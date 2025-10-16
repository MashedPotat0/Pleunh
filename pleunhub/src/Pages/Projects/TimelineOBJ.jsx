import ProjectItems from "./ProjectItems"
import * as React from 'react';
import { Container, Typography, Paper } from "@mui/material";
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent, { timelineContentClasses } from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';


function TLContent() {
    return (
        <Container>
            {[...ProjectItems].reverse().map((project, index) => (
            <TimelineItem key={index}>
                <TimelineOppositeContent color="text.secondary">
                    {project.date}
                </TimelineOppositeContent>
                <TimelineSeparator>
                <TimelineDot />
                <TimelineConnector />
                </TimelineSeparator>
                <TimelineContent>
                    <Paper elevation={3} sx={{p:2, ":hover": {boxShadow: 6}}}>
                        <Typography variant="h6" component="span">
                            {project.title}
                        </Typography>
                        <Typography>{project.description}</Typography>
                        {/* If imgurl is not empty, show image */}
                        {project.imgurl && <img src={require(`./projectsSC/${project.imgurl}`)} alt={project.title} style={{maxWidth: '100%', marginTop: '10px'}} />}
                        {project.url && <Typography variant="body2" sx={{mt:1}}>Link: <a href={project.url} target="_blank" rel="noopener noreferrer">{project.url}</a></Typography>}
                    </Paper>
                </TimelineContent>
            </TimelineItem>
            ))}
        </Container>
    );
}

function TimelineOBJ() {
return (<Container sx={{bgcolor: '#EEE', p:2, px:0, minHeight:'100vh'}}>
    <Typography alignSelf="auto" variant="h2" sx={{my:4, color:'primary.main'}}>
        Project Timeline
    </Typography>
    <Timeline position="alternate" sx={{ display: { xs: 'none', md: 'block' }}}>
        <TLContent />
    </Timeline>
    <Timeline
      sx={{
        display: { xs: 'block', md: 'none'},
        [`& .${timelineContentClasses.root}`]: {
          flex: 100,
        },
      }}
    >
        <TLContent />
    </Timeline>
    </Container>);

}

export default TimelineOBJ;