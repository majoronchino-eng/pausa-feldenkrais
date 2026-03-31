# Marcela Bretschneider | Metodo Feldenkrais

## Stack

- Next.js
- Vercel
- WhatsApp fijo
- Formularios por Formspree o email directo
- Vercel Analytics

## Variables para Vercel

Crear estas variables en Vercel:

- `FORMSPREE_CONTACT_ENDPOINT`
- `FORMSPREE_EVENT_ENDPOINT`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_CALENDLY_URL`
- `PRIVATE_ACCESS_CODE`

Ejemplo base:

```env
FORMSPREE_CONTACT_ENDPOINT=
FORMSPREE_EVENT_ENDPOINT=
NEXT_PUBLIC_WHATSAPP_NUMBER=5491144242206
NEXT_PUBLIC_CONTACT_EMAIL=
NEXT_PUBLIC_CALENDLY_URL=
PRIVATE_ACCESS_CODE=preview
```

## Como funciona

- Si configurás `FORMSPREE_CONTACT_ENDPOINT`, el formulario de contacto envía ahí.
- Si configurás `FORMSPREE_EVENT_ENDPOINT`, el formulario de talleres envía ahí.
- Si no configurás Formspree, el formulario de contacto cae a `mailto:` si hay email.
- Si no configurás Formspree para talleres, cae a WhatsApp.
- El contenido privado usa `PRIVATE_ACCESS_CODE`.
- Analytics ya está conectado con Vercel Analytics.

## Desarrollo

```bash
npm install
npm run dev
```

Abrir:

```text
http://localhost:3000
```

## Build

```bash
npm run build
```

## Deploy

1. Subir el repo a GitHub.
2. Importarlo en Vercel.
3. Cargar las variables de entorno.
4. Deployar.
