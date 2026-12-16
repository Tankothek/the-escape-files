const glossaryTerms = [
  ['Whitelist', '001'],
  ['Sniper bot', '002'],
  ['On-chain', '003'],
  ['Wallet', '027'],
  ['Fiat on-ramp', '028'],
  ['Watchlist', '029'],
  ['Bonding curve', '016'],
  ['Graduation', '018'],
  ['DEX', '019'],
  ['Creator fees', '006'],
  ['Presale', '022'],
  ['Buyback', '023']
];

const glossaryTranslations = {
  en: [
    ['Glossary', 'Recently opened'],
    ['Whitelist', 'A list of wallet addresses allowed to buy a token during a restricted launch.'],
    ['Sniper bot', 'A program that tries to buy a token as soon as trading opens.'],
    ['On-chain', 'Recorded or executed directly on a blockchain.'],
    ['Wallet', 'A tool for managing blockchain accounts and sending or receiving tokens.'],
    ['Fiat on-ramp', 'A service for buying crypto with traditional money, for example by card.'],
    ['Watchlist', 'A personal list of tokens or projects you want to follow.'],
    ['Bonding curve', 'A formula that sets a token’s price based on how many tokens have been bought or sold.'],
    ['Graduation', 'The move to the next trading stage once a launch meets its defined conditions.'],
    ['DEX', 'A decentralized exchange where trades are handled through smart contracts.'],
    ['Creator fees', 'The portion of trading fees allocated to a token’s creator.'],
    ['Presale', 'An offer to buy a token ahead of its public market launch.'],
    ['Buyback', 'A project’s purchase of its own tokens from the market.']
  ],
  de: [
    ['Begriffe erklärt', 'Zuletzt gelesen'],
    ['Whitelist', 'Eine Liste von Wallet-Adressen, die bei einem Start mit eingeschränktem Zugang kaufen dürfen.'],
    ['Sniper-Bot', 'Ein Programm, das versucht, einen Token direkt bei Handelsstart zu kaufen.'],
    ['On-Chain', 'Direkt auf einer Blockchain gespeichert oder ausgeführt.'],
    ['Wallet', 'Eine digitale Geldbörse, mit der du Blockchain-Konten verwaltest und Token sendest oder empfängst.'],
    ['Fiat-Onramp', 'Ein Dienst, mit dem du Kryptowährungen mit herkömmlichem Geld kaufst, etwa per Karte.'],
    ['Watchlist', 'Eine persönliche Beobachtungsliste für Token oder Projekte.'],
    ['Bonding Curve', 'Eine Preisformel, die den Tokenpreis anhand der bereits gekauften oder verkauften Menge bestimmt.'],
    ['Graduation', 'Der Wechsel in die nächste Handelsphase, sobald die festgelegten Startbedingungen erfüllt sind.'],
    ['DEX', 'Eine dezentrale Börse, die den Handel über Smart Contracts abwickelt.'],
    ['Creator Fees', 'Der Anteil der Handelsgebühren, der dem Ersteller eines Tokens zusteht.'],
    ['Presale', 'Der Vorverkauf eines Tokens vor seinem öffentlichen Handelsstart.'],
    ['Buyback', 'Der Rückkauf eigener Token durch ein Projekt am Markt.']
  ],
  es: [
    ['Glosario', 'Abierto recientemente'],
    ['Lista de permitidos', 'Lista de direcciones de billeteras autorizadas a comprar un token durante un lanzamiento restringido.'],
    ['Bot de compra instantánea', 'Programa que intenta comprar un token en cuanto comienza la negociación.'],
    ['En cadena', 'Registrado o ejecutado directamente en una cadena de bloques.'],
    ['Billetera', 'Herramienta para gestionar cuentas en una cadena de bloques y enviar o recibir tokens.'],
    ['Pasarela de dinero a cripto', 'Servicio para comprar cripto con dinero tradicional, por ejemplo con tarjeta.'],
    ['Lista de seguimiento', 'Lista personal de tokens o proyectos que quieres seguir.'],
    ['Curva de vinculación', 'Fórmula que determina el precio de un token según cuántas unidades se han comprado o vendido.'],
    ['Paso a la siguiente fase', 'Transición a la siguiente fase de negociación al cumplirse las condiciones del lanzamiento.'],
    ['DEX', 'Plataforma de intercambio descentralizada que opera mediante contratos inteligentes.'],
    ['Comisiones del creador', 'Parte de las comisiones de negociación que corresponde al creador del token.'],
    ['Preventa', 'Oferta para comprar un token antes de que empiece a negociarse públicamente.'],
    ['Recompra', 'Compra por parte de un proyecto de sus propios tokens en el mercado.']
  ],
  fr: [
    ['Glossaire', 'Consulté récemment'],
    ['Liste d’autorisation', 'Liste des adresses de portefeuilles autorisées à acheter un jeton lors d’un lancement restreint.'],
    ['Bot d’achat instantané', 'Programme qui tente d’acheter un jeton dès l’ouverture des échanges.'],
    ['Sur la blockchain', 'Enregistré ou exécuté directement sur une blockchain.'],
    ['Portefeuille', 'Outil qui permet de gérer des comptes sur une blockchain et d’envoyer ou de recevoir des jetons.'],
    ['Passerelle d’achat de cryptos', 'Service permettant d’acheter des cryptos avec de la monnaie classique, par exemple par carte.'],
    ['Liste de suivi', 'Liste personnelle de jetons ou de projets que vous souhaitez suivre.'],
    ['Courbe de prix', 'Formule qui fixe le prix d’un jeton selon le nombre de jetons achetés ou vendus.'],
    ['Passage à la phase suivante', 'Transition vers la phase d’échange suivante lorsque les conditions du lancement sont remplies.'],
    ['DEX', 'Plateforme d’échange décentralisée qui fonctionne au moyen de contrats intelligents.'],
    ['Frais reversés au créateur', 'Part des frais de transaction attribuée au créateur du jeton.'],
    ['Prévente', 'Offre d’achat d’un jeton avant son ouverture aux échanges publics.'],
    ['Rachat', 'Achat par un projet de ses propres jetons sur le marché.']
  ],
  pt: [
    ['Glossário', 'Aberto recentemente'],
    ['Lista de permissões', 'Lista de endereços de carteiras autorizadas a comprar um token durante um lançamento restrito.'],
    ['Robô de compra instantânea', 'Programa que tenta comprar um token assim que a negociação começa.'],
    ['Na blockchain', 'Registrado ou executado diretamente em uma blockchain.'],
    ['Carteira', 'Ferramenta para gerenciar contas em uma blockchain e enviar ou receber tokens.'],
    ['Conversão de moeda para cripto', 'Serviço para comprar criptomoedas com dinheiro tradicional, por exemplo, com cartão.'],
    ['Lista de acompanhamento', 'Lista pessoal de tokens ou projetos que você quer acompanhar.'],
    ['Curva de preço', 'Fórmula que define o preço de um token conforme a quantidade comprada ou vendida.'],
    ['Avanço para a próxima etapa', 'Mudança para a próxima etapa de negociação quando os requisitos do lançamento são cumpridos.'],
    ['DEX', 'Corretora descentralizada em que as negociações ocorrem por meio de contratos inteligentes.'],
    ['Taxas do criador', 'Parcela das taxas de negociação destinada ao criador do token.'],
    ['Pré-venda', 'Oferta para comprar um token antes do início da negociação pública.'],
    ['Recompra', 'Compra de tokens no mercado pelo próprio projeto que os emitiu.']
  ],
  tr: [
    ['Sözlük', 'Son açılan dosya'],
    ['İzin listesi', 'Kısıtlı bir lansmanda token satın almasına izin verilen cüzdan adreslerinin listesi.'],
    ['Keskin nişancı botu', 'Alım satım açılır açılmaz token almaya çalışan program.'],
    ['Zincir üstü', 'Doğrudan blokzincirde kaydedilen veya yürütülen işlem.'],
    ['Cüzdan', 'Blokzincir hesaplarını yönetmeye ve token gönderip almaya yarayan araç.'],
    ['İtibari parayla kripto alımı', 'Örneğin kart kullanarak geleneksel parayla kripto satın almanızı sağlayan hizmet.'],
    ['Takip listesi', 'Takip etmek istediğiniz token veya projelerin kişisel listesi.'],
    ['Fiyat eğrisi', 'Alınan veya satılan token miktarına göre fiyatı belirleyen formül.'],
    ['Bir sonraki aşamaya geçiş', 'Lansman koşulları karşılandığında bir sonraki alım satım aşamasına geçilmesi.'],
    ['DEX', 'İşlemlerin akıllı sözleşmelerle yürütüldüğü merkeziyetsiz borsa.'],
    ['Üreticiye ayrılan ücretler', 'Alım satım ücretlerinin tokenı oluşturan kişiye ayrılan kısmı.'],
    ['Ön satış', 'Halka açık alım satım başlamadan önce token satın alma teklifi.'],
    ['Geri alım', 'Bir projenin kendi tokenlarını piyasadan satın alması.']
  ],
  ru: [
    ['Глоссарий', 'Недавно открытое'],
    ['Список разрешённых адресов', 'Список кошельков, которым разрешено покупать токен на этапе ограниченного запуска.'],
    ['Бот-снайпер', 'Программа, которая пытается купить токен сразу после открытия торгов.'],
    ['Ончейн', 'Записано или выполнено непосредственно в блокчейне.'],
    ['Кошелёк', 'Инструмент для управления аккаунтами в блокчейне, отправки и получения токенов.'],
    ['Покупка криптовалюты за обычные деньги', 'Сервис для покупки криптовалюты за обычные деньги, например банковской картой.'],
    ['Список наблюдения', 'Личный список токенов или проектов, за которыми вы хотите следить.'],
    ['Кривая ценообразования', 'Формула, по которой цена токена меняется в зависимости от количества купленных или проданных токенов.'],
    ['Переход на новый этап', 'Переход к следующему этапу торгов после выполнения условий запуска.'],
    ['DEX', 'Децентрализованная биржа, где сделки выполняются через смарт-контракты.'],
    ['Комиссии для создателя', 'Часть торговых комиссий, которая начисляется создателю токена.'],
    ['Предпродажа', 'Возможность купить токен до начала открытых торгов.'],
    ['Обратный выкуп', 'Покупка проектом собственных токенов на рынке.']
  ],
  'zh-CN': [
    ['术语表', '最近打开'],
    ['白名单', '在受限发行阶段获准购买代币的钱包地址列表。'],
    ['抢购机器人', '尝试在交易开放后立即购买代币的程序。'],
    ['链上', '直接记录在区块链上或由区块链执行。'],
    ['钱包', '用于管理区块链账户并收发代币的工具。'],
    ['法币入金', '用银行卡等方式以法定货币购买加密货币的服务。'],
    ['关注列表', '记录你想跟踪的代币或项目的个人列表。'],
    ['联合曲线', '根据代币买入或卖出数量确定代币价格的公式。'],
    ['转入下一交易阶段', '达到设定的发行条件后进入下一交易阶段。'],
    ['DEX', '通过智能合约完成交易的去中心化交易所。'],
    ['创作者手续费分成', '交易手续费中分配给代币创建者的一部分。'],
    ['预售', '在代币公开交易前提供的购买机会。'],
    ['回购', '项目方从市场买回自己的代币。']
  ],
  ja: [
    ['用語集', '最近開いたファイル'],
    ['ホワイトリスト', '購入が制限されたローンチで、トークンを購入できるウォレットアドレスの一覧。'],
    ['スナイパーボット', '取引開始と同時にトークンの購入を試みるプログラム。'],
    ['オンチェーン', 'ブロックチェーン上で直接記録または実行されること。'],
    ['ウォレット', 'ブロックチェーンのアカウントを管理し、トークンを送受信するためのツール。'],
    ['法定通貨オンランプ', 'カード決済などで法定通貨から暗号資産を購入するサービス。'],
    ['ウォッチリスト', '動向を追いたいトークンやプロジェクトをまとめた自分用の一覧。'],
    ['ボンディングカーブ', '売買されたトークンの数量に応じて価格を決める数式。'],
    ['次の取引段階への移行', 'ローンチ時に定めた条件を満たした後、次の取引段階に進むこと。'],
    ['DEX', 'スマートコントラクトを通じて取引を行う分散型取引所。'],
    ['クリエイター手数料', '取引手数料のうち、トークンの作成者に配分される分。'],
    ['プレセール', '公開取引が始まる前にトークンを購入できる先行販売。'],
    ['買い戻し', 'プロジェクトが自ら発行したトークンを市場から購入すること。']
  ],
  ko: [
    ['용어집', '최근에 연 파일'],
    ['화이트리스트', '제한된 출시 기간에 토큰을 구매할 수 있는 지갑 주소 목록.'],
    ['스나이퍼 봇', '거래가 열리자마자 토큰을 구매하려는 프로그램.'],
    ['온체인', '블록체인에서 직접 기록되거나 실행되는 것.'],
    ['지갑', '블록체인 계정을 관리하고 토큰을 보내거나 받는 도구.'],
    ['법정화폐 온램프', '카드 결제 등의 방식으로 법정화폐를 사용해 암호화폐를 사는 서비스.'],
    ['관심 목록', '팔로우하려는 토큰이나 프로젝트를 모아 둔 개인 목록.'],
    ['본딩 커브', '매수 또는 매도된 토큰 수량에 따라 가격을 정하는 공식.'],
    ['다음 거래 단계로 전환', '출시 조건이 충족되면 다음 거래 단계로 넘어가는 것.'],
    ['DEX', '스마트 계약을 통해 거래가 이루어지는 탈중앙화 거래소.'],
    ['크리에이터 수수료', '거래 수수료 중 토큰을 만든 사람에게 배분되는 몫.'],
    ['사전 판매', '공개 거래가 시작되기 전에 토큰을 구매할 수 있는 판매 방식.'],
    ['바이백', '프로젝트가 시장에서 자체 토큰을 다시 사들이는 것.']
  ]
};

// Backfill from Files 001–040 and the eight published weekly articles (2026-11-29).
// Stable term IDs are independent of related File IDs; several terms can refer to one File.
const archiveGlossaryTerms = [
  {
    "english": "Token",
    "id": "token",
    "file": "001",
    "week": 1
  },
  {
    "english": "Blockchain",
    "id": "blockchain",
    "file": "003",
    "week": 1
  },
  {
    "english": "Smart contract",
    "id": "smart-contract",
    "file": "003",
    "week": 1
  },
  {
    "english": "Wallet address",
    "id": "wallet-address",
    "file": "004",
    "week": 1
  },
  {
    "english": "Multichain",
    "id": "multichain",
    "file": "012",
    "week": 3
  },
  {
    "english": "EVM",
    "id": "evm",
    "file": "020",
    "week": 4
  },
  {
    "english": "Launchpad",
    "id": "launchpad",
    "file": "021",
    "week": 5
  },
  {
    "english": "Migration",
    "id": "migration",
    "file": "037",
    "week": 8
  },
  {
    "english": "TGE",
    "id": "tge",
    "file": "021",
    "week": 5
  },
  {
    "english": "Utility",
    "id": "utility",
    "file": "024",
    "week": 5
  },
  {
    "english": "Burn",
    "id": "burn",
    "file": "025",
    "week": 5
  },
  {
    "english": "Token lock",
    "id": "token-lock",
    "file": "025",
    "week": 8
  },
  {
    "english": "Vesting",
    "id": "vesting",
    "file": "040",
    "week": 8
  },
  {
    "english": "Unlock",
    "id": "unlock",
    "file": "040",
    "week": 8
  },
  {
    "english": "Staking",
    "id": "staking",
    "file": null,
    "week": 8
  },
  {
    "english": "APY",
    "id": "apy",
    "file": null,
    "week": 5
  },
  {
    "english": "SOL",
    "id": "sol",
    "file": "038",
    "week": 8
  },
  {
    "english": "USDC / stablecoin",
    "id": "usdc",
    "file": "038",
    "week": 8
  },
  {
    "english": "Private key",
    "id": "private-key",
    "file": "035",
    "week": 7
  },
  {
    "english": "Recovery phrase",
    "id": "recovery-phrase",
    "file": "035",
    "week": 7
  },
  {
    "english": "Signless trading",
    "id": "signless-trading",
    "file": "030",
    "week": 6
  },
  {
    "english": "Cashback",
    "id": "cashback",
    "file": "009",
    "week": 2
  },
  {
    "english": "Market capitalisation",
    "id": "market-cap",
    "file": null,
    "week": 4
  },
  {
    "english": "Mainnet",
    "id": "mainnet",
    "file": null,
    "week": 8
  },
  {
    "english": "Telegram bot",
    "id": "telegram-bot",
    "file": "039",
    "week": 8
  },
  {
    "english": "Ticker",
    "id": "ticker",
    "file": null,
    "week": 3
  },
  {
    "english": "Liquidity / liquidity pool",
    "id": "liquidity",
    "file": null,
    "week": 4
  },
  {
    "english": "Trading volume",
    "id": "trading-volume",
    "file": "006",
    "week": 2
  },
  {
    "english": "Crypto bridge",
    "id": "crypto-bridge",
    "file": "041",
    "week": 9
  },
  {
    "english": "ETH",
    "id": "eth",
    "file": "042",
    "week": 9
  },
  {
    "english": "Base",
    "id": "base-network",
    "file": "042",
    "week": 9
  },
  {
    "english": "Receive estimate",
    "id": "receive-estimate",
    "file": "043",
    "week": 9
  },
  {
    "english": "Minimum received",
    "id": "minimum-received",
    "file": "043",
    "week": 9
  },
  {
    "english": "Estimated fees",
    "id": "estimated-fees",
    "file": "043",
    "week": 9
  },
  {
    "english": "Bridge history",
    "id": "bridge-history",
    "file": "044",
    "week": 9
  },
  {
    "english": "Delivered",
    "id": "bridge-delivered",
    "file": "044",
    "week": 9
  },
  {
    "english": "Token trade",
    "id": "token-trade",
    "file": "045",
    "week": 9
  },
  {
    "english": "Source and destination networks",
    "id": "bridge-networks",
    "file": "042",
    "week": 9
  },
  {
    "english": "Bridge quote",
    "id": "bridge-quote",
    "file": "043",
    "week": 9
  },
  {
    "english": "Beta version",
    "id": "beta-version",
    "file": null,
    "week": 9
  },
  {
    "english": "Software audit",
    "id": "software-audit",
    "file": "046",
    "week": 10
  },
  {
    "english": "Audit report",
    "id": "audit-report",
    "file": "046",
    "week": 10
  },
  {
    "english": "Audit scope",
    "id": "audit-scope",
    "file": "047",
    "week": 10
  },
  {
    "english": "$ESC",
    "id": "escape-token",
    "file": "047",
    "week": 10
  }
];
const archiveGlossaryTranslations = {
  "en": [
    [
      "Token",
      "A digital unit recorded on a blockchain that can be transferred or traded. Its uses depend on the project; creating a token does not automatically give it useful features."
    ],
    [
      "Blockchain",
      "A shared digital record maintained by a network of computers. It records transactions according to the network’s rules."
    ],
    [
      "Smart contract",
      "A program on a blockchain that carries out predefined rules, such as checking who may buy. Its name does not mean it is a legal contract or free of errors."
    ],
    [
      "Wallet address",
      "A public identifier used to receive tokens on a particular network. It is not the secret key that authorizes transfers."
    ],
    [
      "Multichain",
      "Working with several blockchain networks. A token or balance on one network is not automatically available on the others."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine: the environment that runs Ethereum smart contracts. EVM-compatible networks can run similar programs, while remaining separate networks."
    ],
    [
      "Launchpad",
      "A platform for creating tokens and making them available for their initial trading phase."
    ],
    [
      "Migration",
      "A technical move to another trading system. In this series it follows the bonding-curve phase; the token stays on its existing network."
    ],
    [
      "TGE",
      "Token Generation Event: the event when a project issues its tokens. Distribution and public trading may happen at different times, depending on the project."
    ],
    [
      "Utility",
      "What a token can actually be used for, such as paying for a service or accessing a feature. Announced uses still need to be implemented."
    ],
    [
      "Burn",
      "Making tokens permanently unusable, for example by sending them to an inaccessible address. A buyback alone does not burn tokens."
    ],
    [
      "Token lock",
      "A restriction on using a specific token amount under agreed rules. In an on-chain time lock, tokens are deposited into a program and held until a set time. Buying tokens does not automatically lock them."
    ],
    [
      "Vesting",
      "A schedule that makes an allocated token amount available over time. Tokens may first be deposited into a program that enforces it. This can reserve future payments; it does not guarantee their value."
    ],
    [
      "Unlock",
      "The point when previously restricted tokens become available under the applicable rules. An unlock does not mean the recipient sells them."
    ],
    [
      "Staking",
      "Depositing or committing tokens under a program’s rules, potentially for rewards. Network staking helps secure a blockchain; project reward programs can work differently. Withdrawal rules and rewards depend on the program."
    ],
    [
      "APY",
      "Annual Percentage Yield: an annualised rate including assumed compounding of rewards. It is not a guaranteed euro return; token prices and program conditions can change."
    ],
    [
      "SOL",
      "The native currency of the Solana network. It is used, among other things, to pay network transaction fees. SOL is different from project tokens issued on Solana."
    ],
    [
      "USDC / stablecoin",
      "USDC is a token issued by Circle and designed to track the US dollar. Such tokens are called stablecoins. Its value in euros can change with the exchange rate; the peg is not a blanket guarantee of safety."
    ],
    [
      "Private key",
      "A secret cryptographic key used to authorize transactions from a blockchain account. Anyone with it can control the associated assets. Never share it with support."
    ],
    [
      "Recovery phrase",
      "Secret recovery words, also called a seed phrase, that can restore access to a wallet and its keys. Keep them private: anyone with the words may gain control of the wallet."
    ],
    [
      "Signless trading",
      "In EscapeHub’s usage, trading without a separate wallet confirmation window each time. The trade still takes place on-chain; check token, amount and fees before submitting."
    ],
    [
      "Cashback",
      "A rebate paid back to a user. Here it means a creator’s fee share can be returned to traders under the platform’s rules; it is not a refund of the whole trade."
    ],
    [
      "Market capitalisation",
      "Token price multiplied by circulating token supply. Using the total supply gives a different measure. This calculated value is not the money actually invested or available to withdraw."
    ],
    [
      "Mainnet",
      "A blockchain’s live network, where transactions use real assets. A test network is used for trials. Being live on mainnet does not by itself prove a program is safe."
    ],
    [
      "Telegram bot",
      "A program that performs tasks in Telegram, such as greeting members or showing links. Its capabilities and permissions depend on how it is configured."
    ],
    [
      "Ticker",
      "A token’s short symbol, such as SOL or ZDX. Several tokens can share a symbol, so it does not uniquely identify a token."
    ],
    [
      "Liquidity / liquidity pool",
      "Liquidity describes how easily an asset can be traded without greatly moving its price. A liquidity pool holds assets used by a decentralized trading program to facilitate swaps."
    ],
    [
      "Trading volume",
      "The total value or amount traded over a stated period. It is different from the platform’s fee revenue or a creator’s income."
    ],
    [
      "Crypto bridge",
      "A tool for moving crypto assets from one supported blockchain network to another."
    ],
    [
      "ETH",
      "ETH stands for Ether, the native currency of Ethereum. You can also hold ETH and pay network fees with it on Base. Each network has its own balance."
    ],
    [
      "Base",
      "Base is a blockchain network built on Ethereum. It uses ETH for its fees. When a bridge lists Base as the sending network, the funds start on Base."
    ],
    [
      "Receive estimate",
      "The amount the bridge currently expects to deliver on the destination network. The number can change when the preview updates."
    ],
    [
      "Minimum received",
      "The lowest amount the bridge preview shows for a transfer to go through on the quoted terms. A separate estimate shows what you are expected to receive."
    ],
    [
      "Estimated fees",
      "The preview of what the bridge transfer is expected to cost. That figure can change when the preview updates."
    ],
    [
      "Bridge history",
      "The list of past and ongoing transfers made with the bridge. Open an entry to check the networks used and the transfer status."
    ],
    [
      "Delivered",
      "The label EscapeHub shows when the bridge reports that the transfer has reached the destination network. Check your balance on that network to see the funds there."
    ],
    [
      "Token trade",
      "An exchange in which you use one asset to buy another. In the example, the bridge moves your funds to the receiving network. A separate trade from the token’s page buys the token."
    ],
    [
      "Source and destination networks",
      "The source network is where the funds start. The destination network is where they are supposed to arrive."
    ],
    [
      "Bridge quote",
      "The bridge’s proposed terms for a specific transfer. The preview can show the expected amount, the minimum amount and estimated fees."
    ],
    [
      "Beta version",
      "A version of an app that people can try while it is still being tested. Their feedback helps the team find what needs fixing before wider release."
    ],
    [
      "Software audit",
      "A structured review in which specialists look for problems in a defined part of the software. Coverage is limited to the parts and versions that were reviewed."
    ],
    [
      "Audit report",
      "A document that records what was reviewed and what the reviewers found. It can also show whether a reported issue was checked again after a fix."
    ],
    [
      "Audit scope",
      "The list of components and versions that an audit covers. Check it to see which questions that report can answer."
    ],
    [
      "$ESC",
      "The symbol for EscapeHub’s ESCAPE token. The Hacken report in File 047 refers to this token’s code on Ethereum."
    ]
  ],
  "de": [
    [
      "Token",
      "Eine digitale Einheit auf einer Blockchain, die sich übertragen oder handeln lässt. Ihr Nutzen hängt vom Projekt ab; allein durch die Erstellung entstehen noch keine nützlichen Funktionen."
    ],
    [
      "Blockchain",
      "Ein gemeinsames digitales Register, das ein Netzwerk von Computern führt. Es erfasst Transaktionen nach den Regeln des jeweiligen Netzwerks."
    ],
    [
      "Smart Contract",
      "Ein Programm auf einer Blockchain, das festgelegte Regeln ausführt, etwa eine Kaufberechtigung prüft. Der Name bedeutet weder einen juristischen Vertrag noch Fehlerfreiheit."
    ],
    [
      "Wallet-Adresse",
      "Eine öffentliche Kennung, an die du Token im jeweiligen Netzwerk empfangen kannst. Sie ist nicht der geheime Schlüssel, der Übertragungen erlaubt."
    ],
    [
      "Multichain",
      "Die Nutzung mehrerer Blockchain-Netzwerke. Ein Token oder Guthaben auf einem Netzwerk ist dadurch nicht automatisch auch auf den anderen verfügbar."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine: die Umgebung, die Ethereum-Smart-Contracts ausführt. EVM-kompatible Netzwerke können ähnliche Programme ausführen, bleiben aber eigene Netzwerke."
    ],
    [
      "Launchpad",
      "Eine Plattform, über die Projekte Token erstellen und für eine erste Handelsphase anbieten können."
    ],
    [
      "Migration",
      "Der technische Wechsel zu einem anderen Handelssystem. In dieser Reihe folgt er auf die Bonding-Curve-Phase; der Token bleibt auf seinem bisherigen Netzwerk."
    ],
    [
      "TGE",
      "Token Generation Event: der Zeitpunkt, zu dem ein Projekt seine Token ausgibt. Verteilung und öffentlicher Handel können je nach Projekt zu anderen Zeitpunkten beginnen."
    ],
    [
      "Utility",
      "Der konkrete Nutzen eines Tokens, etwa eine Dienstleistung zu bezahlen oder eine Funktion zu verwenden. Angekündigte Anwendungen müssen erst umgesetzt werden."
    ],
    [
      "Burn",
      "Token dauerhaft unbrauchbar machen, etwa durch Senden an eine nicht zugängliche Adresse. Ein Rückkauf allein verbrennt keine Token."
    ],
    [
      "Token-Lock",
      "Eine Sperre für eine bestimmte Token-Menge nach festgelegten Regeln. Bei einer zeitlichen On-Chain-Sperre werden Token in ein Programm eingezahlt und bis zum Termin gehalten. Ein Kauf sperrt Token nicht automatisch."
    ],
    [
      "Vesting",
      "Ein Zeitplan, nach dem eine zugeteilte Token-Menge nach und nach verfügbar wird. Dafür können Token vorab in ein Programm eingezahlt werden, das den Plan durchsetzt. So lassen sich künftige Zahlungen reservieren; ihr Wert ist damit nicht garantiert."
    ],
    [
      "Unlock",
      "Die Freigabe zuvor gesperrter Token nach den geltenden Regeln. Die Freigabe bedeutet nicht, dass die empfangende Person ihre Token verkauft."
    ],
    [
      "Staking",
      "Token nach den Regeln eines Programms hinterlegen oder binden, gegebenenfalls gegen Belohnungen. Netzwerk-Staking hilft, eine Blockchain abzusichern; Belohnungsprogramme einzelner Projekte können anders funktionieren. Auszahlungen und Belohnungen hängen vom Programm ab."
    ],
    [
      "APY",
      "Annual Percentage Yield: eine auf ein Jahr hochgerechnete Ertragsrate mit angenommener Wiederanlage der Belohnungen. Sie garantiert keinen Ertrag in Euro; Tokenpreise und Programmbedingungen können sich ändern."
    ],
    [
      "SOL",
      "Die eigene Währung des Solana-Netzwerks. Damit werden unter anderem Netzwerkgebühren bezahlt. SOL ist von Projekt-Token zu unterscheiden, die auf Solana ausgegeben werden."
    ],
    [
      "USDC / Stablecoin",
      "USDC ist ein von Circle ausgegebener Token, der den US-Dollar abbilden soll. Solche Token heißen Stablecoins. Der Euro-Wert kann sich mit dem Wechselkurs ändern; die Bindung ist keine pauschale Sicherheitsgarantie."
    ],
    [
      "Privater Schlüssel",
      "Ein geheimer kryptografischer Schlüssel, der Transaktionen eines Blockchain-Kontos erlaubt. Wer ihn besitzt, kann über die zugehörigen Werte verfügen. Teile ihn niemals mit dem Support."
    ],
    [
      "Wiederherstellungswörter",
      "Geheime Wörter, auch Seed Phrase genannt, mit denen sich der Zugang zu einer Wallet und ihren Schlüsseln wiederherstellen lässt. Halte sie privat: Wer sie kennt, kann die Wallet übernehmen."
    ],
    [
      "Signless Trading",
      "Bei EscapeHub: Handel ohne ein zusätzliches Wallet-Bestätigungsfenster bei jedem Kauf oder Verkauf. Die Transaktion läuft weiterhin auf der Blockchain. Prüfe Token, Betrag und Gebühren vor dem Absenden."
    ],
    [
      "Cashback",
      "Eine Rückvergütung an Nutzer. Hier kann der Gebührenanteil des Erstellers nach den Plattformregeln an Händler zurückfließen; nicht der gesamte Handelsbetrag."
    ],
    [
      "Marktkapitalisierung",
      "Tokenpreis mal umlaufende Token-Menge. Mit der Gesamtmenge ergibt sich eine andere Kennzahl. Dieser Rechenwert ist weder das tatsächlich investierte Geld noch ein auszahlbares Guthaben."
    ],
    [
      "Mainnet",
      "Das aktive Blockchain-Netzwerk, in dem Transaktionen echte Werte verwenden. Ein Testnetz dient zum Ausprobieren. Ein Programm ist nicht allein deshalb sicher, weil es im Mainnet läuft."
    ],
    [
      "Telegram-Bot",
      "Ein Programm, das Aufgaben in Telegram übernimmt, etwa Mitglieder begrüßt oder Links anzeigt. Funktionen und Berechtigungen hängen von seiner Einrichtung ab."
    ],
    [
      "Ticker",
      "Das kurze Symbol eines Tokens, etwa SOL oder ZDX. Mehrere Token können dasselbe Symbol haben; es identifiziert einen Token daher nicht eindeutig."
    ],
    [
      "Liquidität / Liquiditätspool",
      "Liquidität beschreibt, wie leicht sich ein Wert ohne große Preisänderung handeln lässt. Ein Liquiditätspool hält Werte bereit, über die ein dezentrales Handelsprogramm Tauschgeschäfte abwickelt."
    ],
    [
      "Handelsvolumen",
      "Der gesamte Wert oder die Menge aller Geschäfte in einem angegebenen Zeitraum. Es ist von den Gebühreneinnahmen der Plattform und dem Einkommen der Ersteller zu unterscheiden."
    ],
    [
      "Krypto-Bridge",
      "Ein Werkzeug, mit dem sich Kryptoguthaben von einem unterstützten Blockchain-Netzwerk in ein anderes übertragen lässt."
    ],
    [
      "ETH",
      "ETH steht für Ether, die Währung des Ethereum-Netzwerks. Auch auf Base kannst du ETH halten und damit Netzwerkgebühren bezahlen. Jedes Netzwerk hat einen eigenen Kontostand."
    ],
    [
      "Base",
      "Base ist ein Blockchain-Netzwerk, das auf Ethereum aufbaut. Die Gebühren zahlst du in ETH. Steht Base in der Bridge als Sendenetzwerk, kommt das Guthaben von Base."
    ],
    [
      "Geschätzter Empfangsbetrag",
      "Der Betrag, der laut aktueller Vorschau im Zielnetzwerk ankommen soll. Bei einer neuen Vorschau kann sich der Wert ändern."
    ],
    [
      "Mindestempfangsbetrag",
      "Der kleinste Betrag in der Bridge-Vorschau, zu dem die Übertragung nach den angezeigten Bedingungen ausgeführt werden kann. Die Schätzung zeigt separat den erwarteten Betrag."
    ],
    [
      "Geschätzte Gebühren",
      "Die voraussichtlichen Kosten der Übertragung über die Bridge. Bei einer neuen Vorschau kann sich der Wert ändern."
    ],
    [
      "Bridge-Verlauf",
      "Die Liste bisheriger und laufender Übertragungen über die Bridge. In einem Eintrag siehst du die beteiligten Netzwerke und den Status der Übertragung."
    ],
    [
      "Zugestellt",
      "So kennzeichnet EscapeHub eine Übertragung, die laut Bridge das Zielnetzwerk erreicht hat. Dort kannst du im Guthaben nachsehen, ob der Betrag sichtbar ist."
    ],
    [
      "Token-Handel",
      "Bei einem Handel setzt du einen Vermögenswert ein, um einen anderen zu kaufen. Im Beispiel bringt die Bridge dein Guthaben ins Zielnetzwerk. Den Token kaufst du in einem eigenen Schritt auf seiner Seite."
    ],
    [
      "Start- und Zielnetzwerk",
      "Im Startnetzwerk liegt das Guthaben vor der Übertragung. Im Zielnetzwerk soll es ankommen."
    ],
    [
      "Bridge-Angebot",
      "Die von der Bridge angezeigten Bedingungen für eine konkrete Übertragung. Die Vorschau kann den erwarteten Betrag, den Mindestbetrag und die geschätzten Gebühren zeigen."
    ],
    [
      "Beta-Version",
      "Eine App-Version, die man während der Testphase ausprobieren kann. Rückmeldungen helfen dem Team dabei, Fehler vor einer breiteren Veröffentlichung zu finden."
    ],
    [
      "Software-Audit",
      "Eine systematische Prüfung, bei der Fachleute einen festgelegten Teil der Software auf Probleme untersuchen. Die Aussage gilt für die geprüften Teile und Versionen."
    ],
    [
      "Auditbericht",
      "Das Dokument hält fest, was geprüft und was dabei festgestellt wurde. Es kann auch zeigen, ob ein gemeldetes Problem nach einer Korrektur erneut geprüft wurde."
    ],
    [
      "Prüfumfang",
      "Die Liste der Teile und Versionen, die ein Audit abdeckt. Sie zeigt dir, welche Fragen der Bericht beantworten kann."
    ],
    [
      "$ESC",
      "Das Kürzel für den ESCAPE-Token von EscapeHub. Der Hacken-Bericht in File 047 bezieht sich auf den Code dieses Tokens auf Ethereum."
    ]
  ],
  "es": [
    [
      "Token",
      "Unidad digital registrada en una cadena de bloques que se puede transferir o negociar. Su utilidad depende del proyecto y no aparece automáticamente al crearla."
    ],
    [
      "Cadena de bloques",
      "Registro digital compartido mantenido por una red de ordenadores. Registra transacciones según las reglas de la red."
    ],
    [
      "Contrato inteligente",
      "Programa en una cadena de bloques que ejecuta reglas definidas, como comprobar quién puede comprar. El nombre no implica un contrato jurídico ni ausencia de errores."
    ],
    [
      "Dirección de billetera",
      "Identificador público para recibir tokens en una red concreta. No es la clave secreta que autoriza transferencias."
    ],
    [
      "Multicadena",
      "Uso de varias redes de cadena de bloques. Un token o saldo en una red no está disponible automáticamente en las demás."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine: entorno que ejecuta contratos inteligentes de Ethereum. Las redes compatibles pueden ejecutar programas similares, pero siguen siendo redes separadas."
    ],
    [
      "Launchpad",
      "Plataforma que permite crear tokens y ofrecerlos en su fase inicial de negociación."
    ],
    [
      "Migración",
      "Cambio técnico a otro sistema de negociación. En esta serie sigue a la curva de precios; el token permanece en su red."
    ],
    [
      "TGE",
      "Token Generation Event: momento en que un proyecto emite sus tokens. La distribución y la negociación pública pueden comenzar en momentos diferentes."
    ],
    [
      "Utilidad",
      "Uso concreto de un token, como pagar un servicio o acceder a una función. Los usos anunciados aún deben implementarse."
    ],
    [
      "Quema",
      "Hacer que los tokens sean inutilizables de forma permanente, por ejemplo enviándolos a una dirección inaccesible. Una recompra por sí sola no los quema."
    ],
    [
      "Bloqueo de tokens",
      "Restricción sobre una cantidad concreta de tokens según ciertas reglas. En un bloqueo temporal en cadena se depositan en un programa hasta una fecha. Comprar no los bloquea automáticamente."
    ],
    [
      "Vesting",
      "Calendario que hace disponible una asignación de tokens gradualmente. Pueden depositarse antes en un programa que aplica el calendario. Reserva pagos futuros, sin garantizar su valor."
    ],
    [
      "Desbloqueo",
      "Momento en que tokens restringidos pasan a estar disponibles según las reglas. No significa que su destinatario los venda."
    ],
    [
      "Staking",
      "Depositar o comprometer tokens según las reglas de un programa, quizá a cambio de recompensas. El staking de red ayuda a asegurar una cadena; los programas de proyectos pueden funcionar de otra forma. Retiros y recompensas dependen del programa."
    ],
    [
      "APY",
      "Rendimiento porcentual anual que incluye una reinversión supuesta de las recompensas. No garantiza ganancias en euros: precios y condiciones pueden cambiar."
    ],
    [
      "SOL",
      "Moneda nativa de Solana, usada entre otras cosas para pagar comisiones de red. Es distinta de los tokens de proyectos emitidos en Solana."
    ],
    [
      "USDC / stablecoin",
      "Token emitido por Circle diseñado para seguir al dólar estadounidense. Estos tokens se llaman stablecoins. Su valor en euros puede cambiar y la vinculación no garantiza seguridad total."
    ],
    [
      "Clave privada",
      "Clave criptográfica secreta que autoriza transacciones de una cuenta. Quien la posee puede controlar sus activos. Nunca la compartas con soporte."
    ],
    [
      "Frase de recuperación",
      "Palabras secretas, también llamadas frase semilla, que permiten recuperar una billetera y sus claves. Quien las conozca puede tomar el control: mantenlas privadas."
    ],
    [
      "Negociación sin ventanas de firma",
      "En EscapeHub, negociar sin una confirmación de billetera adicional en cada operación. La transacción sigue en cadena; revisa token, importe y comisiones antes de enviarla."
    ],
    [
      "Cashback",
      "Devolución parcial al usuario. Aquí la parte del creador puede devolverse a los operadores según las reglas; no se devuelve toda la operación."
    ],
    [
      "Capitalización de mercado",
      "Precio del token multiplicado por su cantidad en circulación. Usar la cantidad total da otra medida. No es dinero realmente invertido ni un saldo retirable."
    ],
    [
      "Mainnet",
      "Red activa de una cadena de bloques donde se usan activos reales. Una red de pruebas sirve para experimentar. Funcionar en mainnet no demuestra por sí solo seguridad."
    ],
    [
      "Bot de Telegram",
      "Programa que realiza tareas en Telegram, como dar la bienvenida o mostrar enlaces. Sus funciones y permisos dependen de su configuración."
    ],
    [
      "Símbolo del token",
      "Abreviatura como SOL o ZDX. Varios tokens pueden compartirla, por lo que no identifica uno de forma única."
    ],
    [
      "Liquidez / fondo de liquidez",
      "La liquidez indica la facilidad de negociar un activo sin mover mucho su precio. Un fondo reúne activos para que un programa descentralizado facilite intercambios."
    ],
    [
      "Volumen de negociación",
      "Valor o cantidad total negociada durante un periodo indicado. Se distingue de las comisiones de la plataforma y de los ingresos del creador."
    ],
    [
      "Puente cripto",
      "Herramienta para transferir criptoactivos entre redes blockchain compatibles."
    ],
    [
      "ETH",
      "ETH significa Ether, la moneda de Ethereum. También puedes guardar ETH y pagar comisiones de red con él en Base. Cada red tiene su propio saldo."
    ],
    [
      "Base",
      "Base es una red de cadena de bloques construida sobre Ethereum. Sus comisiones se pagan en ETH. Si Base aparece como red de envío en un puente, los fondos salen de Base."
    ],
    [
      "Importe estimado a recibir",
      "El importe que el puente espera entregar en la red de destino según la vista previa actual. Puede cambiar al actualizarla."
    ],
    [
      "Importe mínimo a recibir",
      "El importe más bajo que muestra el puente para completar la transferencia en las condiciones indicadas. La estimación muestra por separado el importe esperado."
    ],
    [
      "Comisiones estimadas",
      "El coste previsto de la transferencia mediante el puente. Puede cambiar al actualizar la vista previa."
    ],
    [
      "Historial del puente",
      "La lista de transferencias anteriores y en curso realizadas con el puente. Abre un registro para consultar las redes y el estado de la transferencia."
    ],
    [
      "Entregado",
      "La etiqueta que muestra EscapeHub cuando el puente informa de que la transferencia ha llegado a la red de destino. Consulta tu saldo en esa red para ver los fondos."
    ],
    [
      "Operación con tokens",
      "Un intercambio en el que usas un activo para comprar otro. En el ejemplo, el puente lleva tus fondos a la red de destino. El token se compra en una operación aparte desde su página."
    ],
    [
      "Red de origen y red de destino",
      "La red de origen es donde están los fondos al principio. La red de destino es donde deben llegar."
    ],
    [
      "Cotización del puente",
      "Las condiciones que propone el puente para una transferencia concreta. La vista previa puede mostrar el importe esperado, el mínimo y las comisiones estimadas."
    ],
    [
      "Versión beta",
      "Una versión de la aplicación que se puede probar durante la fase de pruebas. Los comentarios ayudan al equipo a detectar fallos antes de un lanzamiento más amplio."
    ],
    [
      "Auditoría de software",
      "Una revisión sistemática en la que especialistas buscan problemas en una parte definida del software. Abarca las partes y versiones revisadas."
    ],
    [
      "Informe de auditoría",
      "Documento que recoge qué se revisó y qué encontraron los especialistas. También puede indicar si volvieron a revisar un problema tras corregirlo."
    ],
    [
      "Alcance de la auditoría",
      "Lista de componentes y versiones que abarca una auditoría. Sirve para saber qué preguntas puede responder el informe."
    ],
    [
      "$ESC",
      "Símbolo del token ESCAPE de EscapeHub. El informe de Hacken del File 047 se refiere al código de ese token en Ethereum."
    ]
  ],
  "fr": [
    [
      "Jeton",
      "Unité numérique inscrite sur une blockchain, transférable ou échangeable. Son utilité dépend du projet et ne découle pas automatiquement de sa création."
    ],
    [
      "Blockchain",
      "Registre numérique partagé tenu par un réseau d’ordinateurs. Il enregistre les transactions selon les règles du réseau."
    ],
    [
      "Contrat intelligent",
      "Programme sur une blockchain qui applique des règles définies, par exemple vérifier qui peut acheter. Son nom ne garantit ni valeur juridique ni absence d’erreurs."
    ],
    [
      "Adresse de portefeuille",
      "Identifiant public permettant de recevoir des jetons sur un réseau donné. Ce n’est pas la clé secrète qui autorise les transferts."
    ],
    [
      "Multichaîne",
      "Utilisation de plusieurs réseaux blockchain. Un jeton ou un solde sur un réseau n’est pas automatiquement disponible sur les autres."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine : environnement qui exécute les contrats intelligents Ethereum. Les réseaux compatibles peuvent exécuter des programmes similaires tout en restant distincts."
    ],
    [
      "Launchpad",
      "Plateforme permettant de créer des jetons et de les proposer dans leur première phase d’échange."
    ],
    [
      "Migration",
      "Passage technique à un autre système d’échange. Dans cette série, il suit la courbe de prix ; le jeton reste sur son réseau."
    ],
    [
      "TGE",
      "Token Generation Event : événement où un projet émet ses jetons. La distribution et les échanges publics peuvent commencer à d’autres moments."
    ],
    [
      "Utilité",
      "Ce qu’un jeton permet concrètement de faire, comme payer un service ou accéder à une fonction. Les usages annoncés doivent encore être mis en œuvre."
    ],
    [
      "Burn",
      "Rendre des jetons définitivement inutilisables, par exemple en les envoyant à une adresse inaccessible. Un rachat seul ne les détruit pas."
    ],
    [
      "Verrouillage de jetons",
      "Restriction sur une quantité précise selon des règles définies. Un verrouillage temporel sur chaîne dépose les jetons dans un programme jusqu’à une date. Un achat ne les verrouille pas automatiquement."
    ],
    [
      "Vesting",
      "Calendrier rendant progressivement disponible une allocation de jetons. Ceux-ci peuvent être déposés dans un programme qui applique le calendrier. Cela réserve des paiements futurs sans garantir leur valeur."
    ],
    [
      "Déverrouillage",
      "Moment où des jetons jusque-là bloqués deviennent disponibles selon les règles. Cela ne signifie pas que leur destinataire les vend."
    ],
    [
      "Staking",
      "Dépôt ou engagement de jetons selon les règles d’un programme, avec d’éventuelles récompenses. Le staking réseau aide à sécuriser une blockchain ; les programmes de projets peuvent différer. Retraits et récompenses dépendent du programme."
    ],
    [
      "APY",
      "Taux de rendement annualisé incluant un réinvestissement supposé des récompenses. Aucun gain en euros n’est garanti : cours et conditions peuvent changer."
    ],
    [
      "SOL",
      "Monnaie native de Solana, utilisée notamment pour payer les frais du réseau. Elle est distincte des jetons de projets émis sur Solana."
    ],
    [
      "USDC / stablecoin",
      "Jeton émis par Circle conçu pour suivre le dollar américain. Ces jetons sont appelés stablecoins. La valeur en euros peut varier et cet ancrage ne garantit pas une sécurité totale."
    ],
    [
      "Clé privée",
      "Clé cryptographique secrète autorisant les transactions d’un compte. Quiconque la détient peut contrôler les actifs associés. Ne la communiquez jamais au support."
    ],
    [
      "Phrase de récupération",
      "Mots secrets, aussi appelés phrase de sauvegarde, permettant de restaurer un portefeuille et ses clés. Gardez-les privés : leur détenteur peut prendre le contrôle du portefeuille."
    ],
    [
      "Échanges sans fenêtre de signature",
      "Chez EscapeHub, échanges sans fenêtre de confirmation supplémentaire du portefeuille à chaque opération. La transaction reste sur chaîne ; vérifiez jeton, montant et frais avant l’envoi."
    ],
    [
      "Cashback",
      "Remboursement partiel à l’utilisateur. Ici, la part des frais du créateur peut être rendue aux traders selon les règles ; pas le montant total de l’opération."
    ],
    [
      "Capitalisation boursière",
      "Prix du jeton multiplié par la quantité en circulation. Employer la quantité totale donne un autre indicateur. Ce n’est ni l’argent réellement investi ni un solde retirable."
    ],
    [
      "Mainnet",
      "Réseau actif d’une blockchain utilisant de vrais actifs. Un réseau de test sert aux essais. Une présence sur mainnet ne prouve pas la sécurité d’un programme."
    ],
    [
      "Bot Telegram",
      "Programme exécutant des tâches dans Telegram, comme accueillir des membres ou afficher des liens. Fonctions et autorisations dépendent de sa configuration."
    ],
    [
      "Symbole du jeton",
      "Abréviation telle que SOL ou ZDX. Plusieurs jetons peuvent partager le même symbole ; il ne suffit pas à les identifier."
    ],
    [
      "Liquidité / pool de liquidité",
      "La liquidité indique la facilité d’échanger un actif sans modifier fortement son prix. Un pool détient les actifs utilisés par un programme décentralisé pour les échanges."
    ],
    [
      "Volume d’échange",
      "Valeur ou quantité totale échangée sur une période donnée. À distinguer des frais perçus par la plateforme et du revenu du créateur."
    ],
    [
      "Pont crypto",
      "Outil permettant de transférer des cryptoactifs entre deux réseaux blockchain compatibles."
    ],
    [
      "ETH",
      "ETH désigne l’ether, la monnaie d’Ethereum. Sur Base aussi, vous pouvez détenir de l’ETH et l’utiliser pour payer les frais de réseau. Chaque réseau a son propre solde."
    ],
    [
      "Base",
      "Base est un réseau de blockchain construit sur Ethereum. Les frais s’y paient en ETH. Si Base est indiqué comme réseau d’envoi dans un pont, les fonds partent de Base."
    ],
    [
      "Montant estimé à recevoir",
      "Le montant que le pont prévoit de livrer sur le réseau de destination. Ce chiffre peut changer lorsque l’aperçu est actualisé."
    ],
    [
      "Montant minimal à recevoir",
      "Le plus petit montant affiché par le pont pour qu’un transfert aboutisse aux conditions indiquées. Le montant attendu est estimé séparément."
    ],
    [
      "Frais estimés",
      "Le coût prévu d’un transfert par le pont. Ce chiffre peut changer lorsque l’aperçu est actualisé."
    ],
    [
      "Historique du pont",
      "La liste des transferts passés et en cours effectués avec le pont. Ouvrez une entrée pour consulter les réseaux utilisés et l’état du transfert."
    ],
    [
      "Livré",
      "Le statut qu’affiche EscapeHub lorsque le pont indique que le transfert a atteint le réseau de destination. Consultez votre solde sur ce réseau pour y voir les fonds."
    ],
    [
      "Échange de tokens",
      "Une opération dans laquelle on utilise un actif pour en acheter un autre. Dans l’exemple, le pont transfère les fonds vers le réseau de destination. Le token s’achète séparément depuis sa page."
    ],
    [
      "Réseaux de départ et de destination",
      "Le réseau de départ est celui où se trouvent les fonds au début. Le réseau de destination est celui où ils doivent arriver."
    ],
    [
      "Offre de transfert du pont",
      "Les conditions proposées par le pont pour un transfert précis. L’aperçu peut indiquer le montant attendu, le minimum et les frais estimés."
    ],
    [
      "Version bêta",
      "Une version de l’application que l’on peut essayer pendant les tests. Les retours aident l’équipe à repérer les problèmes avant une diffusion plus large."
    ],
    [
      "Audit logiciel",
      "Un examen structuré dans lequel des spécialistes recherchent des problèmes dans une partie définie du logiciel. Il porte sur les parties et versions examinées."
    ],
    [
      "Rapport d’audit",
      "Un document qui indique ce qui a été examiné et les constats des spécialistes. Il peut aussi préciser si un problème a été vérifié de nouveau après une correction."
    ],
    [
      "Périmètre de l’audit",
      "La liste des composants et des versions couverts par un audit. Elle indique à quelles questions le rapport peut répondre."
    ],
    [
      "$ESC",
      "Le symbole du token ESCAPE d’EscapeHub. Le rapport de Hacken cité dans le File 047 porte sur le code de ce token sur Ethereum."
    ]
  ],
  "pt": [
    [
      "Token",
      "Unidade digital registrada numa blockchain que pode ser transferida ou negociada. Sua utilidade depende do projeto e não surge automaticamente com a criação."
    ],
    [
      "Blockchain",
      "Registro digital compartilhado mantido por uma rede de computadores. Registra transações conforme as regras da rede."
    ],
    [
      "Contrato inteligente",
      "Programa numa blockchain que executa regras definidas, como verificar quem pode comprar. O nome não implica contrato jurídico nem ausência de erros."
    ],
    [
      "Endereço de carteira",
      "Identificador público para receber tokens numa rede específica. Não é a chave secreta que autoriza transferências."
    ],
    [
      "Multichain",
      "Uso de várias redes blockchain. Um token ou saldo numa rede não fica automaticamente disponível nas outras."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine: ambiente que executa contratos inteligentes Ethereum. Redes compatíveis podem executar programas semelhantes, mas continuam separadas."
    ],
    [
      "Launchpad",
      "Plataforma para criar tokens e disponibilizá-los na fase inicial de negociação."
    ],
    [
      "Migração",
      "Mudança técnica para outro sistema de negociação. Nesta série ocorre após a curva de preço; o token permanece na sua rede."
    ],
    [
      "TGE",
      "Token Generation Event: evento em que um projeto emite seus tokens. Distribuição e negociação pública podem começar em outros momentos."
    ],
    [
      "Utilidade",
      "Uso concreto de um token, como pagar um serviço ou acessar uma função. Usos anunciados ainda precisam ser implementados."
    ],
    [
      "Queima",
      "Tornar tokens permanentemente inutilizáveis, por exemplo enviando-os a um endereço inacessível. Uma recompra sozinha não os queima."
    ],
    [
      "Bloqueio de tokens",
      "Restrição sobre uma quantidade específica conforme regras definidas. Num bloqueio temporal em blockchain, os tokens são depositados num programa até uma data. Comprar não os bloqueia automaticamente."
    ],
    [
      "Vesting",
      "Cronograma que disponibiliza gradualmente uma alocação de tokens. Eles podem ser depositados antes num programa que aplica o cronograma. Isso reserva pagamentos futuros sem garantir seu valor."
    ],
    [
      "Desbloqueio",
      "Momento em que tokens antes restritos ficam disponíveis conforme as regras. Não significa que o destinatário os vende."
    ],
    [
      "Staking",
      "Depositar ou comprometer tokens conforme as regras de um programa, possivelmente por recompensas. Staking de rede ajuda a proteger uma blockchain; programas de projetos podem funcionar de outra forma. Saques e recompensas dependem do programa."
    ],
    [
      "APY",
      "Rendimento percentual anual incluindo uma reinversão presumida das recompensas. Não garante ganhos em euros: preços e condições podem mudar."
    ],
    [
      "SOL",
      "Moeda nativa de Solana, usada entre outras coisas para pagar taxas da rede. É diferente dos tokens de projetos emitidos em Solana."
    ],
    [
      "USDC / stablecoin",
      "Token emitido pela Circle projetado para acompanhar o dólar americano. Esses tokens são stablecoins. Seu valor em euros pode variar e a vinculação não garante segurança total."
    ],
    [
      "Chave privada",
      "Chave criptográfica secreta que autoriza transações de uma conta. Quem a possui pode controlar os ativos associados. Nunca a compartilhe com suporte."
    ],
    [
      "Frase de recuperação",
      "Palavras secretas, também chamadas frase-semente, que restauram uma carteira e suas chaves. Mantenha-as privadas: quem as conhece pode controlar a carteira."
    ],
    [
      "Negociação sem janela de assinatura",
      "Na EscapeHub, negociar sem uma janela adicional de confirmação da carteira a cada operação. A transação continua na blockchain; confira token, valor e taxas antes de enviar."
    ],
    [
      "Cashback",
      "Devolução parcial ao usuário. Aqui, a parte das taxas do criador pode voltar aos traders conforme as regras; não é a devolução do valor total negociado."
    ],
    [
      "Capitalização de mercado",
      "Preço do token multiplicado pela quantidade em circulação. Usar a quantidade total dá outra medida. Não representa dinheiro realmente investido nem saldo disponível para saque."
    ],
    [
      "Mainnet",
      "Rede ativa de uma blockchain, com ativos reais. Uma rede de testes serve para experiências. Estar na mainnet não comprova por si só a segurança de um programa."
    ],
    [
      "Bot do Telegram",
      "Programa que realiza tarefas no Telegram, como receber membros ou mostrar links. Funções e permissões dependem da configuração."
    ],
    [
      "Símbolo do token",
      "Abreviação como SOL ou ZDX. Vários tokens podem compartilhar o símbolo; ele não identifica um token de forma única."
    ],
    [
      "Liquidez / pool de liquidez",
      "Liquidez descreve a facilidade de negociar um ativo sem alterar muito seu preço. Um pool reúne ativos usados por um programa descentralizado para facilitar trocas."
    ],
    [
      "Volume de negociação",
      "Valor ou quantidade total negociada num período indicado. É diferente das taxas recebidas pela plataforma e da renda do criador."
    ],
    [
      "Ponte cripto",
      "Ferramenta para transferir criptoativos entre redes blockchain compatíveis."
    ],
    [
      "ETH",
      "ETH significa Ether, a moeda do Ethereum. Na Base também é possível guardar ETH e usá-lo para pagar taxas de rede. Cada rede tem seu próprio saldo."
    ],
    [
      "Base",
      "Base é uma rede blockchain construída sobre o Ethereum. Suas taxas são pagas em ETH. Se a ponte indicar Base como a rede de envio, os fundos saem da Base."
    ],
    [
      "Valor estimado a receber",
      "O valor que a ponte espera entregar na rede de destino. Ele pode mudar quando a prévia é atualizada."
    ],
    [
      "Valor mínimo a receber",
      "O menor valor exibido pela ponte para que a transferência ocorra nas condições mostradas. O valor esperado aparece em uma estimativa separada."
    ],
    [
      "Taxas estimadas",
      "O custo previsto da transferência pela ponte. O valor pode mudar quando a prévia é atualizada."
    ],
    [
      "Histórico da ponte",
      "A lista de transferências anteriores e em andamento feitas pela ponte. Abra um registro para ver as redes usadas e o status da transferência."
    ],
    [
      "Entregue",
      "O status que a EscapeHub mostra quando a ponte informa que a transferência chegou à rede de destino. Consulte seu saldo nessa rede para ver os fundos."
    ],
    [
      "Negociação de tokens",
      "Uma troca em que você usa um ativo para comprar outro. No exemplo, a ponte leva os fundos à rede de destino. A compra do token é feita separadamente na página dele."
    ],
    [
      "Redes de origem e destino",
      "A rede de origem é onde os fundos estão no início. A rede de destino é onde devem chegar."
    ],
    [
      "Cotação da ponte",
      "As condições propostas pela ponte para uma transferência específica. A prévia pode mostrar o valor esperado, o mínimo e as taxas estimadas."
    ],
    [
      "Versão beta",
      "Uma versão do aplicativo que pode ser experimentada durante os testes. O retorno dos usuários ajuda a equipe a identificar falhas antes de um lançamento mais amplo."
    ],
    [
      "Auditoria de software",
      "Uma revisão estruturada em que especialistas procuram problemas em uma parte definida do software. Ela abrange as partes e versões examinadas."
    ],
    [
      "Relatório de auditoria",
      "Um documento que registra o que foi analisado e o que os especialistas encontraram. Também pode mostrar se um problema foi verificado novamente depois de uma correção."
    ],
    [
      "Escopo da auditoria",
      "A lista de componentes e versões que uma auditoria cobre. Ela mostra quais perguntas o relatório pode responder."
    ],
    [
      "$ESC",
      "Símbolo do token ESCAPE da EscapeHub. O relatório da Hacken no File 047 se refere ao código desse token na Ethereum."
    ]
  ],
  "tr": [
    [
      "Token",
      "Blokzincirde kaydedilen, aktarılabilen veya alınıp satılabilen dijital birim. Kullanımı projeye bağlıdır; oluşturulması kendiliğinden yararlı özellikler sağlamaz."
    ],
    [
      "Blokzincir",
      "Bir bilgisayar ağının tuttuğu ortak dijital kayıt. İşlemleri ağın kurallarına göre kaydeder."
    ],
    [
      "Akıllı sözleşme",
      "Blokzincirde önceden belirlenmiş kuralları, örneğin satın alma iznini uygulayan program. Adı hukuki sözleşme veya hatasızlık anlamına gelmez."
    ],
    [
      "Cüzdan adresi",
      "Belirli bir ağda token almak için kullanılan herkese açık kimlik. Aktarımı onaylayan gizli anahtar değildir."
    ],
    [
      "Çoklu zincir",
      "Birden fazla blokzincir ağı kullanımı. Bir ağdaki token veya bakiye diğerlerinde otomatik olarak kullanılamaz."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine: Ethereum akıllı sözleşmelerini çalıştıran ortam. Uyumlu ağlar benzer programları çalıştırabilir, ancak ayrı ağlar olarak kalır."
    ],
    [
      "Launchpad",
      "Token oluşturmak ve ilk alım satım aşamasında sunmak için platform."
    ],
    [
      "Geçiş",
      "Başka bir alım satım sistemine teknik geçiş. Bu seride fiyat eğrisi aşamasını izler; token aynı ağda kalır."
    ],
    [
      "TGE",
      "Token Generation Event: projenin tokenlarını çıkardığı olay. Dağıtım ve halka açık işlemler farklı zamanlarda başlayabilir."
    ],
    [
      "Kullanım alanı",
      "Bir tokenın hizmet ödemesi veya bir özelliğe erişim gibi somut kullanımı. Duyurulan kullanımların ayrıca uygulanması gerekir."
    ],
    [
      "Yakım",
      "Tokenları örneğin erişilemez adrese göndererek kalıcı olarak kullanılamaz hale getirmek. Geri alım tek başına yakım değildir."
    ],
    [
      "Token kilidi",
      "Belirli miktarda tokenın kurallarla kısıtlanması. Zincir üstü zaman kilidinde tokenlar bir programa yatırılır ve tarihe kadar tutulur. Satın alma otomatik kilitlemez."
    ],
    [
      "Vesting",
      "Ayrılmış token miktarını zamanla kullanılabilir yapan takvim. Tokenlar bu takvimi uygulayan programa önceden yatırılabilir. Gelecek ödemeleri ayırır, değerlerini garanti etmez."
    ],
    [
      "Kilit açılması",
      "Kısıtlanmış tokenların kurallara göre kullanılabilir hale gelmesi. Alıcının tokenları sattığı anlamına gelmez."
    ],
    [
      "Staking",
      "Olası ödüller için bir programın kurallarına göre token yatırmak veya bağlamak. Ağ staking’i blokzinciri güvenceye almaya yardımcı olur; proje programları farklı olabilir. Çekim ve ödüller programa bağlıdır."
    ],
    [
      "APY",
      "Ödüllerin yeniden yatırıldığı varsayımıyla hesaplanan yıllık bileşik getiri oranı. Euro cinsinden kazanç garantisi değildir; fiyatlar ve koşullar değişebilir."
    ],
    [
      "SOL",
      "Solana ağının yerel para birimi; ağ işlem ücretlerinde de kullanılır. Solana üzerinde çıkarılan proje tokenlarından farklıdır."
    ],
    [
      "USDC / sabit coin",
      "Circle tarafından çıkarılan, ABD dolarını izlemeyi amaçlayan token. Bu tür tokenlara sabit coin denir. Euro değeri değişebilir; dolar bağlantısı genel güvenlik garantisi değildir."
    ],
    [
      "Özel anahtar",
      "Bir blokzincir hesabının işlemlerini onaylayan gizli kriptografik anahtar. Elinde tutan kişi varlıkları kontrol edebilir. Destekle asla paylaşmayın."
    ],
    [
      "Kurtarma kelimeleri",
      "Cüzdana ve anahtarlarına erişimi geri getiren gizli kelimeler, seed phrase olarak da bilinir. Bilen kişi cüzdanı kontrol edebilir; gizli tutun."
    ],
    [
      "İmza penceresiz işlem",
      "EscapeHub’da her işlem için ayrı cüzdan onay penceresi olmadan alım satım. İşlem yine zincir üstündedir; göndermeden tokenı, miktarı ve ücretleri kontrol edin."
    ],
    [
      "Cashback",
      "Kullanıcıya yapılan kısmi iade. Burada üreticinin ücret payı kurallara göre işlem yapanlara dönebilir; tüm işlem tutarı iade edilmez."
    ],
    [
      "Piyasa değeri",
      "Token fiyatının dolaşımdaki miktarla çarpımı. Toplam miktar kullanılırsa farklı ölçü elde edilir. Gerçekte yatırılmış para veya çekilebilir bakiye değildir."
    ],
    [
      "Ana ağ",
      "Gerçek varlıklarla işlem yapılan canlı blokzincir ağı. Test ağı denemeler içindir. Ana ağda olmak tek başına program güvenliğini kanıtlamaz."
    ],
    [
      "Telegram botu",
      "Telegram’da üye karşılama veya bağlantı gösterme gibi işleri yapan program. İşlev ve izinleri ayarlarına bağlıdır."
    ],
    [
      "Token sembolü",
      "SOL veya ZDX gibi kısa simge. Birden fazla token aynı sembolü kullanabilir; tek başına benzersiz kimlik değildir."
    ],
    [
      "Likidite / likidite havuzu",
      "Likidite, fiyatı fazla değiştirmeden işlem yapabilme kolaylığıdır. Havuz, merkeziyetsiz programın takas için kullandığı varlıkları tutar."
    ],
    [
      "İşlem hacmi",
      "Belirtilen dönemde alınıp satılan toplam değer veya miktar. Platformun ücret geliri ya da üreticinin kazancı değildir."
    ],
    [
      "Kripto köprüsü",
      "Kripto varlıkları desteklenen blok zinciri ağları arasında aktaran bir araç."
    ],
    [
      "ETH",
      "ETH, Ethereum’un kendi para birimi olan Ether’i ifade eder. Base ağında da ETH tutabilir ve ağ ücretlerini onunla ödeyebilirsiniz. Her ağın bakiyesi ayrıdır."
    ],
    [
      "Base",
      "Base, Ethereum üzerine kurulu bir blokzincir ağıdır. Ağ ücretleri ETH ile ödenir. Köprüde gönderim ağı Base ise para Base ağından çıkar."
    ],
    [
      "Tahmini alım tutarı",
      "Köprünün güncel önizlemeye göre hedef ağa ulaştırmayı beklediği tutar. Önizleme yenilenince değişebilir."
    ],
    [
      "Alınacak asgari tutar",
      "Köprünün gösterilen koşullarla tamamlanacak aktarım için önizlemede gösterdiği en düşük tutar. Beklenen tutar ayrı bir tahminde gösterilir."
    ],
    [
      "Tahmini ücretler",
      "Köprü üzerinden yapılan aktarımın beklenen maliyeti. Önizleme yenilenince değişebilir."
    ],
    [
      "Köprü geçmişi",
      "Köprü üzerinden yapılan geçmiş ve devam eden aktarımların listesi. Kullanılan ağları ve aktarımın durumunu görmek için bir kaydı açın."
    ],
    [
      "Teslim edildi",
      "Köprü aktarımın hedef ağa ulaştığını bildirdiğinde EscapeHub’ın gösterdiği durum. Parayı görmek için o ağdaki bakiyenizi kontrol edin."
    ],
    [
      "Token alım satımı",
      "Bir varlığı kullanarak başka bir varlık satın alma işlemi. Örnekte köprü paranızı hedef ağa taşır. Token, kendi sayfasından başlatılan ayrı bir işlemle alınır."
    ],
    [
      "Kaynak ağ ve hedef ağ",
      "Kaynak ağ, paranın başlangıçta bulunduğu ağdır. Hedef ağ, paranın ulaşması beklenen ağdır."
    ],
    [
      "Köprü teklifi",
      "Köprünün belirli bir aktarım için sunduğu koşullardır. Önizleme beklenen tutarı, asgari tutarı ve tahmini ücretleri gösterebilir."
    ],
    [
      "Beta sürümü",
      "Test aşamasında denenebilen uygulama sürümüdür. Geri bildirimler ekibin daha geniş yayından önce sorunları saptamasına yardımcı olur."
    ],
    [
      "Yazılım denetimi",
      "Uzmanların yazılımın belirli bir bölümünde sorun aradığı sistemli bir inceleme. Denetim incelenen bölümleri ve sürümleri kapsar."
    ],
    [
      "Denetim raporu",
      "Nelerin incelendiğini ve uzmanların neler bulduğunu kaydeden belge. Bir sorun giderildikten sonra yeniden kontrol edilip edilmediğini de gösterebilir."
    ],
    [
      "Denetim kapsamı",
      "Denetimin kapsadığı bileşenlerin ve sürümlerin listesi. Raporun hangi sorulara yanıt verebildiğini gösterir."
    ],
    [
      "$ESC",
      "EscapeHub’ın ESCAPE tokeninin simgesi. File 047’deki Hacken raporu bu tokenin Ethereum ağındaki koduyla ilgilidir."
    ]
  ],
  "ru": [
    [
      "Токен",
      "Цифровая единица в блокчейне, которую можно передавать или продавать. Её применение зависит от проекта и не возникает автоматически при создании."
    ],
    [
      "Блокчейн",
      "Общий цифровой реестр, который ведёт сеть компьютеров. В нём записываются транзакции по правилам сети."
    ],
    [
      "Смарт-контракт",
      "Программа в блокчейне, выполняющая заданные правила, например проверку права покупки. Название не означает юридический договор или отсутствие ошибок."
    ],
    [
      "Адрес кошелька",
      "Публичный идентификатор для получения токенов в определённой сети. Это не секретный ключ, разрешающий переводы."
    ],
    [
      "Мультичейн",
      "Работа с несколькими блокчейнами. Токен или баланс одной сети не становится автоматически доступным в других."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine — среда выполнения смарт-контрактов Ethereum. Совместимые сети могут выполнять похожие программы, оставаясь отдельными сетями."
    ],
    [
      "Лаунчпад",
      "Платформа для создания токенов и их предложения на начальном этапе торгов."
    ],
    [
      "Миграция",
      "Технический переход в другую торговую систему. В этой серии он следует за кривой ценообразования; токен остаётся в своей сети."
    ],
    [
      "TGE",
      "Token Generation Event — событие выпуска токенов проектом. Распределение и открытые торги могут начинаться в другое время."
    ],
    [
      "Применение токена",
      "Конкретное использование токена, например оплата услуги или доступ к функции. Объявленные возможности ещё нужно реализовать."
    ],
    [
      "Сжигание",
      "Безвозвратное исключение токенов из использования, например отправкой на недоступный адрес. Обратный выкуп сам по себе не является сжиганием."
    ],
    [
      "Блокировка токенов",
      "Ограничение использования определённого количества по заданным правилам. При блокировке до даты токены вносят в программу. Покупка сама по себе их не блокирует."
    ],
    [
      "Вестинг",
      "График постепенного предоставления выделенных токенов. Их можно заранее внести в программу, исполняющую график. Так резервируют будущие выплаты, но не гарантируют их стоимость."
    ],
    [
      "Разблокировка",
      "Момент, когда ограниченные токены становятся доступны по правилам. Это не означает, что получатель их продаёт."
    ],
    [
      "Стейкинг",
      "Внесение или закрепление токенов по правилам программы, возможно за вознаграждение. Сетевой стейкинг помогает защищать блокчейн; программы проектов могут работать иначе. Вывод и награды зависят от программы."
    ],
    [
      "APY",
      "Годовая доходность с предполагаемым реинвестированием наград. Это не гарантия прибыли в евро: цены и условия могут измениться."
    ],
    [
      "SOL",
      "Собственная валюта сети Solana, используемая в том числе для сетевых комиссий. Отличается от токенов проектов, выпущенных в Solana."
    ],
    [
      "USDC / стейблкоин",
      "Токен компании Circle, предназначенный для отслеживания доллара США. Такие токены называют стейблкоинами. Стоимость в евро меняется с курсом; привязка не гарантирует полной безопасности."
    ],
    [
      "Приватный ключ",
      "Секретный криптографический ключ для подтверждения транзакций счёта. Его обладатель может распоряжаться активами. Никогда не передавайте его поддержке."
    ],
    [
      "Фраза восстановления",
      "Секретные слова, также seed-фраза, для восстановления кошелька и ключей. Тот, кто их знает, может получить контроль над кошельком. Храните их в тайне."
    ],
    [
      "Торговля без окна подписи",
      "В EscapeHub — торговля без отдельного подтверждения кошелька при каждой сделке. Транзакция всё равно проходит в блокчейне; проверьте токен, сумму и комиссии перед отправкой."
    ],
    [
      "Кешбэк",
      "Частичный возврат пользователю. Здесь доля комиссии создателя может возвращаться трейдерам по правилам платформы; не вся сумма сделки."
    ],
    [
      "Рыночная капитализация",
      "Цена токена, умноженная на количество в обращении. Общее количество даёт другой показатель. Это не реально вложенные деньги и не доступный для вывода баланс."
    ],
    [
      "Основная сеть",
      "Рабочая сеть блокчейна с реальными активами. Тестовая сеть служит для испытаний. Работа в основной сети сама по себе не доказывает безопасность программы."
    ],
    [
      "Telegram-бот",
      "Программа для задач в Telegram, например приветствия участников и показа ссылок. Функции и разрешения зависят от настройки."
    ],
    [
      "Тикер",
      "Краткий символ токена, например SOL или ZDX. Разные токены могут иметь одинаковый символ; он не уникален."
    ],
    [
      "Ликвидность / пул ликвидности",
      "Ликвидность показывает, насколько легко торговать активом без сильного изменения цены. Пул хранит активы для обменов через децентрализованную программу."
    ],
    [
      "Объём торгов",
      "Общая стоимость или количество сделок за указанный период. Отличается от комиссионной выручки платформы и дохода создателя."
    ],
    [
      "Криптомост",
      "Инструмент для перевода криптоактивов между поддерживаемыми блокчейн-сетями."
    ],
    [
      "ETH",
      "ETH — это эфир, собственная валюта сети Ethereum. В сети Base тоже можно хранить ETH и оплачивать им комиссии. У каждой сети свой баланс."
    ],
    [
      "Base",
      "Base — это блокчейн-сеть, построенная на Ethereum. Комиссии в ней оплачиваются в ETH. Если в мосте сетью отправления указана Base, средства поступают из Base."
    ],
    [
      "Ожидаемая сумма к получению",
      "Сумма, которую мост по текущему расчёту доставит в сеть назначения. При обновлении расчёта она может измениться."
    ],
    [
      "Минимальная сумма к получению",
      "Наименьшая сумма, показанная в предварительном расчёте для перевода на указанных условиях. Ожидаемая сумма рассчитывается отдельно."
    ],
    [
      "Предварительная оценка комиссий",
      "Ожидаемая стоимость перевода через мост. Она может измениться при обновлении предварительного расчёта."
    ],
    [
      "История моста",
      "Список прошлых и текущих переводов через мост. Откройте запись, чтобы увидеть использованные сети и статус перевода."
    ],
    [
      "Доставлено",
      "Статус, который EscapeHub показывает, когда мост сообщает о поступлении перевода в сеть назначения. Проверьте баланс в этой сети, чтобы увидеть средства."
    ],
    [
      "Сделка с токеном",
      "Обмен, при котором один актив используется для покупки другого. В примере мост переводит средства в сеть назначения. Токен покупают отдельной сделкой на его странице."
    ],
    [
      "Сети отправления и назначения",
      "В сети отправления средства находятся до перевода. В сеть назначения они должны поступить."
    ],
    [
      "Предварительный расчёт моста",
      "Условия, которые мост предлагает для конкретного перевода. В расчёте могут быть указаны ожидаемая и минимальная суммы, а также предполагаемые комиссии."
    ],
    [
      "Бета-версия",
      "Версия приложения, которую можно попробовать во время тестирования. Отзывы помогают команде найти ошибки до более широкого выпуска."
    ],
    [
      "Аудит программного обеспечения",
      "Систематическая проверка, при которой специалисты ищут проблемы в определённой части программы. Аудит охватывает проверенные части и версии."
    ],
    [
      "Отчёт об аудите",
      "Документ, где описано, что проверили и что нашли специалисты. В нём также могут указать, проверили ли проблему повторно после исправления."
    ],
    [
      "Объём аудита",
      "Список компонентов и версий, которые охватывает аудит. Он показывает, на какие вопросы отвечает отчёт."
    ],
    [
      "$ESC",
      "Обозначение токена ESCAPE от EscapeHub. Отчёт Hacken из File 047 касается кода этого токена в сети Ethereum."
    ]
  ],
  "zh-CN": [
    [
      "代币",
      "记录在区块链上、可转移或交易的数字单位。用途取决于项目；创建代币并不会自动赋予实用功能。"
    ],
    [
      "区块链",
      "由计算机网络共同维护的数字账本，按网络规则记录交易。"
    ],
    [
      "智能合约",
      "区块链上按预设规则运行的程序，例如检查购买权限。名称不代表法律合同，也不保证没有错误。"
    ],
    [
      "钱包地址",
      "用于在特定网络接收代币的公开标识，不是授权转账的秘密密钥。"
    ],
    [
      "多链",
      "使用多个区块链网络。一条链上的代币或余额不会自动在其他链上可用。"
    ],
    [
      "EVM",
      "以太坊虚拟机，即执行以太坊智能合约的环境。兼容网络可以运行类似程序，但仍是独立网络。"
    ],
    [
      "代币发行平台",
      "用于创建代币并提供初始交易阶段的平台。"
    ],
    [
      "迁移",
      "技术上切换到另一交易系统。本系列指联合曲线阶段之后的切换，代币仍留在原网络。"
    ],
    [
      "TGE",
      "Token Generation Event，即项目发行代币的事件。分发及公开交易可能在不同时间开始。"
    ],
    [
      "实际用途",
      "代币的具体用途，例如支付服务或使用功能。已宣布的用途仍需实际实现。"
    ],
    [
      "销毁",
      "使代币永久无法使用，例如发送到无法访问的地址。回购本身不会销毁代币。"
    ],
    [
      "代币锁定",
      "按规则限制特定数量代币的使用。链上定期锁定时，将代币存入程序并持有至指定日期。购买不会自动锁定代币。"
    ],
    [
      "归属期 / Vesting",
      "按时间逐步释放已分配代币的计划。可先将代币存入执行该计划的程序，以预留未来付款，但不保证其价值。"
    ],
    [
      "解锁",
      "受限代币按规则变得可用的时间点。解锁不代表接收者卖出了代币。"
    ],
    [
      "质押",
      "按程序规则存入或承诺代币，可能获得奖励。网络质押帮助保障区块链安全；项目奖励计划可能不同。提现和奖励取决于具体程序。"
    ],
    [
      "APY",
      "年化收益率，包含假设将奖励再投入所产生的复利。不保证欧元收益；代币价格和规则可能改变。"
    ],
    [
      "SOL",
      "Solana 网络的原生货币，也用于支付网络交易费用。它与在 Solana 上发行的项目代币不同。"
    ],
    [
      "USDC / 稳定币",
      "Circle 发行、旨在跟踪美元价值的代币。这类代币称为稳定币。其欧元价值可能随汇率改变，锚定不等于全面的安全保证。"
    ],
    [
      "私钥",
      "授权区块链账户交易的秘密加密密钥。持有者可控制关联资产，切勿向客服提供。"
    ],
    [
      "恢复助记词",
      "可恢复钱包及密钥的秘密词组，也称种子短语。知道这些词的人可能控制钱包，必须保密。"
    ],
    [
      "免确认窗口交易",
      "在 EscapeHub 中，指每次交易无需单独的钱包确认窗口。交易仍在链上执行；提交前检查代币、金额和费用。"
    ],
    [
      "返现",
      "向用户返还部分款项。在这里，创建者的手续费分成可按平台规则返还交易者，并非退还整笔交易金额。"
    ],
    [
      "市值",
      "代币价格乘以流通数量。使用总供应量会得到另一指标。该数值不是实际投入资金，也不是可提现余额。"
    ],
    [
      "主网",
      "使用真实资产进行交易的正式区块链网络。测试网用于试验。程序在主网上运行本身不能证明其安全。"
    ],
    [
      "Telegram 机器人",
      "在 Telegram 中执行欢迎成员、显示链接等任务的程序。功能和权限取决于配置。"
    ],
    [
      "代币简称",
      "如 SOL 或 ZDX 的简短符号。不同代币可能使用相同符号，因此不能唯一识别代币。"
    ],
    [
      "流动性 / 流动性池",
      "流动性指交易资产而不显著改变价格的难易程度。流动性池存放资产，供去中心化程序完成兑换。"
    ],
    [
      "交易量",
      "指定时期内交易的总价值或数量，与平台手续费收入和创建者收入不同。"
    ],
    [
      "跨链桥",
      "在受支持的区块链网络之间转移加密资产的工具。"
    ],
    [
      "ETH",
      "ETH 指以太币，是 Ethereum 网络的原生货币。在 Base 上也可以持有 ETH 并用它支付网络费用。各网络的余额单独计算。"
    ],
    [
      "Base",
      "Base 是一个构建在 Ethereum 之上的区块链网络，使用 ETH 支付网络费用。如果跨链桥显示发送网络为 Base，资金就从 Base 转出。"
    ],
    [
      "预计到账金额",
      "跨链桥按当前预览预计会送达目标网络的金额。刷新预览后，这个数字可能变化。"
    ],
    [
      "最低到账金额",
      "按预览显示的条件完成跨链转账时，预览所列的最低金额。预计到账金额会单独显示。"
    ],
    [
      "预估费用",
      "跨链转账预计要花的费用。刷新预览后，费用预估可能变化。"
    ],
    [
      "跨链桥历史记录",
      "通过跨链桥发起的既往和进行中的转账列表。打开一条记录，即可查看所用网络和转账状态。"
    ],
    [
      "已送达",
      "跨链桥报告转账已到达目标网络时，EscapeHub 会显示这个状态。要查看资金，请检查该网络上的余额。"
    ],
    [
      "代币交易",
      "用一种资产购买另一种资产的操作。示例中，跨链桥把资金转到目标网络。购买代币需要在该代币的页面单独交易。"
    ],
    [
      "来源网络和目标网络",
      "来源网络是资金原先所在的网络。目标网络是资金应该到达的网络。"
    ],
    [
      "跨链报价",
      "跨链桥为某笔转账给出的条件。预览可显示预计到账金额、最低到账金额和预估费用。"
    ],
    [
      "测试版",
      "应用在测试期间供人试用的版本。反馈能帮助团队在更广泛发布前找出问题。"
    ],
    [
      "软件审计",
      "专家按计划检查软件的指定部分，寻找问题。审计范围限于已检查的部分和版本。"
    ],
    [
      "审计报告",
      "记录审计范围和审计发现的文档。报告也可能说明某个问题修复后是否复查过。"
    ],
    [
      "审计范围",
      "审计涵盖的组件和版本清单。它能告诉你这份报告可以回答哪些问题。"
    ],
    [
      "$ESC",
      "EscapeHub 的 ESCAPE 代币符号。File 047 中的 Hacken 报告审查 Ethereum 上这个代币的代码。"
    ]
  ],
  "ja": [
    [
      "トークン",
      "ブロックチェーンに記録され、送付や取引ができるデジタル単位。用途はプロジェクト次第で、作成だけで便利な機能が生まれるわけではありません。"
    ],
    [
      "ブロックチェーン",
      "コンピューターのネットワークが共同で管理するデジタル台帳。ネットワークの規則に従って取引を記録します。"
    ],
    [
      "スマートコントラクト",
      "購入資格の確認など、決められた規則を実行するブロックチェーン上のプログラム。法律上の契約や無欠陥を意味する名前ではありません。"
    ],
    [
      "ウォレットアドレス",
      "特定のネットワークでトークンを受け取るための公開識別子。送付を承認する秘密鍵ではありません。"
    ],
    [
      "マルチチェーン",
      "複数のブロックチェーンを利用すること。あるネットワークのトークンや残高が他でも自動的に使えるわけではありません。"
    ],
    [
      "EVM",
      "Ethereum Virtual Machine。Ethereumのスマートコントラクトを実行する環境です。互換ネットワークも似たプログラムを実行できますが、それぞれ別のネットワークです。"
    ],
    [
      "ローンチパッド",
      "トークンを作成し、最初の取引段階で提供するためのプラットフォーム。"
    ],
    [
      "移行",
      "別の取引システムへの技術的な切り替え。このシリーズでは価格曲線の段階後を指し、トークンは元のネットワークに残ります。"
    ],
    [
      "TGE",
      "Token Generation Event。プロジェクトがトークンを発行するイベントです。配布や公開取引の開始時期は別の場合があります。"
    ],
    [
      "実用性",
      "サービスの支払いや機能へのアクセスなど、トークンの具体的な用途。発表された用途には実装が必要です。"
    ],
    [
      "バーン",
      "アクセス不能なアドレスへの送付などで、トークンを永久に使用不能にすること。買い戻しだけではバーンになりません。"
    ],
    [
      "トークンロック",
      "決められた規則による特定数量の使用制限。オンチェーンの期限付きロックでは、プログラムに預けて指定日まで保持します。購入だけで自動ロックされるわけではありません。"
    ],
    [
      "ベスティング",
      "割り当てられたトークンが時間とともに利用可能になる計画。実行プログラムに事前入金して将来の支払いを確保できますが、価値は保証されません。"
    ],
    [
      "アンロック",
      "制限されていたトークンが規則に従って利用可能になること。受取人が売却するという意味ではありません。"
    ],
    [
      "ステーキング",
      "プログラムの規則に従ってトークンを預けたり拘束したりし、報酬を得る場合がある仕組み。ネットワークの安全性を支えるものと、プロジェクトの報酬制度は異なる場合があります。引き出し条件と報酬は制度次第です。"
    ],
    [
      "APY",
      "報酬の再投資を仮定した複利を含む年換算利回り。ユーロでの利益を保証せず、価格や条件は変わり得ます。"
    ],
    [
      "SOL",
      "Solanaネットワーク固有の通貨で、ネットワーク手数料の支払いなどに使われます。Solana上のプロジェクトトークンとは別です。"
    ],
    [
      "USDC / ステーブルコイン",
      "Circleが発行し、米ドルの価値への連動を目指すトークン。この種をステーブルコインと呼びます。ユーロでの価値は為替で変わり、連動は全面的な安全保証ではありません。"
    ],
    [
      "秘密鍵",
      "ブロックチェーン口座の取引を承認する秘密の暗号鍵。所持者は関連資産を管理できます。サポートにも渡さないでください。"
    ],
    [
      "リカバリーフレーズ",
      "ウォレットと鍵を復元する秘密の単語列で、シードフレーズとも呼ばれます。知る人がウォレットを支配できるため、秘密にしてください。"
    ],
    [
      "署名確認画面なしの取引",
      "EscapeHubでは、取引ごとに別のウォレット確認画面を出さずに売買すること。取引はオンチェーンで行われます。送信前にトークン、金額、手数料を確認してください。"
    ],
    [
      "キャッシュバック",
      "利用者への一部払い戻し。ここでは作成者の手数料分を規則に従いトレーダーへ返す仕組みで、取引全額の返金ではありません。"
    ],
    [
      "時価総額",
      "トークン価格に流通量を掛けた値。総供給量を使うと別の指標になります。実際の投資額や引き出せる残高ではありません。"
    ],
    [
      "メインネット",
      "実際の資産で取引する正式なブロックチェーンネットワーク。テストネットは試験用です。稼働しているだけでプログラムの安全性は証明されません。"
    ],
    [
      "Telegramボット",
      "メンバーへの挨拶やリンク表示などを行うTelegramのプログラム。機能や権限は設定次第です。"
    ],
    [
      "ティッカー",
      "SOLやZDXのような短いシンボル。複数のトークンで同じものを使えるため、固有の識別子ではありません。"
    ],
    [
      "流動性 / 流動性プール",
      "流動性は価格を大きく動かさず売買できる度合い。プールは分散型プログラムが交換に使う資産を保有します。"
    ],
    [
      "取引高",
      "指定期間中に取引された合計金額または数量。プラットフォームの手数料収入や作成者の収入とは異なります。"
    ],
    [
      "暗号資産のブリッジ",
      "対応するブロックチェーンネットワーク間で暗号資産を移すツールです。"
    ],
    [
      "ETH",
      "ETH は Ethereum の通貨であるイーサを指します。Base でも ETH を保有し、ネットワーク手数料を支払えます。残高はネットワークごとに管理されます。"
    ],
    [
      "Base",
      "Base は Ethereum 上に構築されたブロックチェーンネットワークです。手数料は ETH で支払います。ブリッジの送信元が Base の場合、資金は Base から送られます。"
    ],
    [
      "見積受取額",
      "現在のプレビューで、ブリッジが受取先のネットワークに届けると見込む金額です。プレビューを更新すると変わる場合があります。"
    ],
    [
      "最低受取額",
      "表示された条件で送金を成立させるために、プレビューに示される最低額です。見積受取額は別に表示されます。"
    ],
    [
      "見積手数料",
      "ブリッジでの送金にかかると見込まれる費用です。プレビューを更新すると変わる場合があります。"
    ],
    [
      "ブリッジ履歴",
      "ブリッジで行った過去および進行中の送金一覧です。記録を開くと、使ったネットワークと送金状況を確認できます。"
    ],
    [
      "到着済み",
      "資金が受取先ネットワークに届いたとブリッジが報告したときに、EscapeHub が表示する状態です。そのネットワークの残高で資金を確認できます。"
    ],
    [
      "トークン取引",
      "ある資産を使って別の資産を買うことです。この例ではブリッジで資金を受取先のネットワークに移します。トークンは、そのページから別の取引で購入します。"
    ],
    [
      "送信元と受取先のネットワーク",
      "送信元は資金が最初にあるネットワークです。受取先は資金が届く予定のネットワークです。"
    ],
    [
      "ブリッジの見積もり条件",
      "特定の送金に対してブリッジが提示する条件です。受取見込み額、最低受取額、見積手数料などを確認できます。"
    ],
    [
      "ベータ版",
      "テスト中に試せるアプリのバージョンです。利用者の意見は、広く公開する前に問題を見つけるのに役立ちます。"
    ],
    [
      "ソフトウェア監査",
      "専門家がソフトウェアの決められた部分を体系的に調べ、問題を探します。対象は実際に確認した部分とバージョンです。"
    ],
    [
      "監査報告書",
      "確認した範囲と見つけたことを記録した文書です。修正後に問題を再確認したかどうかが書かれることもあります。"
    ],
    [
      "監査範囲",
      "監査対象の構成要素とバージョンの一覧です。報告書でどの疑問を確認できるかが分かります。"
    ],
    [
      "$ESC",
      "EscapeHub の ESCAPE トークンを示す記号です。File 047 の Hacken 報告書は Ethereum 上のこのトークンのコードを対象としています。"
    ]
  ],
  "ko": [
    [
      "토큰",
      "블록체인에 기록되며 전송하거나 거래할 수 있는 디지털 단위. 용도는 프로젝트에 따라 다르며 생성만으로 유용한 기능이 생기지는 않습니다."
    ],
    [
      "블록체인",
      "컴퓨터 네트워크가 공동으로 유지하는 디지털 장부. 네트워크 규칙에 따라 거래를 기록합니다."
    ],
    [
      "스마트 계약",
      "구매 자격 확인 등 정해진 규칙을 실행하는 블록체인 프로그램. 이름이 법적 계약이나 오류 없음을 보장하지는 않습니다."
    ],
    [
      "지갑 주소",
      "특정 네트워크에서 토큰을 받는 공개 식별자. 전송을 승인하는 비밀 키가 아닙니다."
    ],
    [
      "멀티체인",
      "여러 블록체인 네트워크를 사용하는 것. 한 네트워크의 토큰이나 잔액이 다른 곳에서도 자동으로 사용되지는 않습니다."
    ],
    [
      "EVM",
      "Ethereum Virtual Machine: 이더리움 스마트 계약의 실행 환경. 호환 네트워크는 비슷한 프로그램을 실행하지만 서로 별개입니다."
    ],
    [
      "런치패드",
      "토큰을 만들고 초기 거래 단계에 제공하는 플랫폼."
    ],
    [
      "마이그레이션",
      "다른 거래 시스템으로 기술적으로 전환하는 것. 이 시리즈에서는 가격 곡선 단계 이후를 뜻하며 토큰은 원래 네트워크에 남습니다."
    ],
    [
      "TGE",
      "Token Generation Event: 프로젝트가 토큰을 발행하는 행사. 배분과 공개 거래는 다른 시점에 시작될 수 있습니다."
    ],
    [
      "실용성",
      "서비스 결제나 기능 이용 등 토큰의 실제 용도. 발표된 용도는 별도로 구현되어야 합니다."
    ],
    [
      "소각",
      "접근 불가능한 주소로 보내는 등 토큰을 영구적으로 사용할 수 없게 만드는 것. 바이백만으로 소각되지는 않습니다."
    ],
    [
      "토큰 잠금",
      "정해진 규칙으로 특정 수량의 사용을 제한하는 것. 온체인 기간 잠금에서는 프로그램에 입금해 지정일까지 보관합니다. 구매만으로 자동 잠금되지는 않습니다."
    ],
    [
      "베스팅",
      "배정된 토큰이 시간에 따라 사용 가능해지는 일정. 이를 실행하는 프로그램에 미리 입금하여 향후 지급분을 확보할 수 있지만 가치는 보장되지 않습니다."
    ],
    [
      "잠금 해제",
      "제한되었던 토큰이 규칙에 따라 사용 가능해지는 시점. 수령인이 토큰을 판다는 의미는 아닙니다."
    ],
    [
      "스테이킹",
      "프로그램 규칙에 따라 토큰을 예치하거나 묶고 보상을 받을 수 있는 방식. 네트워크 스테이킹은 블록체인 보안에 기여하며 프로젝트 보상 제도는 다를 수 있습니다. 출금과 보상은 프로그램에 따릅니다."
    ],
    [
      "APY",
      "보상 재투자를 가정한 복리를 포함하는 연환산 수익률. 유로 수익을 보장하지 않으며 가격과 조건은 변할 수 있습니다."
    ],
    [
      "SOL",
      "솔라나 네트워크의 자체 통화로, 네트워크 수수료 등에 쓰입니다. 솔라나에서 발행한 프로젝트 토큰과는 다릅니다."
    ],
    [
      "USDC / 스테이블코인",
      "Circle이 발행하며 미국 달러 가치를 따르도록 설계한 토큰. 이런 토큰을 스테이블코인이라 합니다. 유로 가치는 환율에 따라 바뀌며 연동이 전반적 안전을 보장하지 않습니다."
    ],
    [
      "개인 키",
      "블록체인 계정 거래를 승인하는 비밀 암호 키. 보유자는 관련 자산을 통제할 수 있습니다. 고객 지원에도 공유하지 마세요."
    ],
    [
      "복구 구문",
      "지갑과 키를 복구하는 비밀 단어로 시드 구문이라고도 합니다. 아는 사람이 지갑을 통제할 수 있으므로 비공개로 보관하세요."
    ],
    [
      "추가 서명 창 없는 거래",
      "EscapeHub에서 매번 별도 지갑 확인 창 없이 거래하는 방식. 거래는 여전히 온체인에서 이루어집니다. 전송 전에 토큰, 금액, 수수료를 확인하세요."
    ],
    [
      "캐시백",
      "사용자에게 일부를 돌려주는 것. 여기서는 생성자 수수료 몫을 규칙에 따라 거래자에게 반환할 수 있으며 거래 전액 환불은 아닙니다."
    ],
    [
      "시가총액",
      "토큰 가격에 유통량을 곱한 값. 총발행량을 쓰면 다른 지표가 됩니다. 실제 투자된 돈이나 출금 가능한 잔액이 아닙니다."
    ],
    [
      "메인넷",
      "실제 자산으로 거래하는 정식 블록체인 네트워크. 테스트넷은 시험용입니다. 메인넷 운영 자체가 프로그램 안전성을 증명하지는 않습니다."
    ],
    [
      "텔레그램 봇",
      "멤버 환영이나 링크 표시 등 텔레그램 작업을 수행하는 프로그램. 기능과 권한은 설정에 따릅니다."
    ],
    [
      "티커",
      "SOL이나 ZDX 같은 짧은 기호. 여러 토큰이 같은 기호를 쓸 수 있어 고유 식별자가 아닙니다."
    ],
    [
      "유동성 / 유동성 풀",
      "유동성은 가격을 크게 움직이지 않고 거래할 수 있는 정도. 풀은 탈중앙화 프로그램이 교환에 사용하는 자산을 보관합니다."
    ],
    [
      "거래량",
      "명시된 기간에 거래된 총가치 또는 수량. 플랫폼의 수수료 수입이나 생성자의 소득과는 다릅니다."
    ],
    [
      "암호화폐 브리지",
      "지원되는 블록체인 네트워크 사이에서 암호화폐 자산을 옮기는 도구입니다."
    ],
    [
      "ETH",
      "ETH는 Ethereum 네트워크의 기본 통화인 이더(Ether)를 뜻합니다. Base에서도 ETH를 보유하고 네트워크 수수료를 낼 수 있습니다. 잔액은 네트워크마다 따로 관리됩니다."
    ],
    [
      "Base",
      "Base는 Ethereum을 기반으로 구축된 블록체인 네트워크입니다. 수수료는 ETH로 냅니다. 브리지에서 보내는 네트워크가 Base라면 자금은 Base에서 출발합니다."
    ],
    [
      "예상 수령액",
      "현재 미리보기를 기준으로 브리지가 대상 네트워크에 보낼 것으로 예상하는 금액입니다. 미리보기를 새로 고치면 바뀔 수 있습니다."
    ],
    [
      "최소 수령액",
      "표시된 조건으로 전송을 완료할 때 미리보기에 나오는 최소 금액입니다. 예상 수령액은 별도로 표시됩니다."
    ],
    [
      "예상 수수료",
      "브리지 전송에 들 것으로 예상되는 비용입니다. 미리보기를 새로 고치면 바뀔 수 있습니다."
    ],
    [
      "브리지 기록",
      "브리지로 보낸 과거 전송과 진행 중인 전송의 목록입니다. 항목을 열면 사용한 네트워크와 전송 상태를 확인할 수 있습니다."
    ],
    [
      "도착 완료",
      "브리지가 대상 네트워크에 전송이 도착했다고 보고하면 EscapeHub에 표시되는 상태입니다. 해당 네트워크의 잔액에서 자금을 확인할 수 있습니다."
    ],
    [
      "토큰 거래",
      "한 자산으로 다른 자산을 사는 교환입니다. 예시에서 브리지는 자금을 받는 네트워크로 옮깁니다. 토큰은 해당 페이지에서 별도의 거래로 구매합니다."
    ],
    [
      "출발 네트워크와 도착 네트워크",
      "출발 네트워크는 자금이 처음에 있는 곳입니다. 도착 네트워크는 자금이 도착할 곳입니다."
    ],
    [
      "브리지 견적",
      "브리지가 특정 전송에 제시하는 조건입니다. 미리보기에서 예상 수령액, 최소 수령액, 예상 수수료를 볼 수 있습니다."
    ],
    [
      "베타 버전",
      "테스트 단계에서 써 볼 수 있는 앱 버전입니다. 사용자 의견은 더 널리 공개하기 전에 문제를 찾는 데 도움이 됩니다."
    ],
    [
      "소프트웨어 감사",
      "전문가가 소프트웨어의 정해진 부분을 체계적으로 점검해 문제를 찾는 과정입니다. 확인한 부분과 버전이 감사 범위에 포함됩니다."
    ],
    [
      "감사 보고서",
      "무엇을 점검하고 무엇을 발견했는지 기록한 문서입니다. 문제를 수정한 뒤 다시 확인했는지도 담을 수 있습니다."
    ],
    [
      "감사 범위",
      "감사가 다루는 구성 요소와 버전의 목록입니다. 보고서에서 어떤 질문의 답을 확인할 수 있는지 보여줍니다."
    ],
    [
      "$ESC",
      "EscapeHub의 ESCAPE 토큰을 뜻하는 기호입니다. File 047의 Hacken 보고서는 Ethereum에 있는 이 토큰의 코드를 다룹니다."
    ]
  ]
};
for (const term of archiveGlossaryTerms) glossaryTerms.push([term.english, term.id, term.file, term.week]);
for (const [language, definitions] of Object.entries(archiveGlossaryTranslations)) {
  glossaryTranslations[language].push(...definitions);
}

glossaryTerms.push(["Code version", "code-version", "048", 10]);
glossaryTranslations["en"].push(["Code version", "An identifier for a specific state of software code."]);
glossaryTranslations["de"].push(["Codeversion", "Eine Kennzeichnung für einen bestimmten Stand des Softwarecodes."]);
glossaryTranslations["es"].push(["Versión del código", "Identificador de un estado concreto del código."]);
glossaryTranslations["fr"].push(["Version du code", "Identifiant d’un état précis du code."]);
glossaryTranslations["pt"].push(["Versão do código", "Identificador de um estado específico do código."]);
glossaryTranslations["tr"].push(["Kod sürümü", "Yazılım kodunun belirli bir durumunu gösteren tanımlayıcı."]);
glossaryTranslations["ru"].push(["Версия кода", "Обозначение определённого состояния программного кода."]);
glossaryTranslations["zh-CN"].push(["代码版本", "标识软件代码特定状态的编号或名称。"]);
glossaryTranslations["ja"].push(["コードのバージョン", "ソフトウェアコードの特定の状態を示す識別子。"]);
glossaryTranslations["ko"].push(["코드 버전", "소프트웨어 코드의 특정 상태를 나타내는 식별자."]);

glossaryTerms.push(["Audit finding", "audit-finding", "049", 10]);
glossaryTranslations["en"].push(["Audit finding", "A problem or observation recorded by reviewers in an audit report."]);
glossaryTranslations["de"].push(["Audit-Feststellung", "Ein Problem oder eine Beobachtung, die das Prüfteam im Auditbericht festhält."]);
glossaryTranslations["es"].push(["Hallazgo de auditoría", "Problema u observación que el equipo incluye en su informe."]);
glossaryTranslations["fr"].push(["Constat d’audit", "Problème ou observation consigné dans le rapport."]);
glossaryTranslations["pt"].push(["Achado de auditoria", "Problema ou observação registrada pela equipe no relatório."]);
glossaryTranslations["tr"].push(["Denetim bulgusu", "Raporda belirtilen bir sorun veya gözlem."]);
glossaryTranslations["ru"].push(["Замечание аудита", "Проблема или наблюдение, зафиксированные в отчёте."]);
glossaryTranslations["zh-CN"].push(["审计发现", "审计团队在报告中记录的问题或观察结果。"]);
glossaryTranslations["ja"].push(["監査の指摘事項", "監査報告書に記録された問題や所見。"]);
glossaryTranslations["ko"].push(["감사 지적 사항", "감사팀이 보고서에 기록한 문제나 관찰 결과."]);

glossaryTerms.push(["Total token supply", "token-total-supply", null, 10]);
glossaryTranslations["en"].push(["Total token supply", "The number of token units that exist. Creating new units raises it. Transferring existing units leaves it unchanged."]);
glossaryTranslations["de"].push(["Token-Gesamtmenge", "Die Anzahl aller vorhandenen Einheiten eines Tokens. Neue Einheiten erhöhen die Menge. Beim Senden vorhandener Einheiten bleibt sie gleich."]);
glossaryTranslations["es"].push(["Cantidad total de tokens", "Número de unidades de un token que existen. Crear unidades aumenta el total. Transferir unidades existentes lo deja igual."]);
glossaryTranslations["fr"].push(["Quantité totale de jetons", "Nombre d’unités d’un jeton qui existent. Créer des unités augmente le total. Transférer des unités existantes le laisse inchangé."]);
glossaryTranslations["pt"].push(["Quantidade total de tokens", "Número de unidades de um token que existem. Criar unidades aumenta o total. Transferir unidades existentes mantém o total."]);
glossaryTranslations["tr"].push(["Toplam token arzı", "Bir tokenin mevcut birim sayısıdır. Yeni birimler üretmek toplamı artırır. Mevcut birimleri göndermek toplamı değiştirmez."]);
glossaryTranslations["ru"].push(["Общее количество токенов", "Количество всех существующих единиц токена. Выпуск новых единиц увеличивает его. Передача уже выпущенных единиц его не меняет."]);
glossaryTranslations["zh-CN"].push(["代币总量", "某种代币现有的单位总数。创建新单位会增加总量，转移已有单位则不会改变总量。"]);
glossaryTranslations["ja"].push(["トークンの総供給量", "存在するトークンの単位数です。新たに発行すると増え、すでにある単位を送っても変わりません。"]);
glossaryTranslations["ko"].push(["토큰 총공급량", "현재 존재하는 토큰의 전체 수량입니다. 새 토큰을 만들면 늘어나고, 기존 토큰을 보내면 그대로 유지됩니다."]);

glossaryTerms.push(["Admin permissions", "admin-permissions", null, 10]);
glossaryTranslations["en"].push(["Admin permissions", "The rights a program gives selected accounts to use particular management functions, such as changing a setting."]);
glossaryTranslations["de"].push(["Verwaltungsrechte", "Rechte, die ein Programm bestimmten Konten für Verwaltungsaufgaben gibt, etwa für das Ändern einer Einstellung."]);
glossaryTranslations["es"].push(["Permisos de administración", "Derechos que un programa otorga a ciertas cuentas para tareas de gestión, como cambiar un ajuste."]);
glossaryTranslations["fr"].push(["Droits d’administration", "Droits accordés par un programme à certains comptes pour des tâches de gestion, comme modifier un réglage."]);
glossaryTranslations["pt"].push(["Permissões de administração", "Direitos que um programa concede a certas contas para tarefas de gestão, como alterar uma configuração."]);
glossaryTranslations["tr"].push(["Yönetici izinleri", "Bir programın, ayar değiştirmek gibi yönetim işlemleri için belirli hesaplara verdiği yetkilerdir."]);
glossaryTranslations["ru"].push(["Права администратора", "Права, которые программа даёт отдельным аккаунтам для управления, например для изменения настроек."]);
glossaryTranslations["zh-CN"].push(["管理权限", "程序授予特定账户的权利，可用于更改设置等管理操作。"]);
glossaryTranslations["ja"].push(["管理権限", "設定の変更など、特定の管理操作のために、プログラムが指定したアカウントに与える権限です。"]);
glossaryTranslations["ko"].push(["관리 권한", "설정 변경 같은 관리 기능을 사용할 수 있도록 프로그램이 특정 계정에 부여하는 권한입니다."]);

glossaryTerms.push(["Transfer pause", "token-transfer-pause", null, 10]);
glossaryTranslations["en"].push(["Transfer pause", "A function in some token programs that temporarily blocks covered transfers until they are enabled again."]);
glossaryTranslations["de"].push(["Übertragungspause", "Eine Funktion in manchen Token-Programmen, die bestimmte Übertragungen vorübergehend sperrt, bis sie wieder freigegeben werden."]);
glossaryTranslations["es"].push(["Pausa de transferencias", "Función en algunos programas de tokens que bloquea temporalmente ciertas transferencias hasta que se habilitan de nuevo."]);
glossaryTranslations["fr"].push(["Pause des transferts", "Fonction de certains programmes de jetons qui bloque temporairement certains transferts jusqu’à leur réactivation."]);
glossaryTranslations["pt"].push(["Pausa nas transferências", "Função de alguns programas de tokens que bloqueia temporariamente certas transferências até que voltem a ser permitidas."]);
glossaryTranslations["tr"].push(["Transferleri duraklatma", "Bazı token programlarında belirli transferleri yeniden izin verilene kadar geçici olarak durduran işlevdir."]);
glossaryTranslations["ru"].push(["Приостановка переводов", "Функция некоторых программ токенов, которая временно блокирует определённые переводы до их возобновления."]);
glossaryTranslations["zh-CN"].push(["暂停转账", "某些代币程序的功能，可暂时阻止受影响的转账，直至转账功能恢复。"]);
glossaryTranslations["ja"].push(["送金の一時停止", "一部のトークンのプログラムで、対象となる送金を再開されるまで一時的に止める機能です。"]);
glossaryTranslations["ko"].push(["전송 일시 중지", "일부 토큰 프로그램에서 해당 전송을 다시 허용할 때까지 잠시 막는 기능입니다."]);

glossaryTerms.push(["US dollar equivalent", "usd-equivalent", "052", 11]);
glossaryTranslations["en"].push(["US dollar equivalent", "What an amount is worth in US dollars at a given price. The dollar equivalent can change when the price changes."]);
glossaryTranslations["de"].push(["US-Dollar-Gegenwert", "Der Wert eines Betrags in US-Dollar bei einem bestimmten Kurs. Ändert sich der Kurs, kann sich auch der Gegenwert ändern."]);
glossaryTranslations["es"].push(["Equivalente en dólares estadounidenses", "Lo que vale una cantidad en dólares estadounidenses a un precio determinado. Si el precio cambia, el equivalente puede variar."]);
glossaryTranslations["fr"].push(["Équivalent en dollars américains", "Valeur d’un montant exprimée en dollars américains à un cours donné. Cet équivalent peut changer si le cours varie."]);
glossaryTranslations["pt"].push(["Equivalente em dólares americanos", "Valor de uma quantia em dólares americanos a uma determinada cotação. Se a cotação mudar, o equivalente pode variar."]);
glossaryTranslations["tr"].push(["ABD doları karşılığı", "Bir miktarın belirli bir kurdan ABD doları cinsinden değeridir. Kur değişirse dolar karşılığı da değişebilir."]);
glossaryTranslations["ru"].push(["Эквивалент в долларах США", "Стоимость суммы в долларах США по определённому курсу. Если курс меняется, эквивалент тоже может измениться."]);
glossaryTranslations["zh-CN"].push(["美元等值", "按某一价格换算成美元的金额。价格变化时，美元等值也可能改变。"]);
glossaryTranslations["ja"].push(["米ドル換算額", "ある価格をもとに米ドルで表した金額です。価格が変わると、換算額も変わることがあります。"]);
glossaryTranslations["ko"].push(["미국 달러 환산액", "정해진 가격을 기준으로 미국 달러로 나타낸 금액입니다. 가격이 바뀌면 환산액도 달라질 수 있습니다."]);

glossaryTerms.push(["Presale goal", "presale-goal", "053", 11]);
glossaryTranslations["en"].push(["Presale goal", "The amount a project aims to raise through its presale. Payments that count toward the goal increase the amount raised."]);
glossaryTranslations["de"].push(["Vorverkaufsziel", "Der Betrag, den ein Projekt im Vorverkauf einnehmen möchte. Jede angerechnete Zahlung erhöht die bisher erreichte Summe."]);
glossaryTranslations["es"].push(["Objetivo de la preventa", "Importe que un proyecto busca recaudar durante la preventa. Cada pago que cuenta para el objetivo aumenta lo recaudado."]);
glossaryTranslations["fr"].push(["Objectif de prévente", "Montant qu’un projet cherche à réunir pendant sa prévente. Chaque paiement pris en compte augmente la somme collectée."]);
glossaryTranslations["pt"].push(["Meta da pré-venda", "Valor que um projeto pretende arrecadar na pré-venda. Cada pagamento contabilizado aumenta o total arrecadado."]);
glossaryTranslations["tr"].push(["Ön satış hedefi", "Bir projenin ön satışta toplamayı amaçladığı tutardır. Hesaba katılan her ödeme toplanan tutarı artırır."]);
glossaryTranslations["ru"].push(["Цель предпродажи", "Сумма, которую проект рассчитывает собрать на предпродаже. Каждый учтённый платёж увеличивает уже собранную сумму."]);
glossaryTranslations["zh-CN"].push(["预售目标", "项目希望通过预售筹集的金额。每笔计入目标的付款都会增加已筹金额。"]);
glossaryTranslations["ja"].push(["先行販売の調達目標", "プロジェクトが先行販売で集めようとする金額です。目標に算入される支払いがあるたびに、調達済みの金額が増えます。"]);
glossaryTranslations["ko"].push(["사전 판매 모금 목표", "프로젝트가 사전 판매에서 모으려는 금액입니다. 목표에 반영되는 결제가 들어올 때마다 모금액이 늘어납니다."]);
