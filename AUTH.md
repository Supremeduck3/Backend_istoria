# Autenticação Clerk

Configure `CLERK_PUBLISHABLE_KEY` e `CLERK_SECRET_KEY` no `.env` do backend usando as chaves reais do seu projeto Clerk. O exemplo está em `.env.example`; `pk_test_replace_me` é apenas um placeholder e causa o erro “Publishable key not valid”. No front-end, a mesma chave pública recebe o nome `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`; use as chaves do mesmo aplicativo Clerk nos dois projetos.

No Clerk Dashboard, defina o **Public metadata** dos usuários com um destes papéis:

```json
{ "role": "admin" }
```

```json
{ "role": "visitor" }
```

As rotas GET de conteúdo continuam públicas. Operações POST, PUT, PATCH e DELETE exigem um token de sessão Clerk válido e papel `admin`. O papel `visitor` pode consultar conteúdo, mas não alterá-lo. O endpoint `GET /auth/me` retorna o ID e o papel do usuário autenticado.

No front-end, envie o token de sessão em `Authorization: Bearer <token>` ao chamar operações administrativas ou `/auth/me`. Use `publicMetadata`; não use `unsafeMetadata` para definir permissões.

O front-end de referência usa atualmente `aluno`, `professor` e `diretor`. Este backend espera `visitor` e `admin`; ajuste os papéis no front-end ao integrá-los. O repositório remoto do front-end não foi alterado.
