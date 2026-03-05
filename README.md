# 🗺️ Maps App

Aplicación desarrollada con **React Native + Expo Router** para trabajar con **Google Maps**, obtener la **ubicación del usuario** y mostrarla en el mapa.

---

# 🚀 Tecnologías utilizadas

- React Native
- Expo
- Expo Router
- Zustand
- Expo Location
- React Native Maps

---

# 📦 Instalación del proyecto

Crear el proyecto con **Expo**:

```bash
npx create-expo-app maps
```

Instalar dependencias necesarias:

```bash
npm install zustand expo-location react-native-maps@1.20.1
```

---

# 🔑 Configuración de Google Maps API

Para utilizar **Google Maps** necesitas crear una clave de API en Google Cloud.

### 1️⃣ Habilitar el SDK de Google Maps

Ir a:

https://console.cloud.google.com/apis/library

Habilitar:

```
Maps SDK for Android
```

---

### 2️⃣ Crear una clave de API

Ir a:

https://console.cloud.google.com/apis/credentials

Crear una nueva **API Key**.

---

### 3️⃣ Agregar la clave al proyecto

Crear un archivo `.env` en la raíz del proyecto:

```env
GOOGLE_MAPS_API_KEY=your_google_maps_api_key
```

---

# 🔐 Configuración de credenciales con EAS

Generar las credenciales necesarias:

```bash
eas credentials
```

Esto generará las credenciales necesarias para compilar la aplicación.

---

# ⚙️ Configurar variable de entorno en EAS

Crear la variable de entorno para la API:

```bash
eas env:create --name GOOGLE_MAPS_API_KEY --scope project
```

Configuración recomendada:

- **Tipo:** String
- **Visibilidad:** Secret
- **Environment:** preview

Ver las variables configuradas:

```bash
eas env:list
```

---

# 📱 Construcción de la aplicación

Para generar una build de Android:

```bash
eas build --platform android --profile preview
```

Esto generará el APK o AAB listo para instalar.

---

# 📂 Estructura del proyecto

```
app
 ├ loading
 ├ permissions
 ├ map
 └ _layout

components
 ├ CustomMap
 ├ CustomPressable
 ├ CustomText

lib
 └ store
     ├ useLocation
     └ usePermissions
```

---

# 📍 Funcionalidades

- Obtener ubicación del usuario
- Solicitar permisos de localización
- Mostrar mapa con Google Maps
- Marcadores personalizados
- Gestión de estado con Zustand

---

# 🧪 Ejecutar el proyecto

Iniciar el servidor de desarrollo:

```bash
npx expo start
```

---

# 📌 Notas

- Se requiere **Google Maps API Key**
- Solo funciona en **Android / iOS (no web)** debido a `react-native-maps`.

---

# 👨‍💻 Autor

Proyecto de práctica para aprender **React Native + mapas + geolocalización**.
