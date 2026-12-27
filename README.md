# DestravStudio — Site Oficial da Marca

Vitrine estática moderna (HTML + CSS + JS puros, zero dependências) para apresentar os aplicativos da **DestravStudio**:

- **FAZAI v3.3.0** — Organizador de tarefas visual, offline, colaborativo em tempo real e com modo Aventura RPG (`Windows .exe` + `Web / PWA`).
- **Troca v2.0.0** — Roda radial em 60 fps para pré-impressão gráfica PDF/CMYK, IA local sem fundo, vídeos com GPU e download de redes sociais (`Windows 11` + `Android APK` + `Mobile PWA`).

## Estrutura de arquivos

```text
c:\hub\
├── index.html            # Estrutura principal da página
├── styles.css            # Design system Dark Tech Premium + glassmorphism
├── app.js                # Demos interativas (FAZAI + Roda Radial Troca) e lógica
├── config.js             # Links de download, e-mail, WhatsApp e redes sociais
├── firebase.json         # Pronto para deploy no Firebase Hosting
├── .firebaserc.example   # Modelo para conectar seu projeto Firebase
└── assets\
    ├── destrav-logo.svg  # Logo vetorial / favicon da DestravStudio
    ├── fazai-logo.png    # Logo oficial do FAZAI
    └── troca-logo.png    # Logo oficial do Troca
```

## Como abrir localmente

Você pode simplesmente dar **duplo clique em `index.html`** no Windows Explorer (tudo usa caminhos relativos e `config.js` clássico, então funciona perfeitamente via `file://`).

Ou, se preferir testar com servidor local:

```powershell
npx serve c:\hub
```

## Como configurar downloads e contato

Abra `config.js` e preencha os campos desejados:

- `brand.whatsapp` — número com DDI+DDD (ex.: `"5511999999999"`) para exibir o botão de WhatsApp automaticamente.
- `brand.github` / `brand.instagram` — URLs completas das suas redes.
- `apps.fazai.windowsDownloadUrl` — link público do `FAZAI-Instalador-3.3.0.exe` (ex.: GitHub Releases ou Firebase Storage).
- `apps.troca.windowsDownloadUrl` — link público do `Setup_Troca_v2.0.0.exe`.
- `apps.troca.androidApkUrl` — link público do `Troca.apk`.
- `apps.troca.pwaUrl` — URL HTTPS onde o servidor mobile do Troca estiver publicado.

Enquanto uma URL de download estiver vazia (`""`), o site abre um modal elegante informando o arquivo de referência, os requisitos e um botão para solicitar por e-mail.

## Como publicar online

### Render (Grátis + HTTPS + Auto-Deploy)
1. Crie um repositório no GitHub (ex.: `destravstudio`) e suba a pasta `c:\hub`:
   ```powershell
   git remote add origin https://github.com/paulosouza16/destravstudio.git
   git push -u origin main
   ```
2. No painel do Render (`https://dashboard.render.com`):
   - **Opção A (automática via Blueprint):** clique em **New +** → **Blueprint** → selecione o repositório. Ele vai ler o `render.yaml` automaticamente.
   - **Opção B (manual):** clique em **New +** → **Static Site** → deixe **Build Command** vazio e coloque **Publish Directory** como `.`.
3. O site fica online em `https://destravstudio.onrender.com` (ou no seu domínio próprio) e atualiza sozinho a cada `git push`.

### Firebase Hosting
1. Renomeie `.firebaserc.example` para `.firebaserc` e coloque o ID do seu projeto Firebase.
2. No terminal dentro de `c:\hub`, execute:
   ```powershell
   npx firebase-tools deploy --only hosting
   ```

### Netlify / Vercel / Cloudflare Pages
Basta apontar a pasta `c:\hub` como diretório estático (sem comando de build necessário).
