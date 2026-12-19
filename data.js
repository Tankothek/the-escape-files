const WEEKS = {
  1:{title:'Whitelisted Launches',article:'Community First, Then the Open Market',articleUrl:'https://paragraph.com/@tankothek-2c2d/community-first', articleCover:'article-cover-community-first.jpg', articleDe:{ title:'Erst die Community, dann der offene Markt', url:'https://paragraph.com/@tankothek-2c2d/erst-die-community', cover:'article-cover-community-first.jpg' }},
  2:{title:'Creator Rewards',article:'From an Idea to a Token: What EscapeHub Makes Possible',articleUrl:'https://paragraph.com/@tankothek-2c2d/from-an-idea-to-a-token-what-escapehub-makes-possible', articleCover:'article-cover-from-an-idea-to-a-token-what-escapehub-makes-possible.jpg'},
  3:{title:'Networks & Discovery',article:'Several Networks, One Platform: How EscapeHub Aims to Bring Ideas and People Together',articleUrl:'https://paragraph.com/@tankothek-2c2d/several-networks-one-platform', articleCover:'article-cover-several-networks-one-platform.jpg'},
  4:{title:'Bonding & DEX Graduation',article:'Your Token Has Launched. What Happens Next?',articleUrl:'https://paragraph.com/@tankothek-2c2d/your-token-has-launched-what-happens-next', articleCover:'article-cover-your-token-has-launched-what-happens-next.jpg'},
  5:{title:'Platform Revenue, $ESC & Buybacks',article:'EscapeHub Launches First: How the Platform, Presale and $ESC Fit Together',articleUrl:'https://paragraph.com/@tankothek-2c2d/escapehub-launches-first', articleCover:'article-cover-escapehub-launches-first.jpg'},
  6:{title:'Launch Week: First Steps',article:'Getting started with EscapeHub',articleUrl:'https://paragraph.com/@tankothek-2c2d/getting-started-with-escapehub', articleCover:'article-cover-getting-started-with-escapehub.jpg'},
  7:{title:'Official Access',article:'How to Get Help with EscapeHub',articleUrl:'https://paragraph.com/@tankothek-2c2d/how-to-get-help-with-escapehub', articleCover:'article-cover-how-to-get-help-with-escapehub.jpg'},
  8:{title:'Project Spotlight: $ZDX',article:'What is $ZDX, and what can you use it for?',articleUrl:'https://paragraph.com/@tankothek-2c2d/what-is-dollarzdx-and-what-can-you-use-it-for',articleCover:'article-cover-zdx.jpg'},
  9:{title:'Crypto Bridges',article:"EscapeHub Bridge: What to Check Before and After You Send",articleUrl:'https://paragraph.com/@tankothek-2c2d/escapehub-bridge-what-to-check-before-and-after-you-send',articleCover:'article-cover-escapehub-bridge.jpg'},
  10:{title:"Software Audits",article:"What You Can Learn From EscapeHub’s $ESC Audit",articleUrl:"https://paragraph.com/@tankothek-2c2d/what-you-can-learn-from-escapehub-s-dollaresc-audit",articleCover:"article-cover-escapehub-esc-audit.jpg"},
  11:{title:"The $ESC Presale",article:"How EscapeHub Counts Presale Payments",articleDate:"2026-12-19",articleUrl:"https://paragraph.com/@tankothek-2c2d/how-escapehub-counts-presale-payments",articleCover:"article-cover-escapehub-presale-payments.jpg"}
};

const XIDS = [
'2107007974027723229','2107350300746981568','2107863529449771183','2108225913423044978','2108588302555377758',
'2109675470904328468','2110037855276089628','2110400238510919687','2110762630117753088','2111125014661714072',
'2112212179646587244','2112574565171753307','2112936960272818235','2113299347370586314','2113661732128493613',
'2114764002651668509','2115126382275518903','2115488774159503454','2115851156144771253','2116213551085830295',
'2117300706134958358','2117663102019748312','2118025485548446205','2118387878640427083','2118750262181720307'
];
const xlink=n=>n<=25?`https://x.com/Tankothek/status/${XIDS[n-1]}`:null;
const e=(n,week,date,title,topic,tags,status='published',source=null,note='')=>({n,week,date,title,topic,tags,status,source,note,x:xlink(n)});

const FILES = [
 {...e(1,1,'2026-10-05','WHY WHITELISTED LAUNCHES?','Why early access can protect a community from automated launch sniping.',['whitelist','fair launch'],'published','whitelist'), cover:'file-001.webp'},
 {...e(2,1,'2026-10-06','NO SNIPER WINDOW.','Token and whitelist are created together, so protection starts with the token.',['whitelist','anti-snipe'],'published','whitelist'), cover:'file-002.webp'},
 {...e(3,1,'2026-10-07','LOCKED ON-CHAIN.','The whitelist is stored and enforced on-chain and cannot be edited after creation.',['on-chain','whitelist'],'published','whitelist'), cover:'file-003.webp'},
 {...e(4,1,'2026-10-08','WHO GETS ACCESS?','Whitelisted wallets can buy during the gated phase; selling remains possible.',['access','whitelist'],'published','whitelist'), cover:'file-004.webp'},
 {...e(5,1,'2026-10-09','WHEN DOES IT OPEN?','The creator can open trading permanently; graduation also ends the whitelist automatically.',['public trading','graduation'],'published','whitelist'), cover:'file-005.webp'},
 {...e(6,2,'2026-10-12','A SHARE FOR THE CREATOR','How EscapeHub gives creators a share of trading fees.',['creator rewards','fees'],'published','fees'), title:"A Share For The Creator", body:"This week: how can trading fees support a project?\n\nIn EscapeHub’s model, creators receive a share of the fees when their tokens are bought or sold.\n\nTomorrow: a simple example.", cover:'file-006.png', status:'published', original:true, note:''},
 {...e(7,2,'2026-10-13','What Does 0.5% Mean?','A practical example of the creator fee share using a $100 trade.',['creator rewards','0.5%'],'published','fees'), title:"What Does 0.5% Mean?", body:"On a $100 trade, EscapeHub lists $0.50 for the digital asset’s creator and $0.70 for the platform in the initial phase: a $1.20 trading fee in total.\n\nTomorrow: how could the creator use that share?", cover:'file-007.png', status:'published', original:true, note:''},
 {...e(8,2,'2026-10-14','SUPPORT THE NEXT STEP','How creator revenue could support development, design or the next project step.',['creator rewards','development'],'published','fees'), title:"Support The Next Step", body:"A feature the community has asked for: a project could use its share of EscapeHub trading fees to help bring that idea to life.\n\nThe image shows possible uses.\n\nTomorrow: who receives the share?", cover:'file-008.png', status:'published', original:true, note:''},
 {...e(9,2,'2026-10-15','Choose Where It Goes','Creator choices for how their share can be used or distributed.',['creator rewards','fee options'],'published','fees'), title:"Choose Where It Goes", body:"Who receives the fee share?\n\nEscapeHub’s model offers creators of digital assets three options: keep it, split it with others, or return it to buyers and sellers.\n\nTomorrow: what happens after the initial phase?", cover:'file-009.png', status:'published', original:true, note:''},
 {...e(10,2,'2026-10-16','BEYOND THE LAUNCH','Creator fee participation can continue after the initial launch phase.',['creator rewards','after launch'],'published','fees'), title:"Beyond The Launch", body:"In EscapeHub’s model, token creators still receive a share of trading fees after the initial phase.\n\nTomorrow on Paragraph: how trading fees can support a project.", cover:'file-010.png', status:'published', original:true, note:''},
 {...e(11,3,'2026-10-19','CHOOSE YOUR NETWORK','Choosing a launch network based on people, costs and project needs.',['multichain','networks'],'published','home'), "cover": "file-011.png", "original": true, "title": "Choose Your Network", "body": "Where should your token start? Consider the people you want to reach, the costs and the features your project needs.\n\nThis week: several networks, one platform."},
 {...e(12,3,'2026-10-20','SEVERAL NETWORKS. ONE PLATFORM.','Exploring multiple supported networks inside one platform.',['multichain','platform'],'published','home'), cover:'file-012.webp'},
 {...e(13,3,'2026-10-21','HELP PEOPLE DISCOVER YOUR TOKEN','Discovery starts with opening a token and understanding the idea behind it.',['discovery','tokens'],'published','home'), cover:'file-013.webp'},
 {...e(14,3,'2026-10-22','YOUR TOKENS. ONE OVERVIEW.','Tokens from different networks brought into a single overview.',['multichain','overview'],'published','home'), cover:'file-014.webp'},
 {...e(15,3,'2026-10-23','SHARE YOUR TOKEN CLEARLY.','Share the idea behind a project together with its token link.',['sharing','discovery'],'published','home'), cover:'file-015.webp'},
 {...e(16,4,'2026-10-26','WHERE DOES THE FIRST PRICE COME FROM?','The starting price follows a defined calculation rather than appearing arbitrarily.',['bonding curve','price'],'published','fees'), cover:'file-016.webp'},
 {...e(17,4,'2026-10-27','DOES THE START PRICE STAY THE SAME?','Every buy or sell recalculates the price along the curve.',['bonding curve','price'],'published','fees'), cover:'file-017.webp'},
 {...e(18,4,'2026-10-28','WHEN DOES THE NEXT STAGE BEGIN?','A token moves to its next stage automatically when the required launch conditions are completed.',['graduation','bonding curve'],'published','fees'), cover:'file-018.webp'},
 {...e(19,4,'2026-10-29','SAME TOKEN. NEXT STAGE.','On Solana, trading continues on EscapeSwap after graduation while the token and network stay the same.',['Solana','EscapeSwap','graduation'],'published','fees'), cover:'file-019.webp'},
 {...e(20,4,'2026-10-30','AFTER THE START.','EscapeHub names Uniswap v4 as the next trading venue for supported Ethereum-compatible networks after the initial phase.',['EVM','Uniswap','graduation'],'published','fees'), cover:'file-020.webp'},
 {...e(21,5,'2026-11-02','ONE PLATFORM. TWO LAUNCHES.','The EscapeHub Launchpad and the $ESC token launch are separate milestones.',['launchpad','$ESC','TGE'],'published','home'), cover:'file-021.webp'},
 {...e(22,5,'2026-11-03','THE PLATFORM HELPS FUND THE NEXT STEP.','Before $ESC launches, Launchpad revenue can contribute toward the remaining presale funding target.',['revenue','presale','$ESC'],'published','faq'), cover:'file-022.webp'},
 {...e(23,5,'2026-11-04','HOW BUYBACKS WILL WORK.','The planned relationship between platform fees and future $ESC market buybacks.',['buybacks','$ESC','fees'],'published','faq'), cover:'file-023.webp'},
 {...e(24,5,'2026-11-05','$ESC. MORE POSSIBILITIES.','Utility concepts around $ESC such as platform benefits and premium features.',['$ESC','utility'],'published','tokenomics'), cover:'file-024.webp'},
 {...e(25,5,'2026-11-06','AFTER THE BUYBACK.','A look at the idea of locking repurchased $ESC rather than immediately burning it.',['$ESC','buybacks'],'published','faq'), cover:'file-025.webp'},
 {...e(26,6,'2026-11-09',"One week to go.",'Launch countdown: Web and Android on November 16 at 15:00 UTC; iOS pending Apple approval.',['launch','web','Android','iOS'],'published','home'), x:'https://x.com/Tankothek/status/2119837424687751245', cover:'file-026.webp'},
 {...e(27,6,'2026-11-10',"Your wallet. Built in.",'Create a wallet directly inside EscapeHub.',['first steps','access'],'published','wallet'), x:'https://x.com/Tankothek/status/2120199812926644488', body:'The built-in wallet lets you hold, send and receive digital tokens without a separate wallet app.', cover:'file-027.webp'},
 {...e(28,6,'2026-11-11',"A familiar way to start.",'Funding your account by card, Apple Pay or Google Pay.',['wallet','first steps'],'published','funding'), x:'https://x.com/Tankothek/status/2120562205565542464', body:'File 028 covers adding crypto funds by card, Apple Pay or Google Pay. Funding an account and buying a project token are separate steps.', cover:'file-028.webp'},
 {...e(29,6,'2026-11-12',"Explore before you buy.",'Discover projects, read details and use watchlists before making a purchase.',['discovery','watchlist'],'published','home'), x:'https://x.com/Tankothek/status/2120925338783932436', cover:'file-029.webp'},
 {...e(30,6,'2026-11-13',"Buy without the extra popups.",'Integrated wallet flow for buying and selling without a separate wallet confirmation on every trade.',['wallet','trading','UX'],'published','signless'), x:'https://x.com/Tankothek/status/2121286979627479242', cover:'file-030.webp'},
 {...e(31,7,'2026-11-16','START AT THE SOURCE.','Start at escapehub.ai to find the official Launchpad links and launch updates.',['access','launchpad','web'],'published','home'), x:'https://x.com/Tankothek/status/2122374136441806955', cover:'file-031.webp'},
 {...e(32,7,'2026-11-17','NEED HELP WITH ESCAPEHUB?','Three official ways to reach EscapeHub support.',['access','first steps'],'published','support'), x:'https://x.com/Tankothek/status/2122736529823166780', cover:'file-032.jpg',
   contacts:[
     {channel:'Telegram', label:'@escapehub_official', url:'https://t.me/escapehub_official'},
     {channel:'X', label:'@escape_hub', url:'https://x.com/escape_hub'},
     {channel:'email', label:'support@escapehub.ai', url:'mailto:support@escapehub.ai'}
   ]
 },
 {...e(33,7,'2026-11-18','CHECK WHO CONTACTED YOU.','Before replying to someone claiming to be on the EscapeHub team, check the exact Telegram username or email address with EscapeHub’s official verification tool.',['access','first steps'],'published','verify'), x:'https://x.com/Tankothek/status/2123098915297698011', cover:'file-033.webp'},
 {...e(34,7,'2026-11-19',"Help should not start with a payment.","EscapeHub says its staff never ask you to send money upfront for help. If someone does, leave the chat and avoid links in the message.",['access','first steps'],'published','verify'), x:'https://x.com/Tankothek/status/2123461305797574922', cover:'file-034.webp', body: "Someone asks you to pay before they’ll help? EscapeHub says its team never asks you to send money first. Don’t pay or use a link from the message. Leave the chat.\n\nNext: launch updates.\n\n#TheEscapeFiles", original: true},
 {...e(35,7,'2026-11-20',"What should you tell support?","Tell EscapeHub support which platform you used, what you tried and what went wrong. Include the exact error message if you saw one. Keep passwords and wallet recovery words private.",['access','first steps'],'published','support'), x:'https://x.com/Tankothek/status/2123823693214429426', cover:'file-035.webp', body: "Need EscapeHub support? Say where it happened (web, Android or iOS), what you tried and what went wrong. Include the exact error if you saw one. Keep passwords and wallet recovery words private.\n\nSaturday: support guide.\n\n#TheEscapeFiles", original: true},
 {...e(36,8,'2026-11-23',"The buy that did it.","$ZDX was the first token on EscapeHub to complete its bonding curve and move to EscapeSwap. Its community also runs ZDX Services, a marketplace for crypto services.",['launchpad','graduation'],'published','firstGraduation'), x:'https://x.com/Tankothek/status/2124910858841227592', cover:'file-036.webp', body: "$ZDX was the first token on EscapeHub to complete its bonding curve and move to EscapeSwap. Its community also runs ZDX Services, a marketplace for crypto services.\n\n#TheEscapeFiles \n\nhttps://x.com/escape_hub/status/2123870004148072536", original: true},
 {...e(37,8,'2026-11-24',"First phase over.","$ZDX appeared under “Graduated” on EscapeHub after its first trading phase ended. Trading moved to EscapeSwap on Solana.",['launchpad','graduation'],'published','firstGraduation'), x:'https://x.com/Tankothek/status/2125273243879890945', cover:'file-037.webp', body: "The $ZDX order showed “Migration Buy”. Later, $ZDX appeared under “Graduated” on EscapeHub. That label marks the end of its first trading phase. Trading moved to EscapeSwap on Solana.\n\n#TheEscapeFiles", original: true},
 {...e(38,8,'2026-11-25',"Find crypto talent.","ZDX Services lists designers, developers and other providers for crypto projects. Payment options depend on the provider and may include $ZDX, SOL or USDC.",['utility','development'],'published','zdxServices'), x:'https://x.com/Tankothek/status/2125635632802189519', cover:'file-038.webp', body: "Need a logo for a crypto project? ZDX Services lists designers, developers and other providers. Depending on the provider, you can pay for their work in $ZDX, SOL or USDC.\n\nhttps://zdxhub.io/\n\n#TheEscapeFiles", original: true},
 {...e(39,8,'2026-11-26',"Custom Telegram bots.","The ZDX team offers custom Telegram bots. A bot could welcome new members and guide them to a project’s official links.",['utility','development'],'published','zdxServices'), x:'https://x.com/Tankothek/status/2125998015832068299', cover:'file-039.webp', body: "A custom Telegram bot could welcome new members and point them to a project’s official links. Custom Telegram bots are one of the services the ZDX team offers directly.\n\n#TheEscapeFiles", original: true},
 {...e(40,8,'2026-11-27',"What is token vesting?","Vesting sets when some of a project’s tokens become available. The team behind $ZDX has outlined a tool for setting that schedule.",['utility','development'],'published','zdxVesting'), x:'https://x.com/Tankothek/status/2126360416393810365', cover:'file-040.webp', body: "Vesting sets when some of a project’s tokens become available. The team behind $ZDX has outlined a tool for setting that schedule.\n\nTomorrow on Paragraph: what ZDX offers beyond trading.\n\n#TheEscapeFiles", original: true},
 {...e(41,9,'2026-11-30',"What is a crypto bridge?","A crypto bridge moves funds between supported networks. EscapeHub’s bridge works in the browser and on Android.",['multichain','networks'],'published','home'), x:'https://x.com/Tankothek/status/2127447567600427393', cover:'file-041.webp', body: "Your funds are on one crypto network, but the app you need is on another. What now?\n\nEscapeHub’s bridge moves funds between supported networks. It works in your browser or on Android.\n\nNext: choosing the right network.\n\n#TheEscapeFiles", original: true},
 {...e(42,9,'2026-12-01',"Choose the right network.","In EscapeHub’s bridge, check the network under both ETH fields: Base for sending and Ethereum for receiving.",['multichain','networks'],'published','home'), x:'https://x.com/Tankothek/status/2127809967164190823', cover:'file-042.webp', body: "In this EscapeHub bridge example, both fields say ETH. Look at the network name below: “You send” shows Base, and “You receive” shows Ethereum. Check both before sending.\n\nNext: reading the estimate.\n\n#TheEscapeFiles", original: true},
 {...e(43,9,'2026-12-02',"Check before you send.","Review the amount you send, the estimated and minimum amounts you receive, and the estimated fees in EscapeHub’s bridge.",['multichain','networks','fees'],'published','home'), x:'https://x.com/Tankothek/status/2128172341327016302', cover:'file-043.webp', body: "Before you tap “Bridge” in EscapeHub, check:\n• You send: amount going out\n• You receive · estimate: expected amount\n• Min. received: minimum in the preview\n• Estimated fees: expected cost\n\nNext: did your funds arrive?\n\n#TheEscapeFiles", original: true},
 {...e(44,9,'2026-12-03',"Did your funds arrive?","Find the transfer in EscapeHub’s bridge history and check its status and the balance on the receiving network.",['multichain','networks'],'published','home'), x:'https://x.com/Tankothek/status/2128534728575697197', cover:'file-044.webp', body: "Sent funds with EscapeHub’s bridge?\n• Open History and find your transfer.\n• Check if it says “Delivered.”\n• Check your balance on the receiving network before sending again.\n\nNext: moving funds vs. making a purchase.\n\n#TheEscapeFiles", original: true},
 {...e(45,9,'2026-12-04',"Moving isn’t buying.","After bridging, the funds can stay on the receiving network. Buying a token starts a separate trade from that token’s page.",['multichain','networks','trading'],'published','home'), x:'https://x.com/Tankothek/status/2128897121105629556', cover:'file-045.webp', body: "Funds arrived via EscapeHub’s bridge? You can leave them on that network. If you want to buy a token with those funds, that’s a separate trade you start from its page.\n\nSaturday: the bridge, step by step.\n\n#TheEscapeFiles", original: true},
 {...e(46,10,'2026-12-07',"Who checks the code?","A software audit is an expert review of a defined part of the software. A report records what the reviewers found.",['development'],'published','hackenEscapeToken'), x:'https://x.com/Tankothek/status/2129984289576202494', cover:'file-046.webp', body: "What does “audited” mean for EscapeHub? Specialists check a specific part of the software for problems and explain what they found in a report.\n\nNext: what Hacken checked.\n\n#TheEscapeFiles", original: true},
 {...e(47,10,'2026-12-08',"What was checked?","Hacken reviewed the code for the ESCAPE token ($ESC) on Ethereum. The cross-network bridge is outside the scope of this report.",['development'],'published','hackenEscapeToken'), x:'https://x.com/Tankothek/status/2130363414245466441', cover:'file-047.webp', body: "Hacken checked the code for $ESC, EscapeHub’s own cryptocurrency, on the Ethereum network.\n\nNext: which version?\n\nhttps://hacken.io/audits/escape/sca-escape-escape-token-jul2025/\n\n#TheEscapeFiles", original: true},
 {...e(48,10,'2026-12-09',"Check the code version.","Compare the software version Hacken reviewed with the version in use.",['development'],'published','hackenEscapeToken'), x:'https://x.com/Tankothek/status/2130709055824183524', cover:'file-048.webp', body: "Hacken’s EscapeHub report lists the software version it reviewed. Want to know if it applies today? Look for a source connecting that version to the code in use.\n\nNext: what got fixed?\n\n#TheEscapeFiles", original: true},
 {...e(49,10,'2026-12-10',"What got fixed?","Hacken’s final report marks both findings as fixed and lists the updated software version.",['development'],'published','hackenEscapeToken'), x:'https://x.com/Tankothek/status/2131072698361012674', cover:'file-049.webp', body: "Hacken’s audit helped improve the code for $ESC, EscapeHub’s cryptocurrency. The final report marks both findings as fixed and lists the updated version.\n\nNext: how to find the right report.\n\n#TheEscapeFiles", original: true},
 {...e(50,10,'2026-12-11',"The audit at a glance","Hacken’s public report on $ESC shows the scope of the review, the code version checked and the findings marked as fixed.",['development'],'published','hackenEscapeToken'), x:'https://x.com/Tankothek/status/2131433844436074658', cover:'file-050.webp', body: "Hacken’s public $ESC report makes it easier to follow EscapeHub’s work. It shows what was checked, which version was reviewed and what was marked as fixed.\n\nSaturday: a closer look at the report.\n\nhttps://hacken.io/audits/escape/sca-escape-escape-token-jul2025/\n\n#TheEscapeFiles", original: true},
 {...e(51,11,'2026-12-14',"You pay for $ESC.","EscapeHub says ETH or SOL paid in the $ESC presale is converted into stablecoins.",['presale','stablecoins'],'published','escapePresaleFaq'), x:'https://x.com/Tankothek/status/2132521024122130663', cover:'file-051.webp', body: "EscapeHub says it converts ETH or SOL paid in the $ESC presale into stablecoins: cryptocurrencies designed to track a currency such as the US dollar.\n\nTomorrow: Which dollar value counts?\n\n#TheEscapeFiles", original: true},
 {...e(52,11,'2026-12-15',"Which price counts?","EscapeHub says the recorded amount is the US dollar value at the time of the presale purchase.",['presale','pricing'],'published','escapePresaleFaq'), x:'https://x.com/Tankothek/status/2132883390374490535', cover:'file-052.webp', body: "Which dollar value counts in EscapeHub’s $ESC presale? The team says each payment counts at its US dollar value when you buy. Later price changes leave that entry unchanged.\n\nTomorrow: Two buys, one example.\n\n#TheEscapeFiles", original: true},
 {...e(53,11,'2026-12-16',"1 SOL. Two prices.","In this example, two payments of 1 SOL count as US$100 and US$80 toward the $ESC presale, for a total of US$180.",['presale','pricing'],'published','escapePresaleFaq'), x:'https://x.com/Tankothek/status/2133245790839882069', cover:'file-053.webp', body: "Example: two $ESC presale payments use the same amount of SOL, a cryptocurrency. Worth $100 at the first buy and $80 at the second, they add $180 to the total.\n\nTomorrow: What does the goal measure?\n\n#TheEscapeFiles", original: true},
 {...e(54,11,'2026-12-17',"How the presale adds up","The presale goal measures buyer contributions in US dollars. Each payment counts at its value at the time of purchase.",['presale','pricing'],'published','escapePresaleFaq'), x:'https://x.com/Tankothek/status/2133608167733145663', cover:'file-054.webp', body: "What does EscapeHub’s $600,000 presale goal measure? The team adds up the US dollar value of each purchase at the time it was made. It measures what buyers contributed.\n\nTomorrow: How to read a purchase notice.\n\n#TheEscapeFiles", original: true},
 {...e(55,11,'2026-12-18',"Read a purchase notice","The dollar amount in an example $ESC purchase notice shows what one payment was worth at the time of purchase.",['presale','pricing'],'published','escapePresaleFaq'), x:'https://x.com/Tankothek/status/2133970585755804003', cover:'file-055.webp', body: "Reading a $ESC purchase notice? EscapeHub points to its Telegram chat as an example. The US dollar figure shows what that one payment was worth when it was made.\n\nSaturday: From payment to presale total.\n\n#TheEscapeFiles", original: true}
];

const SOURCES = {
 escapePresaleFaq:{name:"EscapeHub: $ESC Presale FAQ",url:"https://presale.escapehub.ai/faq/"},
 hackenEscapeToken:{name:'Hacken: ESCAPE Token Audit',url:'https://hacken.io/audits/escape/sca-escape-escape-token-jul2025/'},
 zdxVesting:{name:'ZDX Hub specification announcement',url:'https://x.com/zerdexmarket/status/2124371074959941636'},
 zdxServices:{name:'ZDX Services',url:'https://zdxhub.io/'},
 firstGraduation:{name:'EscapeHub: First Token Graduation',url:'https://x.com/escape_hub/status/2123870004148072536'},
 verify:{name:'EscapeHub Official Verify',url:'https://escapehub.ai/official-verify/'},
 support:{name:'EscapeHub Support',url:'https://escapehub.ai/support/'},
 signless:{name:'Signless Trading',url:'https://escapehub.ai/learn/signless-trading/'},
 funding:{name:'In-App Fiat On-Ramp',url:'https://escapehub.ai/learn/buy-crypto-with-card/'},
 wallet:{name:'EscapeHub App',url:'https://escapehub.ai/learn/escapehub-app/'},

 whitelist:{name:'Whitelisted Launches',url:'https://escapehub.ai/blog/whitelisted-token-launches-anti-snipe/'},
 fees:{name:'EscapeHub Fees Explained',url:'https://escapehub.ai/learn/escapehub-fees/'},
 faq:{name:'EscapeHub FAQ',url:'https://escapehub.ai/faq/'},
 tokenomics:{name:'$ESC Tokenomics',url:'https://escapehub.ai/tokenomics/'},
 home:{name:'EscapeHub Launchpad',url:'https://escapehub.ai/'}
};

const KNOWLEDGE = [
 {title:'Launch date',text:'EscapeHub currently states November 16, 2026 at 15:00 UTC for the Launchpad. Web and Android are listed for launch; iOS is pending approval.',source:'home'},
 {title:'Bonding-curve fee',text:'While a token is on the bonding curve, EscapeHub states a 1.2% fee per buy or sell: 0.5% to the creator and 0.7% to the protocol.',source:'fees'},
 {title:'Creator options',text:'EscapeHub documents three creator-fee options: keep it, split it across wallets, or redirect it to traders as cashback.',source:'fees'},
 {title:'Whitelist enforcement',text:'EscapeHub states that whitelists are created with the token, stored and checked on-chain, and cannot be edited after creation.',source:'whitelist'},
 {title:'Opening a whitelist',text:'The creator can open a whitelisted token to everyone once and permanently; graduation also removes the whitelist automatically.',source:'whitelist'},
 {title:'Mobile / multichain direction',text:'EscapeHub describes a mobile-first multichain experience with discovery, integrated wallet flows and trading across supported networks.',source:'home'}
];

// One archive record per File; derived display fields are computed without later patches.
const files = FILES.map(f => {
  const id = String(f.n).padStart(3,'0');
  const title = f.original || f.body || (f.n >= 26 && f.n <= 30) ? f.title : f.title.toLowerCase().replace(/(^|[.!?] )\w/g,c=>c.toUpperCase());
  return {...f,id,title:title.replace(/\$esc/g,"$ESC").replace(/\bescapehub\b/g,"EscapeHub"),body:f.body ?? f.topic,tag:WEEKS[f.week].title,cover:f.cover ?? null,original:!!f.original};
});

const germanFiles = {
  "055": ["Eine Kaufmeldung lesen", "Der Dollarbetrag in einer $ESC-Kaufmeldung zeigt den Wert einer einzelnen Zahlung zum Kaufzeitpunkt.", "Wie liest du eine $ESC-Kaufmeldung? Ein Beispiel findest du laut EscapeHub im Telegram-Chat des Projekts. Der US-Dollar-Betrag zeigt, wie viel diese einzelne Zahlung zum Kaufzeitpunkt wert war.\n\nAm Samstag geht es um den Weg von der Zahlung zur Vorverkaufssumme.\n\n#TheEscapeFiles"],
  "054": ["Wie sich die Vorverkaufssumme ergibt", "Für das Vorverkaufsziel zählt der US-Dollar-Wert jeder Zahlung zum Kaufzeitpunkt.", "Was misst das Vorverkaufsziel von 600.000 US-Dollar bei EscapeHub? Für die Summe zählt der US-Dollar-Wert jedes Kaufs zum Kaufzeitpunkt. Sie zeigt, wie viel die Käufer beigetragen haben.\n\nMorgen geht es darum, wie du eine Kaufmeldung liest.\n\n#TheEscapeFiles"],
  "053": ["1 SOL, zwei Preise", "Im Beispiel zählen zwei Zahlungen von je 1 SOL mit 100 bzw. 80 US-Dollar zur Vorverkaufssumme. Zusammen sind das 180 US-Dollar.", "Bei beiden Käufen im Beispiel zum $ESC-Vorverkauf wird jeweils 1 SOL gezahlt. Beim ersten Kauf ist 1 SOL 100 US-Dollar wert, beim zweiten 80 US-Dollar. Die erfassten Beträge ergeben zusammen 180 US-Dollar.\n\nMorgen geht es darum, was das Ziel misst.\n\n#TheEscapeFiles"],
  "052": ["Welcher Kurs zählt?", "Laut EscapeHub zählt der US-Dollar-Gegenwert zum Zeitpunkt des Kaufs im Vorverkauf.", "Welcher Dollarwert zählt beim $ESC-Vorverkauf von EscapeHub? Das Team sagt, dass jede Zahlung mit ihrem US-Dollar-Wert zum Kaufzeitpunkt erfasst wird. Spätere Kursänderungen ändern diesen Eintrag nicht.\n\nMorgen: Zwei Käufe, ein Beispiel.\n\n#TheEscapeFiles"],
  "051": ["Du bezahlst für $ESC.", "EscapeHub gibt an, ETH- oder SOL-Zahlungen im $ESC-Vorverkauf in Stablecoins umzutauschen.", "Laut EscapeHub werden ETH oder SOL, die im $ESC-Vorverkauf bezahlt werden, in Stablecoins umgetauscht. Das sind Kryptowährungen, die dem Wert einer Währung wie dem US-Dollar folgen sollen.\n\nMorgen: Welcher Dollarwert zählt?\n\n#TheEscapeFiles"],
  "050": ["Das Audit auf einen Blick", "Hackens öffentlicher Bericht zu $ESC zeigt den Prüfumfang, die geprüfte Codeversion und die als behoben gekennzeichneten Feststellungen.", "Hackens öffentlicher Bericht zu $ESC macht die Arbeit von EscapeHub leichter nachvollziehbar. Er zeigt, was geprüft wurde, welche Version untersucht wurde und welche Feststellungen als behoben gekennzeichnet sind.\n\nAm Samstag schauen wir uns den Bericht genauer an.\n\nhttps://hacken.io/audits/escape/sca-escape-escape-token-jul2025/\n\n#TheEscapeFiles"],
  "049": ["Was wurde korrigiert?", "Hackens Abschlussbericht kennzeichnet beide Feststellungen als behoben und nennt die aktualisierte Version.", "Hackens Audit hat dazu beigetragen, den Code für $ESC, die Kryptowährung von EscapeHub, zu verbessern. Im Abschlussbericht sind beide Feststellungen als behoben gekennzeichnet. Die aktualisierte Version ist dort ebenfalls angegeben.\n\nAls Nächstes: Wie findest du den passenden Bericht?\n\n#TheEscapeFiles"],
  "048": ["Prüfe die Codeversion.", "Vergleiche die von Hacken geprüfte Version mit der Version, die im Einsatz ist.", "Hackens Bericht zu EscapeHub nennt die geprüfte Softwareversion. Möchtest du wissen, ob die Ergebnisse heute noch gelten? Suche nach einer Quelle, die diese Version mit dem aktuell eingesetzten Code verbindet.\n\nAls Nächstes: Was wurde korrigiert?\n\n#TheEscapeFiles"],
  "047": [
    "Was wurde geprüft?",
    "Hacken hat den Code des ESCAPE-Tokens ($ESC) auf Ethereum geprüft. Die Bridge zwischen Netzwerken liegt außerhalb dieses Prüfberichts.",
    "Hacken hat den Code für $ESC, die eigene Kryptowährung von EscapeHub, im Ethereum-Netzwerk geprüft.\n\nAls Nächstes: Welche Version?\n\nhttps://hacken.io/audits/escape/sca-escape-escape-token-jul2025/\n\n#TheEscapeFiles"
  ],
  "046": [
    "Wer prüft den Code?",
    "Bei einem Software-Audit untersuchen Fachleute einen festgelegten Teil der Software. Ein Bericht hält ihre Ergebnisse fest.",
    "Was bedeutet „audited“ bei EscapeHub? Fachleute prüfen einen bestimmten Teil der Software auf Probleme und erklären in einem Bericht, was sie gefunden haben.\n\nAls Nächstes: Was Hacken geprüft hat.\n\n#TheEscapeFiles"
  ],
  "045": [
    "Guthaben verschieben und Token kaufen",
    "Nach der Übertragung kann das Guthaben im Zielnetzwerk bleiben. Einen Token kaufst du separat auf seiner Seite.",
    "Dein Guthaben ist über die EscapeHub-Bridge angekommen? Du kannst es in diesem Netzwerk lassen. Wenn du damit einen Token kaufen willst, startest du den Kauf separat auf der Seite des Tokens.\n\nAm Samstag: die Bridge Schritt für Schritt.\n\n#TheEscapeFiles"
  ],
  "044": [
    "Ist dein Guthaben angekommen?",
    "Suche die Übertragung im Verlauf der EscapeHub-Bridge und prüfe ihren Status sowie dein Guthaben im Zielnetzwerk.",
    "Du hast Guthaben mit der EscapeHub-Bridge verschoben?\n• Öffne den Verlauf („History“) und suche deine Übertragung.\n• Prüfe, ob dort „Delivered“ (zugestellt) steht.\n• Kontrolliere vor dem erneuten Senden dein Guthaben im Zielnetzwerk.\n\nAls Nächstes: Guthaben verschieben oder etwas kaufen?\n\n#TheEscapeFiles"
  ],
  "043": [
    "Vor dem Senden prüfen",
    "Prüfe in der EscapeHub-Bridge den Sendebetrag, den geschätzten und den minimalen Empfangsbetrag sowie die geschätzten Gebühren.",
    "Bevor du in EscapeHub auf „Bridge“ tippst, prüfe:\n• Du sendest: Betrag, der abgeht\n• Du erhältst · Schätzung: erwarteter Betrag\n• Mindestempfang: kleinster Betrag in der Vorschau\n• Geschätzte Gebühren: erwartete Kosten\n\nAls Nächstes: Ist dein Guthaben angekommen?\n\n#TheEscapeFiles"
  ],
  "042": [
    "Das richtige Netzwerk wählen",
    "Prüfe in der EscapeHub-Bridge das Netzwerk unter beiden ETH-Feldern: Base beim Senden, Ethereum beim Empfangen.",
    "In diesem Beispiel aus der EscapeHub-Bridge steht in beiden Feldern ETH. Schau auf den Netzwerknamen darunter: Bei „Du sendest“ steht Base, bei „Du erhältst“ Ethereum. Prüfe beides vor dem Senden.\n\nAls Nächstes geht es darum, den geschätzten Empfangsbetrag zu lesen.\n\n#TheEscapeFiles"
  ],
  "041": [
    "Was ist eine Krypto-Bridge?",
    "Eine Krypto-Bridge verschiebt Guthaben zwischen unterstützten Netzwerken. Die Bridge von EscapeHub funktioniert im Browser und auf Android.",
    "Dein Guthaben liegt auf einem Krypto-Netzwerk, aber die App, die du nutzen willst, läuft auf einem anderen. Was jetzt?\n\nDie Bridge von EscapeHub verschiebt Guthaben zwischen unterstützten Netzwerken. Sie funktioniert im Browser und auf Android.\n\nAls Nächstes geht es um die Wahl des richtigen Netzwerks.\n\n#TheEscapeFiles"
  ],
  "040": [
    "Was ist Token-Vesting?",
    "Ein Vesting-Zeitplan legt fest, wann ein Teil der Token eines Projekts verfügbar wird. Das Team hinter $ZDX hat ein Tool für solche Zeitpläne vorgestellt.",
    "Vesting legt fest, wann ein Teil der Token eines Projekts verfügbar wird. Das Team hinter $ZDX hat ein Tool beschrieben, mit dem sich dieser Zeitplan festlegen lässt.\n\nMorgen auf Paragraph geht es darum, was ZDX über den Handel hinaus bietet.\n\n#TheEscapeFiles"
  ],
  "039": [
    "Individuelle Telegram-Bots.",
    "Das ZDX-Team bietet individuelle Telegram-Bots an. Ein Bot kann neue Mitglieder begrüßen und ihnen die offiziellen Links eines Projekts zeigen.",
    "Ein individueller Telegram-Bot könnte neue Mitglieder begrüßen und auf die offiziellen Links eines Projekts hinweisen. Individuelle Telegram-Bots gehören zu den Dienstleistungen, die das ZDX-Team direkt anbietet."
  ],
  "038": [
    "Finde Fachleute für dein Kryptoprojekt.",
    "ZDX Services listet Design-, Entwicklungs- und weitere Dienstleistungen für Kryptoprojekte. Je nach Anbieter kommen $ZDX, SOL oder USDC als Zahlungsmittel infrage.",
    "Du brauchst ein Logo für ein Kryptoprojekt? Auf ZDX Services findest du Designer, Entwickler und weitere Dienstleister. Je nach Anbieter kannst du ihre Arbeit in $ZDX, SOL oder USDC bezahlen."
  ],
  "037": [
    "Die erste Handelsphase ist vorbei.",
    "$ZDX erschien auf EscapeHub unter „Graduated“, nachdem die erste Handelsphase endete. Der Handel wechselte zu EscapeSwap auf Solana.",
    "Bei der $ZDX-Order stand „Migration Buy“. Später erschien $ZDX auf EscapeHub unter „Graduated“. Dieser Status markiert das Ende der ersten Handelsphase. Der Handel wechselte zu EscapeSwap auf Solana."
  ],
  "036": [
    "Der Kauf, der den Wechsel auslöste.",
    "$ZDX war der erste Token auf EscapeHub, der seine Bonding Curve abschloss und zu EscapeSwap wechselte. Die Community betreibt auch ZDX Services, einen Marktplatz für Krypto-Dienstleistungen.",
    "$ZDX war der erste Token auf EscapeHub, der seine Bonding Curve abschloss und zu EscapeSwap wechselte. Die Community betreibt auch ZDX Services, einen Marktplatz für Krypto-Dienstleistungen."
  ],
  "034": [
    "Hilfe sollte nicht mit einer Zahlung beginnen.",
    "Laut EscapeHub verlangt das Team keine Vorauszahlung für Hilfe. Wenn jemand Geld verlangt, verlasse den Chat und öffne keine Links aus der Nachricht.",
    "Jemand verlangt Geld, bevor er dir hilft? Laut EscapeHub bittet dich das Team nie, zuerst Geld zu senden. Zahle nichts, öffne keine Links aus der Nachricht und verlasse den Chat."
  ],
  "035": [
    "Was solltest du dem Support sagen?",
    "Nenne dem EscapeHub-Support die Plattform, deine Schritte und das Problem. Gib eine Fehlermeldung im Wortlaut an. Passwörter und Wiederherstellungswörter bleiben privat.",
    "Frage an den EscapeHub-Support? Nenne Plattform (Web, Android oder iOS), Schritte und Problem. Gib Fehlermeldungen im Wortlaut an. Passwörter und Wiederherstellungswörter bleiben privat."
  ],
  "001": [
    "Warum mit Whitelist starten?",
    "Wie früher Zugang eine Community vor automatisierten Käufen zum Start schützen kann.",
    "Wie früher Zugang eine Community vor automatisierten Käufen zum Start schützen kann."
  ],
  "002": [
    "Kein Zeitfenster für Sniper",
    "Token und Whitelist werden gemeinsam erstellt. Der Schutz greift damit ab dem Start.",
    "Token und Whitelist werden gemeinsam erstellt. Der Schutz greift damit ab dem Start."
  ],
  "003": [
    "Auf der Blockchain festgelegt",
    "Die Whitelist wird auf der Blockchain gespeichert und geprüft. Nach der Erstellung lässt sie sich nicht bearbeiten.",
    "Die Whitelist wird auf der Blockchain gespeichert und geprüft. Nach der Erstellung lässt sie sich nicht bearbeiten."
  ],
  "004": [
    "Wer bekommt Zugang?",
    "Während der geschlossenen Phase können Wallets auf der Whitelist kaufen. Verkäufe bleiben möglich.",
    "Während der geschlossenen Phase können Wallets auf der Whitelist kaufen. Verkäufe bleiben möglich."
  ],
  "005": [
    "Wann öffnet sich der Handel?",
    "Ersteller können den Handel dauerhaft öffnen. Auch der Übergang in die nächste Handelsphase beendet die Whitelist.",
    "Ersteller können den Handel dauerhaft öffnen. Auch der Übergang in die nächste Handelsphase beendet die Whitelist."
  ],
  "006": [
    "Ein Anteil für die Ersteller",
    "Wie EscapeHub Ersteller an Handelsgebühren beteiligt.",
    "Diese Woche: Wie Handelsgebühren Projekte unterstützen.\n\nIn EscapeHubs Modell erhalten Ersteller einen Gebührenanteil, wenn ihre Token gekauft oder verkauft werden.\n\nMorgen: ein Rechenbeispiel."
  ],
  "007": [
    "Was bedeutet 0,5 %?",
    "Ein Rechenbeispiel für den Gebührenanteil bei einem Handel über 100 US-Dollar.",
    "Ein Handel über $100: Laut EscapeHub entfallen in der Startphase $0.50 auf den Ersteller des digitalen Werts und $0.70 auf die Plattform. Zusammen sind das $1.20 Handelsgebühr.\n\nMorgen: Wofür lässt sich der Anteil nutzen?"
  ],
  "008": [
    "Den nächsten Schritt finanzieren",
    "Wie Gebühreneinnahmen Entwicklung, Design oder den nächsten Projektschritt unterstützen können.",
    "Eine Funktion, die sich die Community wünscht: Ein Projekt könnte seinen Anteil an EscapeHubs Handelsgebühren nutzen, um die Umsetzung mitzufinanzieren.\n\nDas Bild zeigt mögliche Verwendungen.\n\nMorgen: Wer bekommt den Anteil?"
  ],
  "009": [
    "Wer bekommt den Gebührenanteil?",
    "Welche Möglichkeiten Ersteller bei der Verteilung ihres Gebührenanteils haben.",
    "Wer bekommt den Gebührenanteil?\n\nEscapeHubs Modell bietet Erstellern digitaler Werte drei Optionen: behalten, mit anderen teilen oder an Käufer und Verkäufer zurückgeben.\n\nMorgen: Wie geht es nach der Startphase weiter?"
  ],
  "010": [
    "Nach dem Start",
    "Der Gebührenanteil für Ersteller kann auch nach der Startphase weiterlaufen.",
    "In EscapeHubs Modell erhalten Token-Ersteller auch nach der Startphase einen Teil der Handelsgebühren.\n\nMorgen auf Paragraph: Wie Handelsgebühren ein Projekt unterstützen können."
  ],
  "011": [
    "Wähle dein Netzwerk",
    "Zielgruppe, Kosten und benötigte Funktionen helfen bei der Wahl des Netzwerks.",
    "Wo soll dein Token starten? Beachte, wen du erreichen möchtest, die Kosten und die Funktionen, die dein Projekt braucht.\n\nDiese Woche: mehrere Netzwerke, eine Plattform."
  ],
  "012": [
    "Mehrere Netzwerke, eine Plattform",
    "Mehrere unterstützte Netzwerke innerhalb einer Plattform.",
    "Mehrere unterstützte Netzwerke innerhalb einer Plattform."
  ],
  "013": [
    "Mach deinen Token auffindbar",
    "Bei der Suche nach neuen Token geht es auch darum, die Idee hinter dem Projekt zu verstehen.",
    "Bei der Suche nach neuen Token geht es auch darum, die Idee hinter dem Projekt zu verstehen."
  ],
  "014": [
    "Deine Token im Überblick",
    "Die Plattform zeigt Token aus verschiedenen Netzwerken in einer gemeinsamen Übersicht.",
    "Die Plattform zeigt Token aus verschiedenen Netzwerken in einer gemeinsamen Übersicht."
  ],
  "015": [
    "Teile deinen Token verständlich",
    "Ein Token-Link lässt sich zusammen mit der Idee hinter dem Projekt teilen.",
    "Ein Token-Link lässt sich zusammen mit der Idee hinter dem Projekt teilen."
  ],
  "016": [
    "Woher kommt der erste Preis?",
    "Der Startpreis ergibt sich aus einer festgelegten Berechnung.",
    "Der Startpreis ergibt sich aus einer festgelegten Berechnung."
  ],
  "017": [
    "Bleibt der Startpreis gleich?",
    "Käufe und Verkäufe ändern den Preis entlang der Preisbildungskurve.",
    "Käufe und Verkäufe ändern den Preis entlang der Preisbildungskurve."
  ],
  "018": [
    "Wann beginnt die nächste Phase?",
    "Der Token wechselt automatisch in die nächste Phase, sobald die Bedingungen dafür erfüllt sind.",
    "Der Token wechselt automatisch in die nächste Phase, sobald die Bedingungen dafür erfüllt sind."
  ],
  "019": [
    "Gleicher Token, nächste Phase",
    "Auf Solana läuft der Handel anschließend auf EscapeSwap weiter. Token und Netzwerk bleiben gleich.",
    "Auf Solana läuft der Handel anschließend auf EscapeSwap weiter. Token und Netzwerk bleiben gleich."
  ],
  "020": [
    "Nach dem Start auf EVM",
    "Für unterstützte Ethereum-kompatible Netzwerke nennt EscapeHub Uniswap v4 als Handelsplatz nach der Startphase.",
    "Für unterstützte Ethereum-kompatible Netzwerke nennt EscapeHub Uniswap v4 als Handelsplatz nach der Startphase."
  ],
  "021": [
    "Eine Plattform, zwei Starts",
    "Der Start des EscapeHub Launchpads und der Start von $ESC sind zwei getrennte Meilensteine.",
    "Der Start des EscapeHub Launchpads und der Start von $ESC sind zwei getrennte Meilensteine."
  ],
  "022": [
    "Die Plattform finanziert den nächsten Schritt",
    "Laut damaliger Planung können Einnahmen des Launchpads helfen, die verbleibende Finanzierung des Vorverkaufs zu decken.",
    "Laut damaliger Planung können Einnahmen des Launchpads helfen, die verbleibende Finanzierung des Vorverkaufs zu decken."
  ],
  "023": [
    "Wie Rückkäufe funktionieren sollen",
    "Die damalige Planung sieht einen Zusammenhang zwischen Plattformgebühren und künftigen $ESC-Rückkäufen vor.",
    "Die damalige Planung sieht einen Zusammenhang zwischen Plattformgebühren und künftigen $ESC-Rückkäufen vor."
  ],
  "024": [
    "$ESC bietet weitere Möglichkeiten",
    "Mögliche Einsatzbereiche für $ESC umfassen Plattformvorteile und Premium-Funktionen.",
    "Mögliche Einsatzbereiche für $ESC umfassen Plattformvorteile und Premium-Funktionen."
  ],
  "025": [
    "Nach dem Rückkauf",
    "Die damalige Planung beschreibt, wie zurückgekaufte $ESC gesperrt werden könnten.",
    "Die damalige Planung beschreibt, wie zurückgekaufte $ESC gesperrt werden könnten."
  ],
  "026": [
    "Noch eine Woche",
    "Die Ausgabe kündigte den Web- und Android-Start für den 16. November um 15 Uhr UTC an. Die Freigabe für iOS stand noch aus.",
    "Die Ausgabe kündigte den Web- und Android-Start für den 16. November um 15 Uhr UTC an. Die Freigabe für iOS stand noch aus."
  ],
  "027": [
    "Deine Wallet. Direkt integriert.",
    "Eine Wallet direkt in EscapeHub erstellen.",
    "Mit der integrierten Wallet kannst du digitale Token halten, senden und empfangen. Eine separate Wallet-App brauchst du dafür nicht."
  ],
  "028": [
    "Vertraut einsteigen.",
    "Guthaben per Karte, Apple Pay oder Google Pay hinzufügen. Das Aufladen und der Kauf eines Projekt-Tokens sind getrennte Schritte.",
    "Guthaben per Karte, Apple Pay oder Google Pay hinzufügen. Das Aufladen und der Kauf eines Projekt-Tokens sind getrennte Schritte."
  ],
  "029": [
    "Erst entdecken, dann kaufen",
    "Projekte entdecken, Details lesen und interessante Projekte vor dem Kauf auf einer Merkliste sammeln.",
    "Projekte entdecken, Details lesen und interessante Projekte vor dem Kauf auf einer Merkliste sammeln."
  ],
  "030": [
    "Kaufen ohne zusätzliche Pop-ups",
    "Die integrierte Wallet ermöglicht Käufe und Verkäufe ohne eigene Wallet-Bestätigung für jeden Handel.",
    "Die integrierte Wallet ermöglicht Käufe und Verkäufe ohne eigene Wallet-Bestätigung für jeden Handel."
  ],
  "031": [
    "Direkt zur Quelle",
    "Auf escapehub.ai findest du die offiziellen Links zum Launchpad und Neuigkeiten zum Start.",
    "Auf escapehub.ai findest du die offiziellen Links zum Launchpad und Neuigkeiten zum Start."
  ],
  "032": [
    "Brauchst du Hilfe mit EscapeHub?",
    "Drei offizielle Wege zum EscapeHub-Support.",
    "Drei offizielle Wege zum EscapeHub-Support."
  ],
  "033": [
    "Prüfe, wer dich kontaktiert hat",
    "Wenn sich jemand als Mitglied des EscapeHub-Teams ausgibt, prüfe vor deiner Antwort den genauen Telegram-Nutzernamen oder die E-Mail-Adresse mit dem offiziellen Prüftool.",
    "Wenn sich jemand als Mitglied des EscapeHub-Teams ausgibt, prüfe vor deiner Antwort den genauen Telegram-Nutzernamen oder die E-Mail-Adresse mit dem offiziellen Prüftool."
  ]
};
