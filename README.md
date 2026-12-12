# PRIME PINTURAS: modelo de site (versão 2.0, demonstrativo)

HTML5, CSS3 e JavaScript puro. Sem frameworks, sem banco de dados, sem chaves ou senhas.

## 1. Estrutura

```
prime-pinturas/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── hero.jpg          1600x1000 (foto do banner)
    ├── og.jpg            1200x630  (pré-visualização ao compartilhar o link)
    ├── antes-1.jpg  / depois-1.jpg   1200x900 (mesma proporção 4:3 e mesmo enquadramento)
    ├── antes-2.jpg  / depois-2.jpg   1200x900
    └── antes-3.jpg  / depois-3.jpg   1200x900
```

## 2. Fotografias (obrigatório para o visual premium)

O código não traz fotos. Sem os arquivos, o banner fica preto e cada comparador mostra o aviso "Adicione as fotos em images/".

- Fontes gratuitas com licença de uso comercial: Unsplash, Pexels, Pixabay. Busque "interior painting", "painted living room", "house painter", "modern facade".
- Confira a licença de cada foto e guarde o link do autor.
- Para antes e depois, use duas fotos do mesmo ambiente e ângulo. Com fotos de bancos de imagens, mantenha `demo: true` na lista `GALERIA`. Isso exibe "imagem demonstrativa" e evita passar a foto por obra da empresa.
- Exporte em JPG, com 200 KB a 400 KB por arquivo (use squoosh.app).
- Remova o selo "Imagem demonstrativa" do banner (`.hero-credit` no `index.html`) só se a foto for real e do cliente.

## 3. Personalizar para um cliente

No início do `script.js`, edite `CONFIG` (nome, WhatsApp, telefone, endereço), `SERVICOS` e `GALERIA`. WhatsApp no formato `5521999999999`. Enquanto o número for demonstrativo, o formulário e o botão flutuante não abrem o WhatsApp: mostram o aviso de que o número precisa ser configurado.

No `index.html`, troque o texto da seção Empresa, o `og:title` e o `og:image` (`SEU-SITE` pelo domínio real, depois de publicar).

## 4. Publicar (branch versao-2, GitHub e Netlify)

```bash
git checkout -b versao-2
git add .
git commit -m "Versão 2.0: foto no banner, galeria, validação e SEO"
git push -u origin versao-2
```

No Netlify, o push na `versao-2` gera um endereço de pré-visualização (Deploy Previews / Branch deploys, ative em *Site configuration → Build & deploy → Branches*). Quando aprovar, no GitHub abra um Pull Request de `versao-2` para `main` e faça o merge. Publish directory: `.`; build command vazio.

## 5. Testes a executar

1. **Rolagem horizontal**: abra em 360, 390, 768, 1024 e 1440 px (DevTools → modo dispositivo). Não pode haver barra horizontal nem elementos cortados.
2. **Menu desktop**: cada link leva à seção certa; o cabeçalho fica sólido ao rolar.
3. **Menu mobile**: abre e fecha pelo botão, pelo Esc, ao tocar em um link e ao tocar fora. O botão de orçamento ocupa a largura do menu.
4. **Banner**: foto carregada e sem deformação; texto legível; os dois botões levam a `#orcamento` e `#galeria`.
5. **Comparador**: arraste com mouse e dedo (a página ainda rola na vertical); use as setas do teclado após focar (Tab); o foco aparece. Apague uma imagem de `images/` e confira o aviso.
6. **Formulário vazio**: enviar vazio mostra erro e foca o primeiro campo inválido.
7. **Telefone**: teste `(21) 99999-9999` (válido), `(21) 3333-4444` (fixo válido), `123`, `(00) 99999-9999` e `(21) 89999-9999` (inválidos). A máscara é aplicada ao digitar.
8. **WhatsApp demonstrativo**: com `5500000000000`, o envio e o botão flutuante mostram o aviso e não abrem nada.
9. **WhatsApp real**: coloque um número seu em `CONFIG.whatsapp`, envie o formulário no celular e no computador. A mensagem deve chegar com acentos, quebras de linha e `²` corretos. Teste com pop-up bloqueado.
10. **Acessibilidade**: navegue só com Tab (o link "Ir para o conteúdo" aparece primeiro); teste com leitor de tela se possível.
11. **Desempenho**: rode o Lighthouse (Chrome) em celular. Meta: Performance, Acessibilidade e SEO acima de 90.
12. **Compartilhamento**: após publicar, teste o link no WhatsApp e confira a imagem `og.jpg`.

## 6. Segunda etapa (não implementada nesta versão)

Galeria administrável com Supabase: autenticação para um administrador, Storage para as fotos e tabela `galeria` com leitura pública e escrita restrita por RLS. O `script.js` já isola a galeria em `renderGaleria(lista)`, então a integração troca só a origem da lista. Nunca coloque a chave `service_role` no código.
