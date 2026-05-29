import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Box, Chip } from '@mui/material';
import KeyIcon from '@mui/icons-material/Key'; // Opcional: requiere @mui/icons-material

export default function Navbar() {
  const [clave, setClave] = useState('0000');

  // Función para generar los 4 dígitos aleatorios
  const generarClave = () => {
    let nuevaClave = "";
    for (let i = 0; i < 4; i++) {
      nuevaClave += Math.floor(Math.random() * 10);
    }
    setClave(nuevaClave);
  };

  // Efecto que corre una sola vez al montar el componente
  useEffect(() => {
    generarClave(); // Genera la primera clave de inmediato

    // Configura el intervalo para actualizar CADA MINUTO (60000 ms)
    const intervalo = setInterval(() => {
      generarClave();
    }, 60000);

    // Limpieza al desmontar el componente
    return () => clearInterval(intervalo);
  }, []);

  return (
    <AppBar position="static" sx={{ bgcolor: '#0F172A', borderBottom: '1px solid #1E293B' }}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        
        {/* Lado Izquierdo: Logo o Título */}
        <Typography variant="h6" fontWeight="bold" sx={{ color: '#FFF' }}>
          Plataforma Quantum
        </Typography>

        {/* Lado Derecho: Clave Dinámica Autonoma */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}>
            Token del Chip:
          </Typography>
          
          {/* Contenedor de la clave con diseño de Token digital */}
          <Box
            sx={{
              bgcolor: '#1E293B',
              color: '#00E5FF',
              px: 2,
              py: 0.8,
              borderRadius: 2,
              fontFamily: 'monospace',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              letterSpacing: '2px',
              border: '1px solid #00E5FF',
              boxShadow: '0 0 10px rgba(0, 229, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: 1
            }}
          >
            <KeyIcon sx={{ fontSize: '1.1rem', color: '#00E5FF' }} />
            {clave}
          </Box>

          {/* Estado de conexión */}
          <Chip 
            label="En Línea" 
            size="small" 
            color="success" 
            variant="outlined"
            sx={{ color: '#28a745', borderColor: '#28a745' }}
          />
        </Box>

      </Toolbar>
    </AppBar>
  );
}