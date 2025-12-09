'use client'
import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import Link from "next/link";

interface Props {
  open: boolean;
  onClose: () => void;
}
export default function TemporaryDrawer({ open, onClose }: Props) {



 return (
    <Drawer open={open} onClose={onClose}>
      <Box sx={{ width: 250 }} onClick={onClose}>
        <List>
          <ListItem disablePadding>
            <ListItemButton component={Link} href="/admin/property">
              <ListItemText primary="Propiedades" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton component={Link} href="/admin/users">
              <ListItemText primary="Usuarios" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton component={Link} href="/admin/settings">
              <ListItemText primary="Configuración" />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
}