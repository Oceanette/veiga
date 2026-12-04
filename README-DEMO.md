# Veiga — versão de demonstração para Render

Esta pasta preserva a interface original do projeto do arquivo `Veiga.rar`.
A tela de login mantém os campos normais e não exibe instruções ou rótulos de demonstração.

## Perfis fictícios de teste

- Login `john` — senha `demo123` — perfil John Machado (dados fictícios)
- Login `jane` — senha `demo123` — perfil Jane Machado (dados fictícios)

## Fotografias

Coloque os dois arquivos JPEG diretamente dentro de `assets/`, com estes nomes exatos:

- `perfil-demo.John.jpg`
- `perfil-demo.Jane.jpg`

Os nomes diferenciam maiúsculas e minúsculas no Render. O perfil e a foto da carteirinha são carregados automaticamente após o login.

## Validade

A validade visual da carteirinha foi restaurada ao valor que consta no projeto original: `12/2026`.

## Executar localmente

```bash
npm install
npm start
```

Depois abra `http://localhost:3000`.

Os perfis, matrículas, contatos e CPFs desta versão são dados fictícios para avaliação visual. A demonstração não autentica alunos nem valida documentos.
