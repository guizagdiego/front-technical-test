# 📝 Simulador de Fondos de Inversión

Este proyecto es una aplicación web financiera desarrollada con **Angular 21**, diseñada para la gestión de fondos de inversión (FIC y FPV). Permite a los usuarios visualizar fondos, suscribirse mediante validaciones de saldo en tiempo real y gestionar un historial detallado de transacciones.

## 🌐 Demo en Vivo

Puedes probar la aplicación desplegada a través del siguiente enlace:

> **[👉 Ver Aplicación Aquí](http://front-technical-test-1992.s3-website.us-east-2.amazonaws.com/)**

---

## 🚀 Tecnologías y Arquitectura

El proyecto destaca por el uso de tecnologías de vanguardia en el ecosistema Angular:

- **Angular 21**: Implementación con _Standalone Components_ y el nuevo _Control Flow_.
- **Angular Signals**: Gestión del estado global reactiva, permitiendo actualizaciones de interfaz ultra rápidas y granulares.
- **Tailwind CSS**: Estructura visual moderna, optimizada para rendimiento y diseño responsivo.
- **Firebase Hosting**: Infraestructura en la nube para el despliegue y disponibilidad de la app.
- **RxJS**: Manejo de flujos de datos asíncronos para la simulación de servicios.

---

## 🛠️ Características Principales

1.  **Dashboard de Fondos**: Visualización dinámica de los fondos disponibles con formato de moneda (COP).
2.  **Validación de Negocio**:
    - Cálculo automático de saldo.
    - Bloqueo de suscripción por saldo insuficiente con mensajes de ayuda dinámicos.
    - Selección obligatoria de canal de notificación (Email/SMS).
3.  **Historial de Movimientos**: Registro en tiempo real de suscripciones y cancelaciones con códigos de color para identificar el tipo de transacción.
4.  **Sistema de Alertas**: Componente reutilizable para confirmaciones y manejo de errores.

---

## 🧪 Calidad de Software (Testing)

Se implementó una suite de pruebas unitarias robusta utilizando **Jasmine** y **Karma**, cubriendo:

- **Pruebas de Servicio**: Lógica financiera, inmutabilidad de datos y manejo de Signals.
- **Pruebas de Componentes**: Interacción con el DOM, validación de eventos (`EventEmitter`) y renderizado condicional.
- **Integración**: Mocks de servicios para simular respuestas de API y estados de error.

Para ejecutar las pruebas:
ng test

## 📦 Instalación Local

Si deseas ejecutar este proyecto en tu máquina local, sigue estos pasos:

1. **Clonar el repositorio**
   git clone [https://github.com/guizagdiego/front-technical-test.git](https://github.com/guizagdiego/front-technical-test.git)

2. **Instalar dependencias**
   npm install

3. **Lanzar el proyecto**
   ng serve

**Por ultimo, Acceder a la aplicación**
Abre tu navegador en: http://localhost:4200
