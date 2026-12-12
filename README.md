# PRIME PINTURAS: modelo de site (demonstrativo)

## 1. Estrutura de arquivos

```
prime-pinturas/
├── index.html
├── style.css
├── script.js
└── README.md
```

Os três arquivos ficam na mesma pasta, na raiz. Abra `index.html` no navegador para testar localmente.

## 2. Personalizar para um novo cliente

Edite só o bloco `CONFIG` no início do `script.js`: nome, WhatsApp (formato `5521999999999`), telefone e endereço exibidos. Depois ajuste as listas `SERVICOS` e `GALERIA`, e os textos do `index.html` (seção "Empresa" e depoimentos). Remova as etiquetas "fictício" e "demonstrativo" somente quando tiver dados e depoimentos reais autorizados.

## 3. Publicar: GitHub + Netlify

### GitHub
1. Crie uma conta em github.com e clique em **New repository**.
2. Nome: `prime-pinturas` (um repositório por cliente). Deixe sem README e sem .gitignore.
3. No terminal, dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Primeira versão do site"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/prime-pinturas.git
git push -u origin main
```

### Netlify
1. Acesse app.netlify.com e entre com sua conta GitHub.
2. **Add new site → Import an existing project → GitHub** e escolha o repositório.
3. Configurações de build: **Build command** vazio; **Publish directory** `.` (ou vazio).
4. Clique em **Deploy**. O site abre em um endereço `nome.netlify.app`.
5. Em **Site configuration → Change site name** escolha um nome melhor.
6. Domínio próprio: **Domain management → Add a domain**. O HTTPS é ativado automaticamente.
7. Daqui em diante, cada `git push` publica a atualização sozinho.

Sem Git: também dá para arrastar a pasta inteira em app.netlify.com/drop.

## 4. Segunda etapa: galeria administrável (planejamento)

Solução recomendada: **Supabase** (plano gratuito atende bem), usando HTML/JS puro, sem backend próprio.

- **Authentication**: um usuário administrador (e-mail e senha) criado no painel do Supabase. Cadastro público desativado.
- **Storage**: bucket público `galeria` para as fotos. Upload e exclusão permitidos só para o administrador (políticas RLS).
- **Tabela `galeria`**: `id`, `titulo`, `antes_url`, `depois_url`, `ordem`, `criado_em`.
  - Leitura pública (`select` liberado para `anon`).
  - Inserção, edição e exclusão só para usuário autenticado.
- **Página `admin.html`**: login, lista da galeria com botão Excluir, formulário com título e duas imagens (antes/depois), com compressão no navegador antes do envio.
- **Site público**: o `script.js` busca a tabela e chama `renderGaleria(lista)`, que já existe. Se a busca falhar, usa a lista `GALERIA` local como reserva.
- **Segurança**: no front-end só vai a chave `anon` (pública por design). A proteção real está nas políticas RLS. Nunca coloque a `service_role` no código. Adicione `<meta name="robots" content="noindex">` no `admin.html`.
- **Por cliente**: um projeto Supabase por cliente, trocando apenas URL e chave no arquivo de configuração.

Alternativa sem banco: Netlify Identity + Decap CMS (edição via Git). É mais simples, mas cada alteração vira um novo deploy.
