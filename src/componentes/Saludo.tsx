// Este componente muestra un saludo
// Demuestra el uso de variables, constantes, etc.

import React, { useState } from "react";
import { Button, Form, Card, Container } from "react-bootstrap";

const Saludo = () => {
  // Variables usando useState (concepto de estado en React)
  const [nombre, setNombre] = useState('');
  const [saludo, setSaludo] = useState('');

  // Constante (no cambia)
  const MENSAJE_BASE = '¡Hola!';

  // Función para manejar el cambio en el input
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setNombre(event.target.value);
  };

  // Función para generar el saludo
  const generarSaludo = () => {
    if (nombre.trim() === '') {
      setSaludo(`${MENSAJE_BASE} Por favor, escribe tu nombre.`);
    } else {
      setSaludo(`${MENSAJE_BASE} ${nombre}, bienvenido/a a React.`);
    }
  };

  return (
    <Container className="mt-3">
      <Card className="bg-primary text-white">
        <Card.Header>
          <h4>Práctica 1: Saludo Personalizado</h4>
          <small>Variables, Estado y Componentes</small>
        </Card.Header>
        <Card.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Ingresa tu nombre:</Form.Label>
              <Form.Control
                type="text"
                placeholder="Ej: Ana"
                value={nombre}
                onChange={handleChange}
              />
              <Form.Text className="text-muted">
                Esto demuestra el manejo de entrada de datos.
              </Form.Text>
            </Form.Group>

            <Button
              variant="success"
              onClick={generarSaludo}
              className="me-2"
            >
              Generar Saludo
            </Button>

            <Button
              variant="secondary"
              onClick={() => {
                setNombre('');
                setSaludo('');
              }}
            >
              Limpiar
            </Button>
          </Form>

          {/* Mostrar el saludo */}
          {saludo && (
            <div className="mt-4 p-3 bg-light border rounded">
              <h5 className="text-dark">Saludo generado:</h5>
              <p className="lead text-dark">{saludo}</p>
              <ul className="text-muted">
                <li>o demuestra la salida de datos en la interfaz.</li>
                <li>
                  Conceptos aplicados: variables, constantes, estado, entrada/salida, componentes.
                </li>
              </ul>
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Saludo;
