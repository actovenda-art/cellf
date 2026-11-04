# Cellf — Reparo e Comércio

Sistema de gestão para assistência técnica e comércio de celulares, com identidade oficial Cellf e uma interface responsiva para a operação completa da loja. Os cadastros são persistidos no Supabase Postgres e os documentos empresariais ficam em um bucket privado do Supabase Storage, permitindo acessar as mesmas informações em dispositivos diferentes.

## Módulos disponíveis

- **Visão geral:** indicadores operacionais, meta diária, ordens recentes, estoque e lembretes.
- **Ordens de serviço:** orçamento com aprovação, mesa técnica por etapa, catálogo com preenchimento automático, peças vinculadas com reserva e devolução automática do estoque, checklist de entrada, condições do aparelho, acessórios, fotos privadas, IMEI, prazos, garantia e acompanhamento de status.
- **Clientes:** cadastro, dados de contato e histórico de atendimento.
- **Agenda:** organização dos compromissos e da rotina da assistência.
- **Produtos e estoque:** preços, custos, SKU, estoque mínimo e movimentações.
- **Páginas públicas:** apresentação em `/` e loja online em `/loja`. Solicitar orçamento abre um modal em ambas, antes ou depois do login, sem criar uma página separada.
- **Loja online:** publicação individual de produtos, carrinho, conta por CPF e PIN de quatro dígitos, retirada ou entrega, Checkout Stripe, histórico de compras e ordens, garantias, gráfico de utilização e avaliações. Comentários de avaliações ficam privados; a vitrine publica apenas quantidades de avaliações positivas e negativas.
- **Solicitar orçamento:** formulário público ou autenticado com modelo, histórico e fotos privadas da frente e de trás do aparelho.
- **Serviços:** catálogo por modelo de aparelho e dez categorias de reparo, com ficha individual (nome, valor, custo, prazo, observações, link de vídeo e fotos privadas) e cadastro em massa com panorama antes da confirmação.
- **Vendas / PDV:** atendimento de balcão, registro de vendas e cobrança segura pelo Stripe Checkout.
- **Contas a pagar:** controle de vencimentos e confirmação de pagamentos.
- **Caixa e recebimentos:** abertura, suprimento, sangria, recebimentos parciais de OS e conferência de fechamento.
- **Equipe:** acessos individuais, permissões por módulo e proteção de custos no servidor.
- **Aparelhos e vitrine:** cadastro, fotos, procedência, venda no PDV e vitrine pública em `/vitrine`.
- **Documentação fiscal:** situação da habilitação e exportação do movimento para o contador; emissão fiscal não habilitada.
- **Relatórios:** lucro real, margens, produtividade, conversão de orçamentos, oportunidades pendentes e valores recusados.
- **Configurações:** sub-abas Empresa, Branding, Documentos, Loja online, Operação, Avisos e Privacidade. Empresa reúne cadastro, contato, endereço e administrador; Documentos reúne anexos empresariais; Branding oferece nome, slogan, cores e logo com prévia ao vivo. Loja online informa o frete fixo de Americana/SP e reúne horários, solicitações de orçamento e aprovação do histórico por CPF. O botão de salvar confirma a persistência na nuvem antes de anunciar sucesso.
- **Branding:** configurações no estado remoto, logos convertidas em PNG e enviadas ao escopo privado `branding/` do Supabase Storage. A API pública `/api/branding` expõe somente nome, slogan, cores e a logo selecionada, usada no sistema, apresentação, vitrine e documentos. Alterações exigem administrador. PNG, JPG, WebP e SVG de até 3 MB são otimizados para no máximo 1600 px e 2 MB; nenhuma logo é gravada em armazenamento local do navegador.

A plataforma também oferece busca global, notificações, consulta de IMEI por proxy seguro, mensagens de WhatsApp por etapa, pós-venda com link para avaliação no Google e documentos profissionais em A4, bobina térmica de 80 mm e etiqueta de 58 mm. A impressão do navegador permite salvar orçamento e ordem de serviço em PDF. Toda a navegação é adaptada para computador, tablet e celular.

## Como rodar

Veja a [cobertura funcional e as pendências de ativação](docs/reparopro-coverage.md). Os atalhos de WhatsApp preparam mensagens para envio manual; não representam automação sem API oficial.

É necessário Node.js 20 ou superior.

```bash
npm start
```

Abra `http://localhost:4173`.

Instale as dependências e inicie o servidor:

```bash
npm install
npm start
```

## Verificação

```bash
npm run check
npm test
```

Os testes verificam a disponibilidade das telas, dos arquivos estáticos, da identidade visual, da acessibilidade, dos fluxos operacionais, dos dados da empresa e dos contratos principais da API.

Os testes verificam também a autenticação, a persistência remota, as políticas de segurança do banco, a privacidade do bucket e a ausência de chaves administrativas no navegador.

## Configurar o Supabase

O catálogo não possui tabela independente: fica no array `services` do registro `cellf_app_state`. Na primeira leitura do estado ou da marca após esta versão, o servidor limpa somente esse array, preserva os nomes dos serviços nas ordens antigas, extrai os modelos das ordens e marca a migração `models-v1`. A limpeza não se repete. Fotos novas ficam no escopo privado `services/` do bucket; o vídeo é informado por link HTTPS.

1. No SQL Editor do projeto Supabase, execute o arquivo `supabase/schema.sql`. Ele cria a estrutura de dados com Row Level Security (RLS), restringe o acesso à função de serviço e prepara o bucket privado de documentos.
2. Copie `.env.example` para `.env` e configure as variáveis:
   - `SUPABASE_URL`: endereço do projeto, como `https://seu-projeto.supabase.co`.
   - `SUPABASE_SECRET_KEY`: chave secreta do Supabase, usada exclusivamente no servidor. A variável `SUPABASE_SERVICE_ROLE_KEY` também é aceita para projetos que ainda utilizam a chave legada.
   - `CELLF_ADMIN_EMAIL`: e-mail exigido para entrar na aplicação.
   - `CELLF_APP_PASSWORD_HASH`: hash `scrypt` com salt da senha; a senha original nunca precisa ficar no repositório. `CELLF_APP_PASSWORD` continua aceito somente para compatibilidade com instalações antigas.
   - `CELLF_AUTH_SECRET`: segredo longo e aleatório usado para assinar a sessão.
3. Opcionalmente, personalize `SUPABASE_STATE_ID` e `SUPABASE_DOCUMENT_BUCKET` se precisar separar ambientes ou alterar o nome do bucket.
4. Reinicie o servidor e faça login com o e-mail e a senha configurados.

O navegador conversa apenas com as rotas da própria aplicação; a chave privilegiada permanece no servidor. As sessões internas e dos clientes usam cookies assinados `HttpOnly` separados. Documentos e fotos ficam no bucket privado e são acessados por URLs assinadas com validade limitada. A conta por CPF/PIN permite compras novas, mas ordens e compras antigas só aparecem após o proprietário confirmar a identidade do cliente e aprovar a vinculação em Configurações → Loja online. O PIN tem limite de tentativas; não o reutilize em outros serviços.

## Configurar a loja e as entregas

1. Em Produtos e estoque, edite cada produto destinado à vitrine, preencha a descrição e marque **Publicar este produto na loja online**. Somente itens com preço e estoque positivo aparecem.
2. Em Configurações → Loja online, cadastre horários futuros de entrega com a quantidade de vagas e salve as configurações. O frete da loja online é fixo em **R$ 6,00** para endereços de **Americana/SP**; retirada na loja é grátis.
3. O servidor confere se o CEP de entrega pertence a Americana/SP usando o [ViaCEP](https://viacep.com.br/). Não é necessária uma chave do Google Maps. Se a conferência do CEP estiver indisponível, a entrega não é finalizada até uma nova tentativa.
4. Em Configurações → Loja online, confirme pessoalmente a identidade de cada cliente antes de usar **Aprovar histórico**. O CPF e um PIN de quatro dígitos, por si só, não comprovam titularidade.

O frete fixo é validado e aplicado novamente no servidor antes de criar o pagamento, independentemente do valor mostrado no navegador. Não há armazenamento local de dados do cliente nem do carrinho; o carrinho dura apenas durante a visita. Os pedidos de orçamento limitam tamanho e quantidade das fotos e ficam em armazenamento privado.

### Publicação na Vercel

Cadastre as mesmas variáveis de ambiente nas configurações do projeto na Vercel e publique novamente. Nunca coloque `SUPABASE_SECRET_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CELLF_APP_PASSWORD`, `CELLF_APP_PASSWORD_HASH` ou `CELLF_AUTH_SECRET` em arquivos públicos, no JavaScript do navegador ou no repositório.

## Configurar pagamentos com Stripe

1. Conecte uma conta Stripe ao projeto pela Vercel Marketplace ou crie as chaves no painel da Stripe.
2. Configure `STRIPE_SECRET_KEY` somente no ambiente do servidor.
3. Na Stripe, crie um endpoint de webhook apontando para `https://cellf.com.br/api/stripe/webhook`.
4. Assine os eventos `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed` e `checkout.session.expired`.
5. Copie o segredo de assinatura do endpoint para `STRIPE_WEBHOOK_SECRET` na Vercel e faça uma nova publicação.

O PDV cria uma venda pendente antes de abrir o Checkout. A baixa do estoque, a entrega e a confirmação financeira só acontecem depois que o servidor valida o pagamento com a Stripe. As formas de pagamento habilitadas na conta — como cartão, Pix e carteiras compatíveis — são selecionadas dinamicamente pela própria Stripe. Nenhuma chave secreta ou dado de cartão é enviado ao JavaScript público da Cellf.

## Configurar a consulta de IMEI

1. Crie uma conta na Infosimples e obtenha o token.
2. Copie `.env.example` para `.env`.
3. Preencha `INFOSIMPLES_TOKEN`.
4. Reinicie o servidor.

O navegador chama apenas `POST /api/imei`; o token permanece no servidor. A URL da consulta pode ser ajustada com `INFOSIMPLES_ENDPOINT` caso a sua conta informe um endpoint diferente.

## Segurança dos dados

A tabela de estado utiliza RLS e não concede leitura ou escrita às funções públicas. Os documentos permanecem em um bucket privado, com limite de 10 MB por arquivo e validação de formato. Sem credenciais de Supabase ou sem os segredos da sessão, as rotas protegidas recusam o acesso em vez de recorrer a armazenamento local desprotegido.
