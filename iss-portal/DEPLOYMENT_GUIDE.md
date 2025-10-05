# 🚀 Guía de Deployment en Netlify

## Paso 1: Preparar el Proyecto

### ✅ Archivos ya configurados:
- ✅ `netlify.toml` - Configuración de Netlify
- ✅ `package.json` - Scripts de build
- ✅ `.gitignore` - Excluye archivos innecesarios

### Verificar que todo funcione localmente:

```bash
# Desde la carpeta iss-portal
cd /Users/alanz/Dev/hackaton/iss-portal

# Instalar dependencias (si no están instaladas)
npm install

# Probar el build
npm run build

# Previsualizar el build
npm run preview
```

Si el preview funciona correctamente en http://localhost:4173, ¡estás listo para deployar!

---

## Paso 2: Subir Código a GitHub

```bash
# Asegúrate de estar en la carpeta del proyecto
cd /Users/alanz/Dev/hackaton/iss-portal

# Agregar todos los cambios (incluyendo netlify.toml)
git add .

# Commit
git commit -m "Add Netlify configuration for deployment"

# Push a GitHub
git push origin main
```

---

## Paso 3: Deployar en Netlify

### Opción A: Deploy desde GitHub (Recomendado)

1. **Ve a Netlify**: https://app.netlify.com/

2. **Inicia sesión** con tu cuenta de GitHub

3. **Click en "Add new site"** → **"Import an existing project"**

4. **Conecta con GitHub**:
   - Autoriza a Netlify
   - Selecciona el repositorio: `nasaSpaceAppChallengeAnniversary25`

5. **Configurar el Build**:
   - **Base directory**: `iss-portal`
   - **Build command**: `npm run build`
   - **Publish directory**: `iss-portal/dist`
   - **Branch to deploy**: `main`

6. **Click en "Deploy site"**

7. **¡Listo!** Netlify automáticamente:
   - Descargará tu código
   - Instalará dependencias
   - Ejecutará el build
   - Publicará el sitio

### Opción B: Deploy con Netlify CLI

```bash
# Instalar Netlify CLI globalmente
npm install -g netlify-cli

# Login en Netlify
netlify login

# Desde la carpeta iss-portal
cd /Users/alanz/Dev/hackaton/iss-portal

# Inicializar y deployar
netlify init

# O deployar directamente
netlify deploy --prod
```

---

## Paso 4: Configuración Posterior al Deploy

### Cambiar nombre del sitio (opcional):

1. En Netlify Dashboard → **Site settings**
2. **Change site name**
3. Elige un nombre como: `iss-experience-portal` o `nasa-iss-cupola`
4. Tu URL será: `https://nombre-elegido.netlify.app`

### Dominio personalizado (opcional):

1. **Site settings** → **Domain management**
2. **Add custom domain**
3. Sigue las instrucciones para configurar DNS

---

## Paso 5: Deploy Automático

Una vez conectado con GitHub, cada vez que hagas `git push`:

```bash
# Hacer cambios
git add .
git commit -m "Update ISS features"
git push origin main
```

**Netlify automáticamente**:
- ✅ Detecta el push
- ✅ Ejecuta el build
- ✅ Actualiza el sitio
- ✅ Te notifica por email

---

## Configuración del netlify.toml

El archivo `netlify.toml` ya está configurado con:

```toml
[build]
  command = "npm run build"
  publish = "dist"

# SPA Routing: Todas las rutas redirigen a index.html
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

# Headers para caching óptimo
[[headers]]
  for = "/*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

Esto asegura que:
- ✅ Las rutas del SPA funcionen (`/cupola`, `/nbl`, etc.)
- ✅ Los assets se cacheen correctamente
- ✅ El rendimiento sea óptimo

---

## Troubleshooting

### ❌ Error: "Build failed"

**Solución**: Verifica que el build funcione localmente:
```bash
npm run build
```

Si falla localmente, revisa los errores en la consola.

### ❌ Error: "Routes don't work" (404 en /cupola)

**Solución**: Verifica que `netlify.toml` tenga la regla de redirects.
Ya está configurado en el archivo creado.

### ❌ Error: "Module not found"

**Solución**: Asegúrate de que todas las dependencias estén en `package.json`:
```bash
npm install
```

### ❌ Error: "Base directory not found"

**Solución**: En Netlify, configura:
- Base directory: `iss-portal`
- Publish directory: `iss-portal/dist`

---

## Variables de Entorno (si las necesitas)

Si en el futuro necesitas API keys:

1. **Netlify Dashboard** → **Site settings** → **Environment variables**
2. Agrega variables como:
   - `VITE_API_KEY=tu-api-key`
   - `VITE_NASA_API_KEY=tu-nasa-key`

3. En tu código usa: `import.meta.env.VITE_API_KEY`

---

## URLs del Proyecto Deployado

Después del deploy, tendrás:

- **URL temporal**: `https://random-name-123.netlify.app`
- **URL personalizada** (después de cambiar nombre): `https://tu-nombre.netlify.app`

---

## Comandos Rápidos de Referencia

```bash
# Build local
npm run build

# Preview local
npm run preview

# Deploy manual (CLI)
netlify deploy --prod

# Ver logs del último deploy
netlify watch

# Ver status
netlify status
```

---

## 🎉 Checklist Final

Antes de deployar, verifica:

- [ ] `npm run build` funciona sin errores
- [ ] `npm run preview` muestra el sitio correctamente
- [ ] Todos los cambios están en GitHub (`git push`)
- [ ] `netlify.toml` está en la raíz del proyecto iss-portal
- [ ] Has hecho commit del archivo netlify.toml

**¡Listo para deployar!** 🚀

---

## Monitoreo Post-Deploy

Netlify te da:

- 📊 **Analytics** gratuito
- 🔔 **Notificaciones** de deploy
- 📝 **Logs** de build
- 🌍 **CDN global** automático
- 🔒 **HTTPS** automático
- 🔄 **Preview deploys** para PRs

---

## Optimizaciones Adicionales (Opcional)

### 1. Build Plugins

En `netlify.toml` puedes agregar:

```toml
[[plugins]]
  package = "@netlify/plugin-lighthouse"
```

### 2. Split Testing

Para probar versiones:
- Netlify Dashboard → Deploy → Split Testing

### 3. Forms (si agregas formularios)

```html
<form netlify>
  <!-- Netlify maneja automáticamente -->
</form>
```

---

**¡Tu proyecto ISS Portal estará live en minutos!** 🛰️✨
