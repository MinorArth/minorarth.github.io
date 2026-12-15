const LOGO_IMAGE = "../img/mam_white.png";
const LOGO_TITLE = "Minor Arth";
const LOGO_LINK = "..";
const ALBUM_TITLE = getMeta("og_title") || document.title;
const ALBUM_DESCRIPTION = getMeta("og_description");
const ALBUM_LINK = "https://www.mediafire.com/file/1oe1bgtr6v6uo9x/MinorArth-DepecheModeMashups-volume2.zip/file";
const ALBUM_ARTIST = "Minor Arth";
const TRACK_LINK_PATH = "https://remix.audio/track/";
const AUDIO_PATH = "https://remix.audio/uploads/tracks/";
const IMAGE_PATH = "./artwork/";
const AUDIO_TYPE = ".mp3";
const IMAGE_TYPE = ".jpg";
const PLAYER_IMAGE = getMeta("og_image");

const links = {
	"<": "..",
	"DM Mashups vol. 1": "../dmvolume1",
	"vol. 3": "../dmvolume3",
	"Mega": "https://mega.nz/folder/QxVglBCY#t7g1p9OZGuhoAApYMyxNWg",
	"remix.audio": "https://remix.audio/playlist/2790",
	"DM Mashup Videos": "https://www.youtube.com/watch?v=FD4xU1Oj8pE&list=PLUq5Z5VhjxM1p4sMIlk6zFlnBRW5hJt1r",
	"Facebook": "https://www.facebook.com/MinorArthMashup"
};

var items = {
	"Part 1": [
		{
			"id": 83613,
			"image": "The Alan Parsons Project - Depeche Mode - Nothing -- Sirius mix.jpg",
			"localFile": "The Alan Parsons Project - Depeche Mode - Nothing -- Sirius mix.mp3",
			"file": "2123747766_875254152_215530944.mp3",
			"sources": [ 
				"The Alan Parsons Project - Sirius | 1982", 
				"Sirius | Disco Demolition remix | 2017",
				"Depeche Mode - Nothing | 1987" 
			],
			"title": "Nothing | Sirius mix",
			"artists": "The Alan Parsons Project / Depeche Mode",
			"links": { "French version | Desireless": "https://remix.audio/track/79582" }
		},
		{
			"id": 34091,
			"image": "Depeche Mode - Kate Bush - Running Stripped.jpg",
			"localFile": "Depeche Mode - Kate Bush - Running Stripped.mp3",
			"file": "1925052501_1082957309_712549437.mp3",
			"sources": [	
				"Depeche Mode - Stripped | 1986",
				"Kate Bush - Running Up That Hill | 1985", 
				"Placebo - Running Up That Hill | 2003"
			],
			"title": "Running Stripped",
			"artists": "Depeche Mode / Kate Bush",
			"video": "https://youtu.be/RDwHZ9A_aww",
			"links": { "Mash Celebration": "../dmmashcelebration?kate" }
		},
		{
			"id": 18641,
			"image": "The Cure - Depeche Mode - Burn In My Shoes.jpg",
			"localFile": "The Cure - Depeche Mode - Burn In My Shoes.mp3",
			"file": "539992854_1095328202_1685599627.mp3",
			"sources": [
				"The Cure - Burn | 1994",
				"Depeche Mode - Walking In My Shoes | 1993"
			],
			"title": "Burn In My Shoes",
			"artists": "The Cure / Depeche Mode",
			"video": "https://youtu.be/TFOJ7QWNnqw"
		},
		{
			"id": 78339,
			"image": "Hans Zimmer - Depeche Mode - Never Let Me Down Behind The Wheel -- F1 mix.jpg",
			"localFile": "Hans Zimmer - Depeche Mode - Never Let Me Down Behind The Wheel -- F1 mix.mp3",
			"file": "916359693_589447145_1828530525.mp3",
			"sources": [
				"Hans Zimmer - F1 | 2025",
				"Depeche Mode - Never Let Me Down Again | 1987",
				"Depeche Mode - Behind The Wheel | 1987"
			],
			"title": "Never Let Me Down Behind The Wheel | F1 mix",
			"artists": "Hans Zimmer / Depeche Mode"
		},
		{
			"id": 21884,
			"image": "David Bowie - Depeche Mode - A Question Of Time And Space, Boy.jpg",
			"localFile": "David Bowie - Depeche Mode - A Question Of Time And Space, Boy.mp3",
			"file": "122331518_765031649_2131110985.mp3",
			"sources": [
				"David Bowie - Hallo Spaceboy | 1995",
				"Depeche Mode - A Question Of Time | 1986"
			],
			"title": "A Question Of Time And Space, Boy",
			"artists": "David Bowie / Depeche Mode",
			"video": "https://youtu.be/Gz4_Tn0pmf0",
			"links": { "Mash Celebration": "../dmmashcelebration?bowie", "Bowie mashups": "../bowie" }
		},
		{
			"id": 86892,
			"file": "1991331564_2011994114_853964522.mp3",
			"image": "Dido - Depeche Mode - Enjoy The Silence -- Hunter mix.jpg",
			"localFile": "Dido - Depeche Mode - Enjoy The Silence -- Hunter mix.mp3",
			"sources": [
				"Dido - Hunter | 1999", 
				"Depeche Mode - Enjoy The Silence | 1990"
			],
			"title": "Enjoy The Silence | Hunter mix",
			"artists": "Dido / Depeche Mode"
		},
		{
			"id": 92189,
			"file": "1858886387_1609241534_483624491.mp3",
			"image": "Garbage - Depeche Mode - The World Is Not Enough When I Lose Myself.jpg",
			"localFile": "Garbage - Depeche Mode - The World Is Not Enough When I Lose Myself.mp3",
			"sources": [
				"Garbage - The World Is Not Enough | 1999",
				"Depeche Mode - Only When I Lose Myself | 1998"
			],
			"title": "The World Is Not Enough When I Lose Myself",
			"artists": "Garbage / Depeche Mode",
			"links": { "Mashing Too Much TV": "../m2mtv?world" }
		},
		{
			"id": 85225,
			"image": "Duran Duran - Depeche Mode - Here Is A Prayer To Save The House.jpg",
			"localFile": "Duran Duran - Depeche Mode - Here Is A Prayer To Save The House.mp3",
			"file": "1077244980_531278487_1790018421.mp3",
			"sources": [
				"Duran Duran - Save A Prayer | 1982",
				"Depeche Mode - Here Is The House | 1986"
			],
			"title": "Here Is A Prayer To Save The House",
			"artists": "Duran Duran / Depeche Mode",
			"links": { "Mash Celebration": "../dmmashcelebration?duran" }
		},
		{
			"id": 83386,
			"image": "Mesh - Depeche Mode - New Dress -- Defender mix.jpg",
			"localFile": "Mesh - Depeche Mode - New Dress -- Defender mix.mp3",
			"file": "1647416626_312490339_1680942115.mp3",
			"sources": [ 
				"mesh - My Defender | 1999",
				"Depeche Mode - New Dress | 1986"
			],
			"title": "New Dress | Defender mix",
			"artists": "Mesh / Depeche Mode",
			"video": "https://youtu.be/8JjinVvgMnQ",
			"links": { "Mash Celebration": "../dmmashcelebration?mesh", "Download": "https://mega.nz/folder/QxVglBCY#t7g1p9OZGuhoAApYMyxNWg/folder/Fl8zAIrK" }
		},
		{
			"id": 84141,
			"image": "Massive Attack - Depeche Mode - Angel In Your Room.jpg",
			"localFile": "Massive Attack - Depeche Mode - Angel In Your Room.mp3",
			"file": "2013050092_1238695660_2062784907.mp3",
			"sources": [
				"Massive Attack - Angel | 1998",
				"Depeche Mode - In Your Room | 1993"
			],
			"title": "Angel In Your Room",
			"artists": "Massive Attack / Depeche Mode"
		},
		{
			"id": 82023,
			"image": "Danny Elfman - Depeche Mode - Wednesday's Dressed In Black.jpg",
			"localFile": "Danny Elfman - Depeche Mode - Wednesday's Dressed In Black.mp3",
			"file": "160234334_579328652_1618604042.mp3",
			"sources": [
				"Danny Elfman - Wednesday theme | 2022",
				"Depeche Mode - Dressed In Black | 1986"
			],
			"title": "Wednesday's Dressed In Black",
			"artists": "Danny Elfman / Depeche Mode",
			"video": "https://youtu.be/1m3Xct6_BEM",
			"links": { "Mash Celebration": "../dmmashcelebration?wednesday", "AudioBoots Halloween 2025": "../ah2025?wednesday" }
		},
		{
			"id": 61518,
			"image": "Erik Satie - Depeche Mode - It Doesn't Matter Two -- Gnossienne 1 mix.jpg",
			"localFile": "Erik Satie - Depeche Mode - It Doesn't Matter Two -- Gnossienne 1 mix.mp3",
			"file": "1133357380_686093585_496239563.mp3",
			"sources": [
				"Erik Satie - Gnossienne No. 1",
				"Depeche Mode - It Doesn't Matter Two | 1986"
			],
			"title": "It Doesn't Matter Two | Gnossienne 1 mix",
			"artists": "Erik Satie / Depeche Mode",
			"links": { "Mash Celebration": "../dmmashcelebration?satie" }
		},
	],
	"Part 2": [
		{
			"id": 91469,
			"file": "1529318096_1376555518_1791564281.mp3",
			"image": "Isaac Hayes - Depeche Mode - Halo -- Shaft mix.jpg",
			"localFile": "Isaac Hayes - Depeche Mode - Halo -- Shaft mix.mp3",
			"sources": [
				"Isaac Hayes - Shaft theme | 1971",
				"Depeche Mode - Halo | 1990"
			],
			"title": "Halo | Shaft mix",
			"artists": "Isaac Hayes / Depeche Mode",
			"video": "https://youtu.be/d4BN58njT5g",
			"links": { 
				"Download": "https://mega.nz/folder/QxVglBCY#t7g1p9OZGuhoAApYMyxNWg/folder/Fl8zAIrK",
				"Boot Of The Day": "https://www.facebook.com/bootoftheday/posts/pfbid09eHPwBQXbTGG9M5XMX5w5ASEfXYL1PBoAAexkbZcoAF5auvcPjNFY5wzwiMnGW9tl",
				"Halo Robots": "../dmvolume1?halo"
			}
		},
		{
			"id": 86605,
			"file": "577250028_1316890818_510530154.mp3",
			"image": "The Hu - Depeche Mode - Yuve Yu Jesus.jpg",
			"localFile": "The Hu - Depeche Mode - Yuve Yu Jesus.mp3",
			"sources": [
				"The Hu - Yuve Yuve Yu | 2019",
				"Depeche Mode - Personal Jesus | 1989",
			],
			"title": "Yuve Yu Jesus",
			"artists": "The Hu / Depeche Mode"
		},
		{
			"id":"90697",
			"file": "366768191_279510113_444035936.mp3",
			"image": "Didier Marouani - Depeche Mode - Little 15 -- Space Opera mix.jpg",
			"localFile": "Didier Marouani - Depeche Mode - Little 15 -- Space Opera mix.mp3",
			"sources": [
				"Didier Marouani - Space Opera Part 1 | 1988",
				"Depeche Mode - Little 15 | 1987",
				"Depeche Mode - Pimpf | 1987"
			],
			"title": "Little 15 | Space Opera mix",
			"artists": "Didier Marouani / Depeche Mode",
			"links": { "Amour & Violence mix": "../dmvolume1?little" }
		},
		{
			"id": 18059,
			"image": "U2 - Depeche Mode - Lemon In My Eyes.jpg",
			"localFile": "U2 - Depeche Mode - Lemon In My Eyes.mp3",
			"file": "34747308_1944492979_271738510.mp3",
			"sources": [
				"U2 - Lemon | 1993",
				"Depeche Mode - World In My Eyes | 1990"
			],
			"title": "Lemon In My Eyes",
			"artists": "U2 / Depeche Mode",
			"video": "https://youtu.be/W8N-BNBRn00",
			"links": { "Do I Feel Loved ?": "../dmvolume3?U2" }
		},
		{
			"id": 80150,
			"image": "DNA - Depeche Mode - Serenissima Of Sin.jpg",
			"localFile": "DNA - Depeche Mode - Serenissima Of Sin.mp3",
			"file": "899354791_689222421_1729546956.mp3",
			"sources": [
				"DNA - La Serenissima | 1990",
				"Depeche Mode - Sea Of Sin | 1990"
			],
			"title": "Serenissima Of Sin",
			"artists": "DNA / Depeche Mode",
			"links": { "The Sea Of Sin Is Mine": "../dmvolume3?mine" }
		},
		{
			"id": 83898,
			"image": "Depeche Mode - Garbage - Mercy Crush.jpg",
			"localFile": "Depeche Mode - Garbage - Mercy Crush.mp3",
			"file": "1121077605_1335658993_1298417421.mp3",
			"sources": [
				"Depeche Mode - Mercy In You | 1993",
				"Garbage - #1 Crush | 1995" 
			],
			"title": "Mercy Crush",
			"artists": "Depeche Mode / Garbage",
			"video": "https://youtu.be/S_fdlsUJuz8" 
		},
		{
			"id": 58017,
			"image": "Massive Attack - Depeche Mode - Harm's No Good.jpg",
			"localFile": "Massive Attack - Depeche Mode - Harm's No Good.mp3",
			"file": "1900343156_1049001071_817223581.mp3",
			"sources": [
				"Massive Attack / Shara Nelson - Safe From Harm | 1991",
				"Depeche Mode - It's No Good | 1997"
			],
			"title": "Harm's No Good",
			"artists": "Massive Attack / Depeche Mode",
			"video": "https://youtu.be/8AtPH5C1qdc"
		},
		{
			"id": 83021,
			"image": "Led Zeppelin - Depeche Mode - I Feel The Levee Break.jpg",
			"localFile": "Led Zeppelin - Depeche Mode - I Feel The Levee Break.mp3",
			"file": "1251425531_1647542854_269303261.mp3",
			"sources": [
				"Led Zeppelin - When The Levee Breaks | 1971",
				"Depeche Mode - I Feel You | 1993",
				"Mélanie De Biasio - I Feel You | 2013"
			],
			"title": "I Feel The Levee Break",
			"artists": "Led Zeppelin / Depeche Mode",
			"video": "https://youtu.be/_TcU5wb0Vsc"
		},
		{
			"id": 85448,
			"image": "Depeche Mode - David Bowie - I'm Afraid Of A Gun.jpg",
			"localFile": "Depeche Mode - David Bowie - I'm Afraid Of A Gun.mp3",
			"file": "367556997_925809171_1383487804.mp3",
			"sources": [
				"Depeche Mode - Barrel Of A Gun | 1997",
				"David Bowie - I'm Afraid Of Americans | 1997"
			],
			"title": "I'm Afraid Of A Gun",
			"artists": "Depeche Mode / David Bowie",
			"video": "https://youtu.be/XdMTSEDxo0M",
			"links": { "GTA Los Santos / Live 2000": "https://remix.audio/explore/filter/afraidofagun", "Bowie mashups": "../bowie" }
		},
		{
			"id": 89321,
			"file": "934432182_1767507942_1028361083.mp3",
			"image": "Type O Negative - Depeche Mode - One Caress To Death.jpg",
			"localFile": "Type O Negative - Depeche Mode - One Caress To Death.mp3",
			"sources": [
				"Type O Negative - Love You To Death | 1996",
				"Depeche Mode - One Caress | 1993"
			],
			"title": "One Caress To Death",
			"artists": "Type O Negative / Depeche Mode",
			"video": "https://vimeo.com/1182566048"
		},
		{
			"id": 86309,
			"file": "907033917_813841206_289790538.mp3",
			"image": "The Korgis - Depeche Mode - Everybody's Got To Learn The Truth.jpg",
			"localFile": "The Korgis - Depeche Mode - Everybody's Got To Learn The Truth.mp3",
			"sources": [
				"The Korgis - Everybody's Got To Learn Sometime | 1980",
				"Depeche Mode - Policy Of Truth | 1990"
			],
			"title": "Everybody's Got To Learn The Truth",
			"artists": "The Korgis / Depeche Mode",
			"video": "https://youtu.be/UOpZ-wO-DBY"
		},
		{
			"id": 87367,
			"file": "1555008149_1473015221_1499754208.mp3",
			"image": "Elton John - Depeche Mode - Song For Sometimes.jpg",
			"localFile": "Elton John - Depeche Mode - Song For Sometimes.mp3",
			"sources": [
				"Elton John - Song For Guy | 1977",
				"Depeche Mode - Sometimes | 1986",
			],
			"title": "Song For Sometimes",
			"artists": "Elton John / Depeche Mode",
			"links": { "Mash Celebration": "../dmmashcelebration?elton" }
		}
	]
};

loadPlaylist();
