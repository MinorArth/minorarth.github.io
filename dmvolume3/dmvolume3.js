const SITE_NAME = "Minor Arth mashup";
const SITE_URL = "..";
const LOGO_IMAGE = "../img/mam_white.png";
const LOGO_TITLE = SITE_NAME;
const LOGO_LINK =  SITE_URL;
const ALBUM_TITLE = getMeta("og_title") || document.title;
const ALBUM_DESCRIPTION = getMeta("og_description");
const ALBUM_LINK = "https://www.mediafire.com/file/oa7hd8uha2cvwu8/MinorArth-DepecheModeMashups-volume3.zip/file";
const ALBUM_ARTIST = "Minor Arth";
const TRACK_LINK_PATH = "https://remix.audio/track/";
const AUDIO_PATH = "https://remix.audio/uploads/tracks/";
const IMAGE_PATH = "./artwork/";
const AUDIO_TYPE = ".mp3";
const IMAGE_TYPE = ".jpg";
const PLAYER_IMAGE = getMeta("og_image");

const links = {
	"<<": SITE_URL,
	"DM Mashups vol. 1": SITE_URL + "/dmvolume1",
	"vol. 2": SITE_URL + "/dmvolume2",
	"remix.audio": "https://remix.audio/playlist/2791",
	"Mega": "https://mega.nz/folder/QxVglBCY#t7g1p9OZGuhoAApYMyxNWg/folder/glNRSb5A",
	"DM Mashup Videos": "https://www.youtube.com/playlist?list=PLUq5Z5VhjxM1p4sMIlk6zFlnBRW5hJt1r",
	"Facebook": "https://www.facebook.com/MinorArthMashup"
};

var items = {
	"Part 1": [
		{
			"id": 100194,
			"file": "564616742_1404854448_1599768221.mp3",
			"localFile": "Babylon Zoo - Depeche Mode - Animal Army In Chains",
			"sources": [
				"Babylon Zoo - Animal Army | 1996",
				"Depeche Mode - In Chains | 2009",
			],
			"title": "Animal Army In Chains",
			"artists": "Babylon Zoo / Depeche Mode"
		},
		{
			"id": 100351,
			"file": "1209029008_1004511086_547696630.mp3",
			"localFile": "Fatboy Slim - Depeche Mode - John The Revelator Is Here Right Now",
			"sources": [
				"Fatboy Slim - Right Here Right Now | Redanka mix | 1998",
				"Depeche Mode - John The Revelator | 2005"
			],
			"title": "John The Revelator Is Here Right Now",
			"artists": "Fatboy Slim / Depeche Mode"
		},
		{
			"localFile": "Seal - Depeche Mode - Crazy's No Good",
			"sources": [
				"Seal - Crazy | 1990",
				"Depeche Mode - It's No Good | 1997"
			],
			"title": "Crazy's No Good",
			"artists": "Seal / Depeche Mode",
			"links": { "Harm's No Good": SITE_URL + "/dmvolume2?harm" }
		},
		{
			"id": 100067,
			"file": "920478629_272456726_1018490452.mp3",
			"localFile": "Fontaines DC - Depeche Mode - Come Back Marianne",
			"sources": [
				"Fontaines DC - Marianne | 2026",
				"Depeche Mode - Come Back | 2009",
				"Policy Of Truth | 1990"
			],
			"title": "Come Back Marianne",
			"artists": "Fontaines DC / Depeche Mode"
		},
		{
			"id": 81679,
			"file": "173181215_2077027146_1968628718.mp3",
			"localFile": "Nine Inch Nails - Depeche Mode - As Alive As The Dead Of Night",
			"sources": [
				"Nine Inch Nails - As Alive As You Need Me To Be | 2025",
				"Depeche Mode - The Dead Of Night | 2001"
			],
			"title": "As Alive As The Dead Of Night",
			"artists": "Nine Inch Nails / Depeche Mode",
			"video": "https://youtu.be/R_7aqIwfIqM",
			"links": { "Halloween 2025": SITE_URL + "/ah2025?nine" }
		},
		{
			"localFile": "Bjork - Depeche Mode - The Sinner In The Army Of Me",
			"sources": [
				"Björk - Army of Me | 1995",
				"Depeche Mode - The Sinner in Me | 2005",
				"Missy Elliott - Get Ur Freak On | 1998"
			],
			"title": "The Sinner In The Army Of Me",
			"artists": "Björk / Depeche Mode"
		},
		{
			"id": 37746,
			"file": "318641716_393814354_1656979292.mp3",
			"localFile": "Gorillaz - Depeche Mode - Lilian -- Tranz mix",
			"sources": [
				"Gorillaz - Tranz | 2017",
				"Depeche Mode - Lilian | 2005"
			],
			"title": "Lilian | Tranz mix",
			"artists": "Gorillaz / Depeche Mode",
			"links": { "Feel Good Dream": SITE_URL + "/demondetournement?mode" }
		},
		{
			"id": 18502,
			"file": "1377780244_1302095689_714268990.mp3",
			"localFile": "U2 - Depeche Mode - Do I Feel Loved",
			"sources": [
				"U2 - Do You Feel Loved ? | 1997",
				"Depeche Mode - I Feel Loved + Dream On | 2001"
			],
			"title": "Do I Feel Loved ?",
			"artists": "U2 / Depeche Mode",
			"links": { "Lemon In My Eyes": SITE_URL + "/dmvolume2?U2" }
		},
		{
			"localFile": "Chris Rea - Depeche Mode - Josephine, I Send You All My Free Love",
			"sources": [
				"Chris Rea - Josephine | french edit | 1985",
				"Depeche Mode - Freelove | 2001"
			],
			"title": "Josephine, I Send You All My Free Love",
			"artists": "Chris Rea / Depeche Mode",
			"links": { "Download": links.Mega, "Osez Joséphine": "https://remix.audio/track/90382" }
		},
		{
			"id": 94393,
			"file": "1447396135_1177946839_517572340.mp3",
			"localFile": "David Guetta - Depeche Mode - The Sea Of Sin Is Mine",
			"sources": [
				"David Guetta - The World Is Mine | 2005",
				"Depeche Mode - Sea Of Sin | 1990"
			],
			"title": "The Sea Of Sin Is Mine",
			"artists": "David Guetta / Depeche Mode",
			"links": { "Summer Booty 2026": SITE_URL + "/sb2026?sin", "Serenissima Of Sin": SITE_URL + "/dmvolume2?sin" }
		},
		{
			"localFile": "Depeche Mode - Massive Attack - I Am Your Teardrop",
			"sources": [
				"Depeche Mode - I Am You | 2001",
				"Massive Attack - Teardrop | 1998"
			],
			"title": "I Am Your Teardrop",
			"artists": "Depeche Mode / Massive Attack",
			"links": { "Angel In Your Room": SITE_URL + "/dmvolume2?massive" }
		},
		{
			"id": 26770,
			"file": "1395575240_371212507_386245658.mp3",
			"localFile": "Archive - Depeche Mode - Wrong Pulse",
			"sources": [
				"Archive - Pulse | 2004",
				"Depeche Mode - Wrong | 2009"
			],
			"title": "Wrong Pulse",
			"artists": "Archive / Depeche Mode",
			"video": "https://youtu.be/F2kThJzpBWw"
		},
		{
			"localFile": "Philip Glass - Depeche Mode - World Full Of Macro Lightning",
			"sources": [
				"Philip Glass / Janice Pendarvis - Lightning | 1986",
				"Depeche Mode - Macro | 2005",
				"World Full Of Nothing | 1986"
			],
			"title": "World Full Of Macro Lightning",
			"artists": "Philip Glass / Janice Pendarvis / Depeche Mode"
		},
		{
			"id": 21998,
			"file": "837256391_907223552_1867184977.mp3",
			"localFile": "Radiohead - Depeche Mode - I Want All The Numbers",
			"sources": [
				"Radiohead | The Numbers | A Moon-Shaped Pool | 2016",
				"Depeche Mode | I Want It All | 2005",
				"Electric Six | Danger High Voltage | 2000"
			],
			"title": "I Want All The Numbers",
			"artists": "Radiohead / Depeche Mode / Electric Six"
		}
	],
	"Part 2": [
		{
			"localFile": "Chromatics - Depeche Mode - Precious Cherry",
			"sources": [
				"Chromatics - I can't keep running | Cherry | 2012",
				"Depeche Mode - Precious | 2005",
			],
			"title": "Precious Cherry",
			"artists": "Chromatics / Depeche Mode",
			"links": { "Love On The Windscreen": SITE_URL + "/dmvolume1?chromatics" }
		},
		{
			"localFile": "Client - Depeche Mode - Radio Sympathy",
			"sources": [
				"Client - Radio | 2004",
				"Depeche Mode - In Sympathy | 2009"
			],
			"title": "Radio Sympathy",
			"artists": "Client / Depeche Mode"
		},
		{
			"localFile": "Recoil - Depeche Mode - Jezebel -- Wilder mix",
			"sources": [
				"Recoil - Jezebel | 2000",
				"Depeche Mode - Jezebel | 2009"
			],
			"title": "Jezebel | Wilder mix",
			"artists": "Recoil / Depeche Mode",
			"links": { "Download": links.Mega }
		},
		{
			"id": 43097,
			"file": "955036224_1149084428_1428694315.mp3",
			"localFile": "Moderat - Dave Gahan - Bad Kingdom",
			"sources": [
				"Moderat - Bad Kingdom | 2013",
				"Dave Gahan - Kingdom | 2007",
			],
			"title": "Bad Kingdom",
			"artists": "Moderat / Dave Gahan"
		},
		{
			"id": 46930,
			"file": "842648250_527617599_1604216725.mp3",
			"localFile": "Everything But The Girl - Depeche Mode - Nothing Left To Feed",
			"sources": [
				"Everything But The Girl - Nothing Left To Lose | 2023",
				"Depeche Mode - Hole To Feed | 2009" 
			],
			"title": "Nothing Left To Feed",
			"artists": "Everything But The Girl / Depeche Mode"
		},
		{
			"id": 48487,
			"file": "1678642852_1303291688_805195224.mp3",
			"localFile": "Curses - Depeche Mode - Policy Of Surrender",
			"sources": [
				"Curses - Surrender | 2018",
				"Depeche Mode - Policy Of Truth | 1990",
			],
			"title": "Policy Of Surrender",
			"artists": "Curses / Depeche Mode",
			"links": { "Surrender Celebration": SITE_URL + "/dmvolume1?surrender" }
		},
		{
			"id": 57105,
			"file": "1083028735_706155889_901882368.mp3",
			"localFile": "Clarx - Depeche Mode - A Pain That I'm Used To -- HAY mix",
			"sources": [
				"Clarx - HAY | 2022",
				"Depeche Mode - A Pain That I'm Used To | 2005"
			],
			"title": "A Pain That I'm Used To | HAY mix",
			"artists": "Clarx / Depeche Mode"
		},
		{
			"localFile": "Wish - Martin Gore - Knowing What Is Gone Now",
			"sources": [
				"Disney Wish - Knowing What I Know Now | 2022",
				"Martin Gore - Gone | 1989"
			],
			"title": "Knowing What Is Gone Now",
			"artists": "Wish / Martin Gore"
		},
		{
			"id": 38082,
			"file": "1572265810_225491816_281501467.mp3",
			"localFile": "Peter Gabriel - Depeche Mode - Walking In The Dirt",
			"sources": [
				"Peter Gabriel - Digging In The Dirt | 1992",
				"Depeche Mode - Walking in My Shoes | 1993"
			],
			"title": "Walking In The Dirt",
			"artists": "Peter Gabriel / Depeche Mode"
		},
		{
			"id": 20026,
			"file": "349679978_609744488_238149414.mp3",
			"localFile": "Receiver - Depeche Mode - Only When I Lose My Useless Ghost Curse",
			"sources": [
				"Receiver - O'Driscoll's Curse | 1998",
				"Depeche Mode - Useless | 1997",
				"Only When I Lose Myself | 1998",
				"Ghost | 2009"
			],
			"title": "Only When I Lose My Useless Ghost Curse",
			"artists": "Receiver / Depeche Mode",
			"video": "https://youtu.be/k2Rwdx1zEvU"
		},
		{
			"localFile": "Twin Peaks - Depeche Mode - I Feel You In The Pink Room",
			"sources": [
				"Angelo Badalamenti - The Pink Room | Twin Peaks: Fire walk with me | 1992",
				"Depeche Mode - I Feel You | 1993"
			],
			"title": "I Feel You In The Pink Room",
			"artists": "Twin Peaks / Depeche Mode"
		},
		{
			"id": 100652,
			"file": "1539589170_2044601082_1920790677.mp3",
			"localFile": "The Beatles - Depeche Mode - Peace Across The Universe",
			"sources": [
				"The Beatles - Across The Universe | 1969",
				"Depeche Mode - Peace | 2009"
			],
			"title": "Peace Across The Universe",
			"artists": "The Beatles / Depeche Mode",
			"links": { "The Things You": SITE_URL + "/dmvolume1?beatles", "/ We Said Today": SITE_URL + "/mashmaker4?beatles" }
		}
	]
};

loadPlaylist();
