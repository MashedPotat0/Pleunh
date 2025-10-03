import { AppBar, Container, Toolbar, Typography, Button, Box, Drawer, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import React from 'react';
import NavItems from './NavItems';

function NavBar() {
    const [open, setOpen] = React.useState(false);
    return (
        <AppBar position="static">
            <Container>
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        PleunHub
                    </Typography>
                    <Box sx={{ mr: 2, flexGrow: 2, display: { xs: 'none', md: 'flex' }, alignItems: 'center' }}>
                        {NavItems.map((item) => (
                            <Button key={item.label} sx={{ color: item.color }} href={item.href}>{item.label}</Button>
                        ))}
                    </Box>
                    {/* Mobile View */}
                    <Box sx={{ display: { xs: 'flex', md: 'none' } }}>    
                        <IconButton color="inherit" aria-label='Menu button' onClick={() => setOpen(true)}>
                            <MenuIcon />
                        </IconButton>
                    </Box>
                    <Drawer open={open} onClose={() => setOpen(false)} anchor="right" sx={{display: { xs: 'block', md: 'none' }}}>
                            {NavItems.map((item) => (
                                <Button sx={{p:1, width:'200px'}} key={item.label} fullWidth color="inherit" href={item.href}>{item.label}</Button>
                            ))}
                    </Drawer>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

export default NavBar;