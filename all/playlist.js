const SITE_NAME = "Minor Arth mashup";
const SITE_URL = "..";
const LOGO_IMAGE = "../img/mam_white.png";
const LOGO_TITLE = SITE_NAME;
const LOGO_LINK =  SITE_URL;
const ALBUM_TITLE = getMeta("og_title") || document.title;
const ALBUM_DESCRIPTION = getMeta("og_description");
const ALBUM_LINK = "";
const ALBUM_ARTIST = "Minor Arth";
const TRACK_LINK_PATH = "https://remix.audio/track/";
const AUDIO_PATH = "https://remix.audio/uploads/tracks/";
const IMAGE_PATH = "https://remix.audio/uploads/media/";
const AUDIO_TYPE = ".mp3";
const IMAGE_TYPE = ".jpg";

const links = {
	"<<": "..",
	"remix.audio": "https://remix.audio/profile/minorarth",
	"YouTube": "https://www.youtube.com/@MinorArth",
	"Facebook": "https://www.facebook.com/MinorArthMashup"
};

var items = [
	{
		"id": 100351,
		"file": "1209029008_1004511086_547696630.mp3",
		"producer": "Minor Arth",
		"published": "2026-12-15T08:50:25+00:00",
		"artists": "Fatboy Slim / Depeche Mode",
		"title": "John The Revelator Is Here Right Now",
		"image": "1749076038_263368421_1677441672.jpg",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?john" }
	},
	{
		"id": 100194,
		"file": "564616742_1404854448_1599768221.mp3",
		"producer": "Minor Arth",
		"published": "2026-12-10T18:12:35+00:00",
		"artists": "Depeche Mode / Babylon Zoo",
		"title": "Animal Army In Chains",
		"tags": "DM mashups vol. 3",
		"image": "1165689836_594803443_490117005.jpg",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3" }
	},
	{
		"id": 100067,
		"file": "920478629_272456726_1018490452.mp3",
		"producer": "Minor Arth",
		"published": "2026-12-07T08:48:29+00:00",
		"artists": "Fontaines DC / Depeche Mode",
		"title": "Come Back Marianne",
		"tags": "DM mashups vol. 3",
		"image": "1739125498_1393360293_2080780743.jpg",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?marianne" }
	},
	{
		"id": 99599,
		"file": "595629092_1440217111_1428038096.mp3",
		"producer": "Minor Arth",
		"published": "2026-11-25T06:43:22+00:00",
		"artists": "Angine De Poitrine / Deadmau5 / Nine Inch Nails",
		"title": "Head Like Fabienk",
		"video": "https://youtu.be/KjF7lSf4z4Y",
		"image": "1776097760_1594834380_1481839478.jpg"
	},
	{
		"id": 99065,
		"file": "1200582214_731654441_191666813.mp3",
		"producer": "Minor Arth",
		"published": "2026-11-12T07:56:18+00:00",
		"artists": "Martin Gore / Gorillaz / Little Dragon",
		"title": "Howler Ants",
		"image": "1048590773_364996926_1876330784.jpg"
	},
	{
		"id": 98738,
		"file": "507677232_300537810_1560148218.mp3",
		"producer": "Minor Arth",
		"published": "2026-11-05T07:59:15+00:00",
		"artists": "Nine Inch Nails / Johnny Cash",
		"title": "Hurt | Scottish mix",
		"image": "1984648109_543832371_807127721.jpg"
	},
	{
		"id": 98225,
		"file": "769825040_830725879_1697347776.mp3",
		"producer": "Minor Arth",
		"published": "2026-10-26T04:55:59+00:00",
		"artists": "Tame Impala / Bat For Lashes",
		"title": "What's A Girl To Dracula ?",
		"tags": "Halloween",
		"image": "1303135874_1236503960_1426903226.jpg",
		"video": "https://youtu.be/CU_BwFUL0x0",
		"links": { "Halloween 2026": SITE_URL + "/ah2026?tame" }
	},
	{
		"id": 98064,
		"file": "1218482041_208554941_2081397984.mp3",
		"producer": "Minor Arth",
		"published": "2026-10-22T16:02:00+00:00",
		"artists": "Goldfrapp / Bat For Lashes / Culture Club",
		"title": "Do You Really Want To Hurt A Lovely Girl ?",
		"tags": "Halloween",
		"image": "1570768701_722805390_402104273.jpg"
	},
	{
		"id": 97708,
		"file": "1504144220_932162656_130756563.mp3",
		"producer": "Minor Arth",
		"published": "2026-10-12T16:34:37+00:00",
		"artists": "Nick Cave / PJ Harvey / Depeche Mode",
		"title": "Don't Say You Love Henry Lee",
		"tags": "Halloween",
		"image": "1567046635_695427697_458683917.jpg",
		"video": "https://youtu.be/CU_BwFUL0x0",
		"links": { "Halloween 2026": SITE_URL + "/ah2026?tame" }
	},
	{
		"id": 97428,
		"file": "129085291_1775745938_719441477.mp3",
		"producer": "Minor Arth",
		"published": "2026-10-06T06:22:09+00:00",
		"artists": "MC Solaar / Arlo Parks",
		"title": "Caroline",
		"links": { "anniversaire SKiBiLiBoP": SITE_URL + "/skibilibop" },
		"image": "1577102287_1234688910_836529446.jpg"
	},
	{
		"id": 96733,
		"file": "1487479615_1607098354_367068468.mp3",
		"producer": "Minor Arth",
		"published": "2026-09-18T06:11:04+00:00",
		"artists": "T.Rex / Les Rita Mitsouko",
		"title": "C'est Cosmic Comme Ça",
		"image": "1955793912_1647442457_851041226.jpg"
	},
	{
		"id": 96698,
		"file": "1217693209_1067891838_1902008390.mp3",
		"producer": "Minor Arth",
		"published": "2026-09-17T08:24:30+00:00",
		"artists": "New Order / Al Stewart",
		"title": "60 Miles A Year",
		"image": "726704429_206316322_1889002268.jpg"
	},
	{
		"id": 96354,
		"file": "758224971_640289270_759739746.mp3",
		"producer": "Minor Arth",
		"published": "2026-09-08T07:08:14+00:00",
		"artists": "Iggy Pop / Gary Numan",
		"title": "Gardenia's Cars",
		"image": "2140770942_718924199_452729567.jpg"
	},
	{
		"id": 95503,
		"file": "1096306169_1439313922_1939353710.mp3",
		"producer": "Minor Arth",
		"published": "2026-08-14T05:08:52+00:00",
		"artists": "Bass Bumpers / Bronski Beat",
		"title": "The Music's Got Smalltown Boy",
		"image": "1418456386_1284442013_979573027.jpg"
	},
	{
		"id": 94393,
		"file": "1447396135_1177946839_517572340.mp3",
		"producer": "Minor Arth",
		"published": "2026-07-20T05:45:08+00:00",
		"artists": "David Guetta / Depeche Mode",
		"title": "The Sea Of Sin Is Mine",
		"tags": "Summer Booty 2026 | DM vol. 3",
		"image": "1750082681_939595694_1254164265.jpg",
		"links": { "Summer Booty 2026": SITE_URL + "/sb2026?sin", "Serenissima Of Sin": SITE_URL + "/dmvolume2?sin", "DM vol. 3": SITE_URL + "/dmvolume3?mine" }
	},
	{
		"id": 93759,
		"file": "814457622_1561457358_1806659527.mp3",
		"producer": "Minor Arth",
		"published": "2026-07-09T06:43:41+00:00",
		"artists": "Metallica / Ennio Morricone",
		"title": "The Unforgiven Ecstasy Of Gold",
		"tags": "Mashmaker 4",
		"image": "1511019123_888599412_710992387.jpg",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4?ecstasy" }
	},
	{
		"id": 93542,
		"file": "2076919875_584903020_1611430672.mp3",
		"producer": "Minor Arth",
		"published": "2026-07-03T06:13:05+00:00",
		"artists": "Chris Rea / Sade",
		"title": "Hang On To The Beach Operator",
		"tags": "Summer Booty 2026 | Mashmaker 4",
		"image": "2136550805_1013464274_1256933779.jpg",
		"links": { "Summer Booty 2026": SITE_URL + "/sb2026?sade", "Mashmaker 4": SITE_URL + "/mashmaker4?sade" }
	},
	{
		"id": 93457,
		"file": "1451145634_534355080_647104629.mp3",
		"producer": "Minor Arth",
		"published": "2026-06-30T18:05:40+00:00",
		"artists": "Sade / Kavinsky / SebastiAn",
		"title": "Hang On To Your Testarossa",
		"image": "1029794785_576863962_704618820.jpg"
	},
	{
		"id": 93053,
		"file": "1424944979_387566719_1666414772.mp3",
		"producer": "Minor Arth",
		"published": "2026-06-22T05:12:26+00:00",
		"artists": "Tame Impala / Chemical Brothers / Underworld",
		"title": "Star Of Summer",
		"tags": "Summer Booty 2026 | Mashmaker 4",
		"image": "2110265191_1020054077_252067064.jpg",
		"video": "https://youtu.be/Rqa0Lc2dFys",
		"links": { "Summer Booty 2026": SITE_URL + "/sb2026?star", "Mashmaker 4": SITE_URL + "/mashmaker4" }
	},
	{
		"id": 92189,
		"file": "1858886387_1609241534_483624491.mp3",
		"producer": "Minor Arth",
		"published": "2026-06-10T16:35:32+00:00",
		"artists": "Garbage / Depeche Mode",
		"title": "The World Is Not Enough When I Lose Myself",
		"tags": "DM vol. 2 | MashingTooMuchTV",
		"image": "258328423_1643025691_123156871.jpg",
		"links": { "DM vol. 2":  SITE_URL + "/dmvolume2?world", "Mashing Too Much TV": SITE_URL + "/m2mtv?world" }
	},
	{
		"id": 91826,
		"file": "566284598_1111181243_1804857679.mp3",
		"producer": "Minor Arth",
		"published": "2026-06-04T07:44:34+00:00",
		"artists": "Tycho / Joy Division / PJ Harvey",
		"title": "Love Will Tear Us Apart | Daydream mix",
		"tags": "Mashmaker 4",
		"image": "827500937_1023543336_538303676.jpg",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4" }
	},
	{
		"id": 91469,
		"file": "1529318096_1376555518_1791564281.mp3",
		"producer": "Minor Arth",
		"published": "2026-05-25T17:25:39+00:00",
		"artists": "Isaac Hayes / Depeche Mode",
		"title": "Halo | Shaft mix",
		"tags": "DM vol. 2",
		"image": "2064715897_867373106_356381962.jpg",
		"video": "https://youtu.be/CU_BwFUL0x0",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?shaft" }
	},
	{
		"id": 91298,
		"file": "1808795116_1765029686_1652670096.mp3",
		"producer": "Minor Arth",
		"published": "2026-05-21T06:17:57+00:00",
		"artists": "Joy Division / Ludwig Göransson",
		"title": "The Mandalorian Exhibition | This Is The Way",
		"image": "1502571093_1715998954_714090758.jpg"
	},
	{
		"id": 91071,
		"file": "753517544_590547353_1694923839.mp3",
		"producer": "Minor Arth",
		"published": "2026-05-14T16:51:39+00:00",
		"artists": "Pendulum / Zanias",
		"title": "9,000 Serpent Miles",
		"tags": "Mashmaker 4",
		"image": "62424416_1457729924_465811239.jpg",
		"video": "https://youtu.be/s9jevfnHV3Q",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4?zanias" }
	},
	{
		"id": 90697,
		"file": "366768191_279510113_444035936.mp3",
		"producer": "Minor Arth",
		"published": "2026-05-07T10:22:32+00:00",
		"artists": "Didier Marouani / Depeche Mode",
		"title": "Little 15 | Space Opera mix",
		"tags": "DM vol. 2",
		"image": "457707903_1858840300_429933187.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?marouani" }
	},
	{
		"id": 90382,
		"file": "1656903981_1740455069_782244366.mp3",
		"producer": "Minor Arth",
		"published": "2026-05-01T06:52:38+00:00",
		"artists": "Chris Rea / Alain Bashung",
		"title": "Osez Joséphine",
		"image": "2113745333_1400566727_1648454207.jpg"
	},
	{
		"id": 90196,
		"file": "1295434716_555719942_76891206.mp3",
		"producer": "Minor Arth",
		"published": "2026-04-27T08:39:52+00:00",
		"artists": "Lin-Manuel Miranda / Meghan Trainor",
		"title": "Better With A Brother | Mufasa | Peanuts",
		"tags": "MashingTooMuchTV",
		"image": "198908489_1363411283_1844982261.jpg",
		"links": { "Mashing Too Much TV": SITE_URL + "/m2mtv?better" }
	},
	{
		"id": 89819,
		"file": "841212913_224039459_1599428853.mp3",
		"producer": "Minor Arth",
		"published": "2026-04-19T08:50:03+00:00",
		"artists": "The Smiths / The Kiffness / The Smithness",
		"title": "Sometimes I'm Alone | never ever mix",
		"image": "1532747727_46729518_665663610.jpg"
	},
	{
		"id": 89321,
		"file": "934432182_1767507942_1028361083.mp3",
		"producer": "Minor Arth",
		"published": "2026-04-09T18:54:46+00:00",
		"artists": "Type O Negative / Depeche Mode",
		"title": "One Caress To Death",
		"tags": "DM vol. 2",
		"image": "1362557354_725264792_497116195.jpg",
		"video": "https://vimeo.com/1182566048",
		"links": { "DM vol. 2":  SITE_URL + "/dmvolume2?type" }
	},
	{
		"id": 89226,
		"file": "1172460014_479457178_1124364838.mp3",
		"producer": "Minor Arth",
		"published": "2026-04-07T06:54:45+00:00",
		"artists": "Rob Dougan / Type O Negative",
		"title": "Clubbed You To Death",
		"tags": "MashingTooMuchTV",
		"image": "1041443355_1192348589_2129404809.jpg",
		"links": { "Mashing Too Much TV": SITE_URL + "/m2mtv?jamiroquai" }
	},
	{
		"id": 88976,
		"file": "279720474_120463665_732952616.mp3",
		"producer": "Minor Arth",
		"published": "2026-04-01T05:55:46+00:00",
		"artists": "Jamiroquai / Fontaines DC",
		"title": "Starburster Underground",
		"tags": "MashingTooMuchTV | Mashmaker 4",
		"image": "1297376066_1274330096_1533861312.jpg",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4?jamiroquai", "Mashing Too Much TV": SITE_URL + "/m2mtv?jamiroquai" }
	},
	{
		"id": 88711,
		"file": "1757824873_2037282249_757621320.mp3",
		"producer": "Minor Arth",
		"published": "2026-03-26T20:08:32+00:00",
		"artists": "Moby / Public Enemy",
		"title": "Fight The Power's Extreme Ways",
		"tags": "MashingTooMuchTV | Mashmaker 4",
		"image": "871074345_2012512590_963641934.jpg",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4?moby", "Mashing Too Much TV": SITE_URL + " /m2mtv?moby" }
	},
	{
		"id": 88159,
		"file": "1736637181_242876389_2077957925.mp3",
		"producer": "Minor Arth",
		"published": "2026-03-16T17:11:57+00:00",
		"artists": "G Tom Mac / Depeche Mode / LeeDM101",
		"title": "The Lost Boys Celebration",
		"tags": "Mash Celebration",
		"image": "2046735582_910911530_566728520.jpg",
		"video": "https://youtu.be/pMhay9FZUCc",
		"links": { "Mash Celebration": SITE_URL + "/dmmashcelebration?lost" }
	},
	{
		"id": 88158,
		"file": "991612982_1287573219_608079381.mp3",
		"producer": "Minor Arth",
		"published": "2026-03-16T17:04:37+00:00",
		"artists": "Lifelike / Depeche Mode",
		"title": "But Not Tonight | Electric mix",
		"tags": "Mash Celebration",
		"image": "969221217_1399423473_1852338806.png",
		"video": "https://youtu.be/njQ2HUs7w0U",
		"links": { "Mash Celebration": SITE_URL + "/dmmashcelebration?lifelike" }
	},
	{
		"id": 87934,
		"file": "1078097066_1662116751_261994532.mp3",
		"producer": "Minor Arth",
		"published": "2026-03-12T18:16:28+00:00",
		"artists": "Glass Animals / Depeche Mode",
		"title": "World Full Of Black Mambo",
		"tags": "Mash Celebration",
		"image": "1288556120_1649405770_1448750447.jpg",
		"links": { "Mash Celebration": SITE_URL + "/dmmashcelebration?elton" }
	},
	{
		"id": 87367,
		"file": "1555008149_1473015221_1499754208.mp3",
		"producer": "Minor Arth",
		"published": "2026-03-03T05:56:24+00:00",
		"artists": "Elton John / Depeche Mode",
		"title": "Song For Sometimes",
		"tags": "Mash Celebration | DM vol. 2",
		"image": "639959689_525807083_2014914432.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?elton", "Mash Celebration": SITE_URL + "/dmmashcelebration?elton" }
	},
	{
		"id": 86892,
		"file": "1991331564_2011994114_853964522.mp3",
		"producer": "Minor Arth",
		"published": "2026-02-24T07:45:52+00:00",
		"artists": "Dido / Depeche Mode",
		"title": "Enjoy The Silence | Hunter mix",
		"tags": "DM vol. 2",
		"image": "770989018_1058218053_106298799.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?dido" }
	},
	{
		"id": 86605,
		"file": "577250028_1316890818_510530154.mp3",
		"producer": "Minor Arth",
		"published": "2026-02-17T07:52:05+00:00",
		"artists": "The Hu / Depeche Mode",
		"title": "Yuve Yu Jesus",
		"tags": "DM vol. 2",
		"image": "117670729_1007732510_1935033895.jpg",
		"links": { "DM vol. 2":  SITE_URL + "/dmvolume2?yuve" }
	},
	{
		"id": 86309,
		"file": "907033917_813841206_289790538.mp3",
		"producer": "Minor Arth",
		"published": "2026-02-10T07:09:48+00:00",
		"artists": "The Korgis / Depeche Mode",
		"title": "Everybody's Got To Learn The Truth",
		"tags": "DM vol. 2",
		"image": "269636942_1764967492_285099587.jpg",
		"video": "https://youtu.be/UOpZ-wO-DBY",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?korgis" }
	},
	{
		"id": 85995,
		"file": "1594308603_352483626_451700044.mp3",
		"producer": "Minor Arth",
		"published": "2026-02-04T07:22:30+00:00",
		"artists": "Brigitte Bardot / Serge Gainsbourg / New Order",
		"title": "Bonnie and Clyde's Ultraviolence",
		"image": "1409007275_732475290_2019291710.jpg"
	},
	{
		"id": 85690,
		"file": "1034640986_157561151_638042603.mp3",
		"producer": "Minor Arth",
		"published": "2026-01-28T06:39:39+00:00",
		"artists": "Oh No / David Bowie / Depeche Mode",
		"title": "I'm Afraid Of A Gun | GTA Los Santos mix",
		"image": "321498858_1606175332_1992495788.jpg"
	},
	{
		"id": 85548,
		"file": "822455746_916862877_1327306942.mp3",
		"producer": "Minor Arth",
		"published": "2026-01-24T10:23:21+00:00",
		"artists": "David Bowie / Depeche Mode",
		"title": "I'm Afraid Of A Gun | Live 2000 mix",
		"image": "331628801_1287202809_1629842957.jpg"
	},
	{
		"id": 85448,
		"file": "367556997_925809171_1383487804.mp3",
		"producer": "Minor Arth",
		"published": "2026-01-21T08:23:53+00:00",
		"artists": "Depeche Mode / David Bowie",
		"title": "I'm Afraid Of A Gun",
		"tags": "DM vol. 2",
		"image": "1199936640_244568952_355819890.jpg",
		"video": "https://youtu.be/XdMTSEDxo0M",
		"links": { "DM vol. 2":  SITE_URL + "/dmvolume2?afraid" }
	},
	{
		"id": 85225,
		"file": "1077244980_531278487_1790018421.mp3",
		"producer": "Minor Arth",
		"published": "2026-01-15T08:27:15+00:00",
		"artists": "Duran Duran / Depeche Mode",
		"title": "Here Is A Prayer To Save The House",
		"tags": "Mash Celebration | DM vol. 2",
		"image": "4984560_809471005_618423037.jpg",
		"links": { "DM vol. 2":  SITE_URL + "/dmvolume2?duran" }
	},
	{
		"id": 84910,
		"file": "1322039203_1789861087_1519769869.mp3",
		"producer": "Minor Arth",
		"published": "2026-01-08T07:30:23+00:00",
		"artists": "David Bowie / Babylon Zoo",
		"title": "Spaceman Oddity",
		"image": "571778401_1371646042_270440403.jpg",
		"video": "https://youtu.be/CLNil-TOSYU"
	},
	{
		"id": 84577,
		"file": "323266896_1172136169_1447477448.mp3",
		"producer": "Minor Arth",
		"published": "2025-12-29T17:12:12+00:00",
		"artists": "Stranger Things / Depeche Mode / Pink Floyd",
		"title": "Stranger Things | Scum instrumental mix",
		"image": "1762235204_2071170781_1031211854.jpg"
	},
	{
		"id": 84389,
		"file": "1407196516_468822454_1273909259.mp3",
		"producer": "Minor Arth",
		"published": "2025-12-23T18:58:01+00:00",
		"artists": "Stranger Things / Depeche Mode / Pink Floyd",
		"title": "My Favourite Stranger Things",
		"image": "1513775971_295950411_1451611515.jpg",
		"video": "https://youtu.be/erbi-qdekBY",
		"links": { "Mash Celebration": SITE_URL + "/dmmashcelebration?stranger" }
	},
	{
		"id": 84340,
		"file": "313902245_1400201054_653802470.mp3",
		"producer": "Minor Arth",
		"published": "2025-12-22T18:46:11+00:00",
		"artists": "Stranger Things / MGMT",
		"title": "Stranger Kids",
		"tags": "Mashmaker 4",
		"image": "1137948349_1136657195_15624229.jpg"
	},
	{
		"id": 84141,
		"file": "2013050092_1238695660_2062784907.mp3",
		"producer": "Minor Arth",
		"published": "2025-12-18T05:36:07+00:00",
		"artists": "Massive Attack / Depeche Mode",
		"title": "Angel In Your Room",
		"tags": "DM vol. 2",
		"image": "1368099999_387005203_799673179.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?angel" }
	},
	{
		"id": 83898,
		"file": "1121077605_1335658993_1298417421.mp3",
		"producer": "Minor Arth",
		"published": "2025-12-11T08:10:56+00:00",
		"artists": "Garbage / Depeche Mode",
		"title": "Mercy Crush",
		"tags": "DM vol. 2",
		"image": "1049310295_754765804_2127245879.jpg",
		"video": "https://youtu.be/erbi-qdekBY",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?mercy" }
	},
	{
		"id": 83613,
		"file": "2123747766_875254152_215530944.mp3",
		"producer": "Minor Arth",
		"published": "2025-12-04T09:40:26+00:00",
		"artists": "The Alan Parsons Project / Depeche Mode",
		"title": "Nothing | Sirius mix",
		"tags": "DM vol. 2",
		"image": "550138127_587874745_776135225.jpg",
		"video": "https://youtu.be/S_fdlsUJuz8",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?sirius" }
	},
	{
		"id": 83386,
		"file": "1647416626_312490339_1680942115.mp3",
		"producer": "Minor Arth",
		"published": "2025-11-28T05:07:46+00:00",
		"artists": "Mesh / Depeche Mode",
		"title": "New Dress | Defender mix",
		"tags": "DM vol. 2 | Mash Celebration",
		"image": "1721698455_164388453_1294626891.jpg",
		"video": "https://youtu.be/8JjinVvgMnQ",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?mesh" }
	},
	{
		"id": 83021,
		"file": "1251425531_1647542854_269303261.mp3",
		"producer": "Minor Arth",
		"published": "2025-11-17T07:24:45+00:00",
		"artists": "Led Zeppelin / Depeche Mode",
		"title": "I Feel The Levee Break",
		"tags": "DM vol. 2",
		"image": "1366444173_1628357294_1966321918.jpg",
		"video": "https://youtu.be/_TcU5wb0Vsc",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?levee" }
	},
	{
		"id": 82332,
		"file": "1241008719_2102078151_1513502709.mp3",
		"producer": "Minor Arth",
		"published": "2025-10-31T10:20:45+00:00",
		"artists": "Linkin Park / Depeche Mode",
		"title": "In The End",
		"image": "472845845_298886436_1405119387.jpg"
	},
	{
		"id": 82023,
		"file": "160234334_579328652_1618604042.mp3",
		"producer": "Minor Arth",
		"published": "2025-10-22T06:21:09+00:00",
		"artists": "Danny Elfman / Depeche Mode",
		"title": "Wednesday's Dressed In Black",
		"tags": "DM vol. 2 | AudioBoots Halloween 2025",
		"image": "1390975516_249410697_761824185.jpg",
		"video": "https://youtu.be/1m3Xct6_BEM",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?elfman", "Halloween 2025": SITE_URL + "/ah2025?elfman" }
	},
	{
		"id": 81679,
		"file": "173181215_2077027146_1968628718.mp3",
		"producer": "Minor Arth",
		"published": "2025-10-14T04:36:02+00:00",
		"artists": "Nine Inch Nails / Depeche Mode",
		"title": "As Alive As The Dead Of Night",
		"tags": "DM vol. 3 | AudioBoots Halloween 2025",
		"image": "444395565_332140054_1712611197.jpg",
		"video": "https://youtu.be/R_7aqIwfIqM",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?alive", "Halloween 2025": SITE_URL + "/ah2025?alive" }
	},
	{
		"id": 80741,
		"file": "2079404799_2127249438_286057817.mp3",
		"producer": "Minor Arth",
		"published": "2025-09-18T05:12:00+00:00",
		"artists": "Air / Massive Attack",
		"title": "Silver Woman's Safe From Harm",
		"image": "2050854018_1512159394_1216791351.jpg",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4" }
	},
	{
		"id": 80150,
		"file": "899354791_689222421_1729546956.mp3",
		"producer": "Minor Arth",
		"published": "2025-09-03T05:36:05+00:00",
		"artists": "DNA / Depeche Mode",
		"title": "Serenissima Of Sin",
		"tags": "DM vol. 2",
		"image": "1610891585_272173004_812171673.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?sin" }
	},
	{
		"id": 79582,
		"file": "791334101_1454997266_1612187555.mp3",
		"producer": "Minor Arth",
		"published": "2025-08-20T16:41:13+00:00",
		"artists": "Desireless / The Alan Parsons Project",
		"title": "Voyage Sur Sirius",
		"image": "2096990750_1052549412_279547895.jpg"
	},
	{
		"id": 78981,
		"file": "1001508579_513180037_2018553432.mp3",
		"producer": "Minor Arth",
		"published": "2025-08-02T05:51:49+00:00",
		"artists": "The Beatles / Babylon Zoo",
		"title": "Dear Prudence With The X-Ray Eyes",
		"image": "389175503_198184603_806450868.jpg"
	},
	{
		"id": 78339,
		"file": "916359693_589447145_1828530525.mp3",
		"producer": "Minor Arth",
		"published": "2025-07-18T06:01:28+00:00",
		"artists": "Hans Zimmer / Depeche Mode",
		"title": "Never Let Me Down Behind The Wheel | F1 mix",
		"tags": "DM vol. 2",
		"image": "1563885202_157130081_1283007341.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?F1" }
	},
	{
		"id": 78338,
		"file": "1478390180_1290869314_34766465.mp3",
		"producer": "Minor Arth",
		"published": "2025-07-18T05:45:11+00:00",
		"artists": "Kavinsky / Don Toliver / Doja Cat",
		"title": "Lose My Odd Look | F1 mix",
		"image": "458380788_468501545_28912752.jpg"
	},
	{
		"id": 78083,
		"file": "341658949_1328178205_1439436524.mp3",
		"producer": "Minor Arth",
		"published": "2025-07-10T04:57:09+00:00",
		"artists": "Jean-Michel Jarre / Depeche Mode",
		"title": "Waiting For The Night | Arpegiator mix",
		"tags": "DM vol. 1",
		"image": "1697337059_946053160_98557722.jpg",
		"video": "https://youtu.be/lf-7Yj2zDnw",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?jarre" }
	},
	{
		"id": 77799,
		"file": "1839965126_638022920_1114039605.mp3",
		"producer": "Minor Arth",
		"published": "2025-07-02T06:51:13+00:00",
		"artists": "Doris Days / Zero 7 / Gorillaz",
		"title": "To Ulrike Mañana",
		"image": "1484738175_1471209113_278823579.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement", "Summer Booty 2025": "https://audioboots.org/Albums/SB2025" }
	},
	{
		"id": 77502,
		"file": "1168746275_867123912_1050153974.mp3",
		"producer": "Minor Arth",
		"published": "2025-06-25T06:37:06+00:00",
		"artists": "Garbage / Lady Gaga",
		"title": "No Future In Bad Romance",
		"image": "1812613738_1092426343_115107876.jpg",
		"links": { "Summer Booty 2025": "https://audioboots.org/Albums/SB2025" }
	},
	{
		"id": 77229,
		"file": "744331561_316944012_1704301136.mp3",
		"producer": "Minor Arth",
		"published": "2025-06-18T05:51:38+00:00",
		"artists": "Gorillaz / The Beach Boys",
		"title": "Wouldn't It Be Nice On Melancholy Hill ?",
		"image": "531782907_2018216194_2055989994.jpg"
	},
	{
		"id": 75830,
		"file": "385348153_1920679167_736910152.mp3",
		"producer": "Minor Arth",
		"published": "2025-05-15T18:56:02+00:00",
		"artists": "Gorillaz / Depeche Mode",
		"title": "Feel Good Dream",
		"image": "239972798_1034212374_937146537.jpg",
		"links": { "DoM version": "https://remix.audio/track/65742", "Demon Détournement": SITE_URL + "/demondetournement" }
	},
	{
		"id": 75177,
		"file": "1994001910_169427007_756911456.mp3",
		"producer": "Minor Arth",
		"published": "2025-04-29T21:33:34+00:00",
		"artists": "Björk / Massive Attack / Gorillaz",
		"title": "Karma Days Lost On Venus",
		"image": "1864916152_67865920_482588935.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement" }
	},
	{
		"id": 74915,
		"file": "927289459_850521867_413079467.mp3",
		"producer": "Minor Arth",
		"published": "2025-04-22T05:25:50+00:00",
		"artists": "Gorillaz / Radiohead",
		"title": "Last Lucky Souls",
		"image": "1584970466_1227050238_2002959306.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement" }
	},
	{
		"id": 74709,
		"file": "612755084_1728405659_391453970.mp3",
		"producer": "Minor Arth",
		"published": "2025-04-17T06:42:49+00:00",
		"artists": "Gorillaz / Prince / Radiohead / Vincent Price",
		"title": "Intro",
		"image": "549205241_1394535727_1494490251.jpg",
		"video": "https://youtu.be/MWKWE_XsGVA",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement", "O Green Telephone World": "https://youtu.be/XUz32Zs4EiE" }
	},
	{
		"id": 74708,
		"file": "1534171093_2106807373_1841257097.mp3",
		"producer": "Minor Arth",
		"published": "2025-04-17T06:33:08+00:00",
		"artists": "Gorillaz / The Cure",
		"title": "Lovesong Del Mañana",
		"image": "1964401632_1763487520_923805718.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement" }
	},
	{
		"id": 74402,
		"file": "1198280630_1765108267_404894893.mp3",
		"producer": "Minor Arth",
		"published": "2025-04-08T18:05:45+00:00",
		"artists": "Ariel Pink / Joy Division",
		"title": "The Digital Interzone Is A Lie",
		"image": "257642114_1807326955_1834772419.jpg",
		"links": {"Mashups To Knock Your Teeth Out 2!": SITE_URL + "/m2kyto2?digital" }
	},
	{
		"id": 74178,
		"file": "1901055001_1278302884_276086786.mp3",
		"producer": "Minor Arth",
		"published": "2025-04-03T07:39:47+00:00",
		"artists": "The Cure / Babylon Zoo",
		"title": "Spaceman In A Forest",
		"video": "https://youtu.be/4PgnbjPy3_Q",
		"image": "379052754_1765362315_1000370734.jpg"
	},
	{
		"id": 74047,
		"file": "1640632024_168835391_1168108782.mp3",
		"producer": "Minor Arth",
		"published": "2025-03-30T07:21:47+00:00",
		"artists": "David Bowie / The Vibrators",
		"title": "Suffragette In Moscow",
		"image": "1675909593_1650552207_765610049.jpg",
		"links": {"Mashups To Knock Your Teeth Out 2!": SITE_URL + "/m2kyto2?bowie" }
	},
	{
		"id": 73214,
		"file": "283230465_266902748_681105934.mp3",
		"producer": "Minor Arth",
		"published": "2025-03-11T16:53:11+00:00",
		"artists": "Jacques Dutronc / Depeche Mode",
		"title": "Et Moi, Et Moi, Et Moi | New Life mix",
		"image": "2041045181_1596393917_2032586250.jpg"
	},
	{
		"id": 72741,
		"file": "1211742334_1857274291_1842666095.mp3",
		"producer": "Minor Arth",
		"published": "2025-02-27T00:08:06+00:00",
		"artists": "Tears For Fears / Depeche Mode",
		"title": "Never Shout Again",
		"image": "1763003201_1123673197_196675649.jpg",
		"video": "https://youtu.be/D6RT2ogPu9U",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?shout" }
	},
	{
		"id": 72355,
		"file": "1942327312_882067309_1118216936.mp3",
		"producer": "Minor Arth",
		"published": "2025-02-19T18:57:31+00:00",
		"artists": "Joy Division / Wet Leg",
		"title": "Isolation Sur La Chaise Longue | french version",
		"image": "1004390909_1378691537_1202328537.jpg"
	},
	{
		"id": 72041,
		"file": "1527491158_1276858876_965137388.mp3",
		"producer": "Minor Arth",
		"published": "2025-02-13T17:26:21+00:00",
		"artists": "Joy Division / Wet Leg",
		"title": "Isolation On A Chaise Longue",
		"video": "https://youtu.be/6SuYw979GNs",
		"image": "372990438_923064353_2103268493.jpg"
	},
	{
		"id": 71590,
		"file": "2021658109_1051682180_1421797385.mp3",
		"producer": "Minor Arth",
		"published": "2025-02-04T08:38:27+00:00",
		"artists": "Marianne Faithfull / Giorgio Moroder",
		"title": "Broken English | Chase mix",
		"image": "197895655_34485075_632884523.jpg"
	},
	{
		"id": 71368,
		"file": "442705704_690638085_2009540830.mp3",
		"producer": "Minor Arth",
		"published": "2025-01-30T19:33:45+00:00",
		"artists": "Tears For Fears / Imagine Dragons",
		"title": "I Don't Know Why Everybody Wants To Rule The World",
		"image": "1339719309_853193426_1137913115.jpg"
	},
	{
		"id": 71156,
		"file": "1664360469_49250083_2074339127.mp3",
		"producer": "Minor Arth",
		"published": "2025-01-25T17:49:52+00:00",
		"artists": "AWOLNATION / Imagine Dragons",
		"title": "Sail Made Me A Believer",
		"image": "38788790_670973990_1179231161.jpg"
	},
	{
		"id": 70738,
		"file": "969627076_176902464_964996595.mp3",
		"producer": "Minor Arth",
		"published": "2025-01-16T19:34:22+00:00",
		"artists": "AWOLNATION / Portishead",
		"title": "Glory Sail",
		"image": "778163889_84060144_2100268417.jpg"
	},
	{
		"id": 70314,
		"file": "2010238185_2137739537_219213505.mp3",
		"producer": "Minor Arth",
		"published": "2025-01-08T06:22:55+00:00",
		"artists": "Staind / New Order",
		"title": "It's Been Like Crystal",
		"image": "1970601236_52168390_1029263857.jpg",
		"links": { "Mashmaker 3": SITE_URL + "/mashmaker3?crystal" }
	},
	{
		"id": 69997,
		"file": "181226506_1463388239_1188404288.mp3",
		"producer": "Minor Arth",
		"published": "2024-12-29T08:16:57+00:00",
		"artists": "The Beatles / Depeche Mode",
		"title": "The Things You Said Today",
		"image": "893997111_672924943_400995054.jpg",
		"video": "https://youtu.be/Nq3D8LNCNm0",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?things" }
	},
	{
		"id": 69552,
		"file": "280942682_1720566613_1282992463.mp3",
		"producer": "Minor Arth",
		"published": "2024-12-18T18:15:01+00:00",
		"artists": "Depeche Mode / The Beatles",
		"title": "The Things We Said Today",
		"image": "92876396_71318353_1684204332.jpg",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4?things" }
	},
	{
		"id": 69215,
		"file": "1610918221_1181670267_1088066798.mp3",
		"producer": "Minor Arth",
		"published": "2024-12-10T08:09:22+00:00",
		"artists": "Peggy Lee / KaS Product",
		"title": "Pussy Cat Fever",
		"image": "494270352_718629766_939971483.jpg",
		"links": { "Mashmaker 3": SITE_URL + "/mashmaker3?kas" }
	},
	{
		"id": 68423,
		"file": "563353933_1226507571_31415805.mp3",
		"producer": "Minor Arth",
		"published": "2024-11-21T18:06:35+00:00",
		"artists": "Yello / Depeche Mode",
		"title": "Lost Again In Silence",
		"image": "2077564270_856786567_1690330215.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?lost" }
	},
	{
		"id": 68228,
		"file": "1784997339_839067900_1758308276.mp3",
		"producer": "Minor Arth",
		"published": "2024-11-15T17:39:56+00:00",
		"artists": "Air / Madonna",
		"title": "This Used To Be My Playground Love",
		"image": "902896700_456702_1237173205.jpg"
	},
	{
		"id": 68059,
		"file": "1146550625_1446892185_1681616626.mp3",
		"producer": "Minor Arth",
		"published": "2024-11-11T17:26:38+00:00",
		"artists": "David Bowie / The Cure",
		"title": "Are We Alone Now ?",
		"image": "314914331_1500557708_1570668891.jpg"
	},
	{
		"id": 67938,
		"file": "1640991633_618105502_1289807020.mp3",
		"producer": "Minor Arth",
		"published": "2024-11-08T18:19:27+00:00",
		"artists": "The Cure / David Bowie",
		"title": "Where Are We Alone ?",
		"video": "https://youtu.be/-1ZVJaXQIso",
		"image": "1771811344_457015449_1562397315.jpg"
	},
	{
		"id": 67261,
		"file": "2025848600_1637262437_2097833007.mp3",
		"producer": "Minor Arth",
		"published": "2024-10-22T19:06:02+00:00",
		"artists": "Tame Impala / Zombie Nation / Justice",
		"title": "NEVERENDER | Tryouts mix",
		"image": "127650123_1678949698_1731942285.jpg"
	},
	{
		"id": 67025,
		"file": "590229234_1899856760_1343573535.mp3",
		"producer": "Minor Arth",
		"published": "2024-10-16T05:29:57+00:00",
		"artists": "The Cure / Black Devil Disco Club",
		"title": "Killing The Devil In Us",
		"image": "1208766998_222712329_154311894.jpg",
		"tags": "Halloween",
		"links": { "Halloween 2024": "https://audioboots.org/Albums/AH2024" }
	},
	{
		"id": 66779,
		"file": "1441812849_1176981539_1662322242.mp3",
		"producer": "Minor Arth",
		"published": "2024-10-09T17:01:35+00:00",
		"artists": "Gorillaz / Paul McCartney",
		"title": "Long Tailed Clint Eastwood",
		"image": "1665465476_558550517_1754934827.jpg"
	},
	{
		"id": 66290,
		"file": "571413028_353465432_238058580.mp3",
		"producer": "Minor Arth",
		"published": "2024-09-25T18:09:18+00:00",
		"artists": "Depeche Mode / Yeah Yeah Yeahs",
		"title": "The Sun, The Wolf And The Rainfall",
		"image": "2066350803_1203772279_2020924231.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?wolf" }
	},
	{
		"id": 65880,
		"file": "771720424_218872985_137092706.mp3",
		"producer": "Minor Arth",
		"published": "2024-09-13T15:23:32+00:00",
		"artists": "Berlin / Depeche Mode",
		"title": "Take My Lust Away | Top Gun mix",
		"image": "450943454_968738645_1625833535.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?lust", "Mash Celebration": SITE_URL + "/dmmashcelebration?lust" }
	},
	{
		"id": 65624,
		"file": "349601077_169491301_537359821.mp3",
		"producer": "Minor Arth",
		"published": "2024-09-06T00:42:43+00:00",
		"artists": "PJ Harvey / The Cure",
		"title": "A Perfect Letter To Elise",
		"video": "https://youtu.be/j-RuJ-BiK9Y",
		"image": "780610271_1903182540_295539501.jpg"
	},
	{
		"id": 65316,
		"file": "688307573_994944763_2037949727.mp3",
		"producer": "Minor Arth",
		"published": "2024-08-28T08:51:18+00:00",
		"artists": "U2 / Tomoyasu Hotei",
		"title": "Battle The Blue Sky | Kill Bill mix",
		"video": "https://youtu.be/DxEtu0rZvBY",
		"image": "1357411145_1780532464_205394299.jpg"
	},
	{
		"id": 65105,
		"file": "759778726_450361870_966032937.mp3",
		"producer": "Minor Arth",
		"published": "2024-08-21T07:00:15+00:00",
		"artists": "Hooverphonic / The Cure",
		"title": "Last Day In Eden",
		"video": "https://youtu.be/x-0afDBrLlc",
		"image": "1325731059_1479326090_526601115.jpg"
	},
	{
		"id": 64700,
		"file": "521829124_1884578772_541958666.mp3",
		"producer": "Minor Arth",
		"published": "2024-08-08T18:56:27+00:00",
		"artists": "New Order / Depeche Mode",
		"title": "Just Can't Get Temptation",
		"image": "1502109165_497738085_506679187.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?temptation", "Summer Booty 2024": "https://audioboots.org/Albums/SB2024" }
	},
	{
		"id": 63479,
		"file": "1676810799_1961087453_2055866504.mp3",
		"producer": "Minor Arth",
		"published": "2024-07-09T06:55:17+00:00",
		"artists": "Foo Fighters / The Cure",
		"title": "Heaven Under You",
		"image": "1651095853_1791131150_194561761.jpg"
	},
	{
		"id": 63256,
		"file": "306360670_1429166301_10578311.mp3",
		"producer": "Minor Arth",
		"published": "2024-07-03T18:19:02+00:00",
		"artists": "The Silencers / Depeche Mode",
		"title": "Bulletproof Policy Of Truth",
		"image": "321378251_821947349_596519717.jpg",
		"video": "https://youtu.be/1ZVwD7-fWd0",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?policy" }
	},
	{
		"id": 63064,
		"file": "1207726596_1413955144_711940888.mp3",
		"producer": "Minor Arth",
		"published": "2024-06-27T16:50:30+00:00",
		"artists": "Gorillaz / The Kinks",
		"title": "Feel Good On A Sunny Afternoon",
		"image": "1549647980_1946119069_1358981353.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement", "Summer Booty 2024": "https://audioboots.org/Albums/SB2026" }
	},
	{
		"id": 62768,
		"file": "1851922269_1561119703_1094376618.mp3",
		"producer": "Minor Arth",
		"published": "2024-06-21T06:23:21+00:00",
		"artists": "The B-52s / Arcade Fire",
		"title": "Rabbit Shack",
		"image": "678783498_1418337008_317980991.jpg",
		"links": { "Summer Booty 2024": "https://audioboots.org/Albums/SB2026" }
	},
	{
		"id": 62446,
		"file": "1809322800_633998506_184053351.mp3",
		"producer": "Minor Arth",
		"published": "2024-06-12T17:04:46+00:00",
		"artists": "The Cure / Depeche Mode",
		"title": "Master And Servant Go To Bed",
		"image": "438473383_727208601_1640531236.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?master" }
	},
	{
		"id": 61518,
		"file": "1133357380_686093585_496239563.mp3",
		"producer": "Minor Arth",
		"published": "2024-05-20T17:21:09+00:00",
		"artists": "Erik Satie / Depeche Mode",
		"title": "It Doesn't Matter Two | Gnossienne 1 mix",
		"image": "1263685590_1867772739_455808109.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?satie", "Mash Celebration": SITE_URL + "/dmmashcelebration?satie" }
	},
	{
		"id": 60714,
		"file": "1297555536_1564794754_1150085028.mp3",
		"producer": "Minor Arth",
		"published": "2024-05-01T04:34:24+00:00",
		"artists": "Iggy Pop / Motor / Martin Gore / Goldfrapp",
		"title": "The Passenger In My Machine",
		"image": "1679237025_542222153_1884917710.jpg"
	},
	{
		"id": 60537,
		"file": "1565368611_1097620179_285284931.mp3",
		"producer": "Minor Arth",
		"published": "2024-04-25T04:56:38+00:00",
		"artists": "Kraftwerk / Depeche Mode",
		"title": "People's Elektro Kardiogramm",
		"image": "292822829_232794897_1193554332.jpg"
	},
	{
		"id": 60299,
		"file": "293915388_1164491190_790793698.mp3",
		"producer": "Minor Arth",
		"published": "2024-04-18T08:03:37+00:00",
		"artists": "Etienne Daho / Joy Division",
		"title": "Atmosphere Tattoo",
		"image": "1313850016_565987825_248483020.jpg"
	},
	{
		"id": 60010,
		"file": "864296405_985578111_2006813413.mp3",
		"producer": "Minor Arth",
		"published": "2024-04-11T06:11:05+00:00",
		"artists": "The Beatles / Michel Polnareff",
		"title": "Besoin d'Eleanor Rigby",
		"image": "1136622340_1428352573_946886871.jpg"
	},
	{
		"id": 59627,
		"file": "591083440_2134279036_181534057.mp3",
		"producer": "Minor Arth",
		"published": "2024-04-02T05:46:10+00:00",
		"artists": "The Clash / The Rolling Stones / Blondie",
		"title": "The Magnificent Miss Rapture",
		"image": "540094267_1004121154_1969074518.jpg",
		"links": { "80s Mashed vol. 7": "https://audioboots.org/Albums/80sMashed7", "Mashmaker 4": SITE_URL + "/mashmaker4?miss" }
	},
	{
		"id": 59410,
		"file": "459760669_1107128209_1821248495.mp3",
		"producer": "Minor Arth",
		"published": "2024-03-26T06:36:29+00:00",
		"artists": "Indochine / Depeche Mode",
		"title": "A Heart At Canary Bay",
		"image": "1209501321_242983412_110846060.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?canary", "80s Mashed vol. 7": "https://audioboots.org/Albums/80sMashed7" }
	},
	{
		"id": 59146,
		"file": "2124909594_950351964_347818129.mp3",
		"producer": "Minor Arth",
		"published": "2024-03-18T17:24:06+00:00",
		"artists": "Daft Punk / The Buggles",
		"title": "Video Killed Digital Love",
		"image": "333285275_32523534_377834776.jpg"
	},
	{
		"id": 58399,
		"file": "1770442014_1606088212_1505358779.mp3",
		"producer": "Minor Arth",
		"published": "2024-02-29T16:21:29+00:00",
		"artists": "Metallica / Alain Souchon",
		"title": "Fuel Sentimental",
		"image": "169671993_1199969541_2009843033.jpg"
	},
	{
		"id": 58017,
		"file": "1900343156_1049001071_817223581.mp3",
		"producer": "Minor Arth",
		"published": "2024-02-22T06:58:15+00:00",
		"artists": "Massive Attack / Depeche Mode",
		"title": "Harm's No Good",
		"image": "47222418_1383841975_1865675985.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?harm" }
	},
	{
		"id": 57762,
		"file": "1399021392_1890307311_404266255.mp3",
		"producer": "Minor Arth",
		"published": "2024-02-17T07:22:32+00:00",
		"artists": "Gorillaz / Gossip",
		"title": "Standing In The Way Of Andromeda",
		"image": "171385914_343637399_1725602859.jpg"
	},
	{
		"id": 57604,
		"file": "382267701_1398478012_1048426216.mp3",
		"producer": "Minor Arth",
		"published": "2024-02-14T15:52:34+00:00",
		"artists": "Gorillaz / Womack & Womack",
		"title": "Andromeda's Teardrops",
		"image": "1564648277_695565599_1631581346.jpg",
		"video": "https://youtu.be/_lpNqOghjQw",
		"links": { "Mashmaker 4": SITE_URL + "/mashmaker4?womack" }
	},
	{
		"id": 57105,
		"file": "1083028735_706155889_901882368.mp3",
		"producer": "Minor Arth",
		"published": "2024-02-08T19:55:50+00:00",
		"artists": "Depeche Mode / Clarx",
		"title": "A Pain That I'm Used To | HAY mix",
		"image": "1988078576_509941016_516139138.jpg"
	},
	{
		"id": 56646,
		"file": "1989424467_1849690767_25611228.mp3",
		"producer": "Minor Arth",
		"published": "2024-02-01T07:39:03+00:00",
		"artists": "Chromatics / Bauhaus",
		"title": "She's In Parties In The Dark",
		"video": "https://youtu.be/tvgVQ8QKamE",
		"image": "1030886736_834970239_239296039.jpg"
	},
	{
		"id": 56387,
		"file": "14925429_1638651076_545405269.mp3",
		"producer": "Minor Arth",
		"published": "2024-01-25T15:23:59+00:00",
		"artists": "Blur / Pink Floyd",
		"title": "Emily, There's No Other Play",
		"image": "2083563027_726887975_1926822169.jpg"
	},
	{
		"id": 56318,
		"file": "856752776_774908494_797745286.mp3",
		"producer": "Minor Arth",
		"published": "2024-01-23T07:04:30+00:00",
		"artists": "Pink Floyd / Blur",
		"title": "There's No Other Way To See Emily Play",
		"image": "498652873_1110713963_481627834.jpg"
	},
	{
		"id": 56104,
		"file": "193240707_148501823_1151390052.mp3",
		"producer": "Minor Arth",
		"published": "2024-01-15T07:41:43+00:00",
		"artists": "Depeche Mode",
		"title": "Never Let Me Down Again | Dragons mix",
		"video": "https://youtu.be/MMycWHUCzWs",
		"image": "400758220_777305261_293315234.jpg"
	},
	{
		"id": 55929,
		"file": "1219033719_741030807_1481241104.mp3",
		"producer": "Minor Arth",
		"published": "2024-01-09T05:31:04+00:00",
		"artists": "Frankie Goes To Hollywood",
		"title": "Relax | GTA Fatal Error mix",
		"image": "1908483259_1709103045_111135057.jpg"
	},
	{
		"id": 55485,
		"file": "1512803661_1216632983_577334609.mp3",
		"producer": "Minor Arth",
		"published": "2023-12-24T09:05:55+00:00",
		"artists": "Gorillaz / Kool & The Gang",
		"title": "Cherish Running",
		"image": "1349020243_271380170_873263706.jpg"
	},
	{
		"id": 55163,
		"file": "76891725_1446065699_331275235.mp3",
		"producer": "Minor Arth",
		"published": "2023-12-12T05:12:56+00:00",
		"artists": "U2 / Mercury Rev",
		"title": "With Or Without Little Rhymes",
		"image": "1618222367_261085688_1794069015.jpg"
	},
	{
		"id": 54979,
		"file": "1770996190_1151394791_1084144562.mp3",
		"producer": "Minor Arth",
		"published": "2023-12-05T15:54:45+00:00",
		"artists": "Depeche Mode / Moby",
		"title": "Before We Drown | Porcelain mix",
		"video": "https://youtu.be/pMhay9FZUCc",
		"image": "1549016111_275106421_978381509.jpg"
	},
	{
		"id": 54875,
		"file": "104324737_1974235067_602191098.mp3",
		"producer": "Minor Arth",
		"published": "2023-12-02T06:38:27+00:00",
		"artists": "Moby / Depeche Mode",
		"title": "Porcelain | Drown mix",
		"video": "https://youtu.be/DxEtu0rZvBY",
		"image": "323780564_1457486502_1959304467.jpg"
	},
	{
		"id": 54731,
		"file": "536955088_562706325_962749572.mp3",
		"producer": "Minor Arth",
		"published": "2023-11-28T08:04:22+00:00",
		"artists": "The Beatles / Freddie Lennon",
		"title": "That's In My Life",
		"image": "1837279580_491145124_1631050292.jpg"
	},
	{
		"id": 54577,
		"file": "2106347008_1622084822_559368048.mp3",
		"producer": "Minor Arth",
		"published": "2023-11-21T18:31:26+00:00",
		"artists": "Depeche Mode / Lifelike / Kris Menace",
		"title": "Wagging Tongue In Discopolis",
		"image": "1339624073_176955291_1704027498.jpg"
	},
	{
		"id": 54348,
		"file": "1945328710_1159555101_1271688379.mp3",
		"producer": "Minor Arth",
		"published": "2023-11-14T08:25:08+00:00",
		"artists": "Bronski Beat / Yeah Yeah Yeahs",
		"title": "Smalltown Wolf Boy",
		"image": "406125243_908590353_1685784477.jpg"
	},
	{
		"id": 54112,
		"file": "1110328671_1974987142_518287461.mp3",
		"producer": "Minor Arth",
		"published": "2023-11-07T06:57:53+00:00",
		"artists": "The Rolling Stones / Benny Benassi",
		"title": "I can get my Satisfaction",
		"image": "329399548_675559546_757022758.jpg"
	},
	{
		"id": 53946,
		"file": "1533935943_751052726_1324955071.mp3",
		"producer": "Minor Arth",
		"published": "2023-11-02T06:11:55+00:00",
		"artists": "The Rolling Stones / The Clash",
		"title": "Should I Stay Angry ?",
		"image": "1386402009_1290797853_1206711290.jpg"
	},
	{
		"id": 53524,
		"file": "707912503_553182076_2086510767.mp3",
		"producer": "Minor Arth",
		"published": "2023-10-20T05:58:19+00:00",
		"artists": "Kavinsky / Depeche Mode",
		"title": "My Favourite Stranger Is Miles Away | ProtoVision mix",
		"video": "https://youtu.be/YO4GEpnEsN0",
		"image": "960573698_1470745835_1436081296.jpg"
	},
	{
		"id": 53338,
		"file": "1064325519_449415687_1888321224.mp3",
		"producer": "Minor Arth",
		"published": "2023-10-13T16:00:21+00:00",
		"artists": "Michael Jackson / Supertramp",
		"title": "ThrillerBall",
		"tags": "Halloween",
		"image": "1698049665_1581912565_1756820510.jpg",
		"links": { "Halloween 2023": "https://audioboots.org/Albums/AH2023" }
	},
	{
		"id": 53231,
		"file": "1323905345_1088804435_178004740.mp3",
		"producer": "Minor Arth",
		"published": "2023-10-10T06:50:08+00:00",
		"artists": "Kavinsky / Depeche Mode",
		"title": "Nightcall From Heaven",
		"image": "1500840872_414924429_140724256.png"
	},
	{
		"id": 53038,
		"file": "1528258040_172576223_2130344446.mp3",
		"producer": "Minor Arth",
		"published": "2023-10-04T06:25:50+00:00",
		"artists": "Kavinsky / Depeche Mode",
		"title": "Something To Do In Autodrive",
		"image": "776688174_1168472281_248581402.jpg",
		"video": "https://youtu.be/FD4xU1Oj8pE",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?kavinsky" }
	},
	{
		"id": 52840,
		"file": "165141545_1752314633_1118877787.mp3",
		"producer": "Minor Arth",
		"published": "2023-09-28T05:33:39+00:00",
		"artists": "Nirvana / Emilie Simon",
		"title": "Come As You Are | piano version",
		"image": "2106719030_1669722814_1571559421.jpg",
		"links": { "AudioBoots Unplugged": SITE_URL + "/acoustic-unplugged?nirvana" }
	},
	{
		"id": 52622,
		"file": "1877458278_762718265_137194361.mp3",
		"producer": "Minor Arth",
		"published": "2023-09-21T06:18:40+00:00",
		"artists": "The XX / New Order",
		"title": "Crystalised | Murderised mix",
		"video": "https://youtu.be/z20DDnTv07o",
		"image": "1833865417_760292616_45605140.jpg"
	},
	{
		"id": 52389,
		"file": "1735229105_846148350_1723602962.mp3",
		"producer": "Minor Arth",
		"published": "2023-09-12T15:48:57+00:00",
		"artists": "Depeche Mode / Geoffrey Oryema",
		"title": "Where's The Revolution River ?",
		"image": "1571464018_1768730898_836549705.jpg"
	},
	{
		"id": 51988,
		"file": "75577260_1197224014_1835845674.mp3",
		"producer": "Minor Arth",
		"published": "2023-09-01T06:03:42+00:00",
		"artists": "Air / Bill Withers",
		"title": "Ain't No Sunshine When Penelope Is Gone",
		"image": "2091715209_749234425_857406425.jpg"
	},
	{
		"id": 51839,
		"file": "640161815_1462096759_534229070.mp3",
		"producer": "Minor Arth",
		"published": "2023-08-26T05:59:33+00:00",
		"artists": "Mylène Farmer / Depeche Mode",
		"title": "Sans Contrefaçon Ni Balance | FR",
		"image": "1422718161_339401002_37575883.jpg"
	},
	{
		"id": 51708,
		"file": "1043273729_684282083_2008796406.mp3",
		"producer": "Minor Arth",
		"published": "2023-08-22T06:39:57+00:00",
		"artists": "Depeche Mode / Mylène Farmer",
		"title": "Balance Sans Contrefaçon | EN",
		"image": "1917008411_1442662475_374910206.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?farmer" }
	},
	{
		"id": 51429,
		"file": "1377374367_699075381_1190932452.mp3",
		"producer": "Minor Arth",
		"published": "2023-08-10T15:45:23+00:00",
		"artists": "Taxi Girl / Depeche Mode",
		"title": "Photographiez Le Garçon | Life Is Strange FR mix",
		"video": "https://youtu.be/WXMIItxcu3M",
		"image": "1802402135_1733276493_1878418482.jpg"
	},
	{
		"id": 51278,
		"file": "1120979652_755243373_1511517317.mp3",
		"producer": "Minor Arth",
		"published": "2023-08-06T06:40:04+00:00",
		"artists": "Depeche Mode / Taxi Girl",
		"title": "Photographic Boy | Darc Room EN mix",
		"image": "568306564_672843720_1722267045.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?taxi" }
	},
	{
		"id": 50857,
		"file": "1327063780_2111214977_506107291.mp3",
		"producer": "Minor Arth",
		"published": "2023-07-24T08:17:21+00:00",
		"artists": "The Rolling Stones / Midnight Oil",
		"title": "Beds Are On Fire",
		"image": "118861762_1960361851_1570964406.jpg",
		"links": { "AudioBoots Unplugged": SITE_URL + "/acoustic-unplugged?beds" }
	},
	{
		"id": 50197,
		"file": "224560393_1536303598_1581088196.mp3",
		"producer": "Minor Arth",
		"published": "2023-07-06T16:15:15+00:00",
		"artists": "New Order / Ace Of Base",
		"title": "All That She Wants Is Someone Like You",
		"image": "12507369_1535014313_909496101.jpg",
		"links": { "Summer Booty 2023": "https://audioboots.org/Albums/SB2023" }
	},
	{
		"id": 49555,
		"file": "2102606684_187397648_1597614332.mp3",
		"producer": "Minor Arth",
		"published": "2023-06-28T08:32:12+00:00",
		"artists": "Mylène Farmer / Jean-Louis Murat / Theatre Of Tragedy",
		"title": "Début et Fin des Regrets",
		"video": "https://youtu.be/DPd-69v-7n8",
		"image": "1459491503_914623520_223586411.jpg"
	},
	{
		"id": 49271,
		"file": "1847484261_2033183236_1141435389.mp3",
		"producer": "Minor Arth",
		"published": "2023-06-22T05:43:25+00:00",
		"artists": "The Beach Boys / Panda Bear / Sonic Boom",
		"title": "The Edge Of Sloop John B",
		"image": "682294955_656104649_1832632956.jpg",
		"links": { "Summer Booty 2023": "https://audioboots.org/Albums/SB2023" }
	},
	{
		"id": 49081,
		"file": "422372449_969909247_475087474.mp3",
		"producer": "Minor Arth",
		"published": "2023-06-16T18:15:01+00:00",
		"artists": "Everlast / Edie Brickell",
		"title": "What I Am Is What It's Like",
		"image": "987706495_1406700327_916671251.jpg",
		"links": { "AudioBoots Unplugged": SITE_URL + "/acoustic-unplugged?what" }
	},
	{
		"id": 48799,
		"file": "1428965157_1496186162_1600192235.mp3",
		"producer": "Minor Arth",
		"published": "2023-06-09T16:22:11+00:00",
		"artists": "Echo & The Bunnymen / Fontaines DC",
		"title": "The Roman Killing Moon Holiday",
		"image": "1816314675_473230448_1778425474.jpg",
		"links": { "AudioBoots Unplugged": SITE_URL + "/acoustic-unplugged?moon" }
	},
	{
		"id": 48764,
		"file": "183454332_286310061_972827603.mp3",
		"producer": "Minor Arth",
		"published": "2023-06-08T07:41:36+00:00",
		"artists": "Fontaines DC / Echo & The Bunnymen / Joy Division",
		"title": "The Killing Moon Holiday",
		"image": "617750214_920685540_474625752.jpg"
	},
	{
		"id": 48591,
		"file": "232926926_174241626_1068328197.mp3",
		"producer": "Minor Arth",
		"published": "2023-06-01T08:36:58+00:00",
		"artists": "Nouvelle Vague / The Cure",
		"title": "Master And Servant Go To Bed",
		"image": "1370652292_1128394543_591651073.jpg"
	},
	{
		"id": 48487,
		"file": "1678642852_1303291688_805195224.mp3",
		"producer": "Minor Arth",
		"published": "2023-05-29T05:52:20+00:00",
		"artists": "Depeche Mode / Curses",
		"title": "Policy Of Surrender",
		"image": "88228338_687587657_1430434415.jpg"
	},
	{
		"id": 48247,
		"file": "1661876400_754619155_1949467323.mp3",
		"producer": "Minor Arth",
		"published": "2023-05-22T07:38:40+00:00",
		"artists": "The Smiths / Fontaines DC",
		"title": "Jackie's Big Mouth Strikes Down The Line",
		"image": "638425603_1716898441_1909934730.jpg"
	},
	{
		"id": 46930,
		"file": "842648250_527617599_1604216725.mp3",
		"producer": "Minor Arth",
		"published": "2023-04-26T15:14:17+00:00",
		"artists": "Everything But The Girl / Depeche Mode",
		"title": "Nothing Left To Feed",
		"image": "694569504_646499355_1136484516.jpg"
	},
	{
		"id": 46625,
		"file": "777624490_736837566_2059881359.mp3",
		"producer": "Minor Arth",
		"published": "2023-04-20T07:28:48+00:00",
		"artists": "Khruangbin / The Clash",
		"title": "Maria Calling London",
		"image": "1939770104_2121287126_1697713501.jpg"
	},
	{
		"id": 46285,
		"file": "1140938164_866002620_23449439.mp3",
		"producer": "Minor Arth",
		"published": "2023-04-13T05:16:06+00:00",
		"artists": "Gorillaz / Arctic Monkeys",
		"title": "Do I Wanna Know The Lost Chord ?",
		"image": "1253094436_63130272_945772723.jpg"
	},
	{
		"id": 46023,
		"file": "546583690_739287791_2043199577.mp3",
		"producer": "Minor Arth",
		"published": "2023-04-07T15:40:39+00:00",
		"artists": "Kauf / Bob Marley & The Wailers",
		"title": "Could You Be Loved When You're Out ? | GTA V",
		"image": "767060582_259846704_1896962954.jpg"
	},
	{
		"id": 45486,
		"file": "555473583_1273433003_2114060778.mp3",
		"producer": "Minor Arth",
		"published": "2023-03-30T15:20:39+00:00",
		"artists": "U2 / The Cure",
		"title": "The Fly's Lullaby",
		"image": "1954776946_220541700_863041142.jpg"
	},
	{
		"id": 45121,
		"file": "12889099_658869669_1558987555.mp3",
		"producer": "Minor Arth",
		"published": "2023-03-23T04:48:20+00:00",
		"artists": "Depeche Mode / Chromatics",
		"title": "We Can Never Be Ghosts Again | 7th seal mix",
		"video": "https://youtu.be/rxzD55cGAnU",
		"image": "799652741_764240805_1882927705.jpg"
	},
	{
		"id": 45039,
		"file": "1170927091_1376668960_1163373605.mp3",
		"producer": "Minor Arth",
		"published": "2023-03-20T19:18:52+00:00",
		"artists": "The XX / Everything But The Girl",
		"title": "Missing Sunset",
		"image": "750100773_1593279925_1303814443.jpg"
	},
	{
		"id": 44519,
		"file": "241618696_261443233_1145321774.mp3",
		"producer": "Minor Arth",
		"published": "2023-03-07T16:07:41+00:00",
		"artists": "Khruangbin / The Smiths",
		"title": "So We Won't Forget The Boy With The Thorn In His Side",
		"video": "https://youtu.be/AUu8pPGB0Gg",
		"image": "891726533_38761605_423488426.jpg"
	},
	{
		"id": 44065,
		"file": "1565420696_702219236_535302411.mp3",
		"producer": "Minor Arth",
		"published": "2023-02-27T19:24:41+00:00",
		"artists": "Gorillaz / Elli Medeiros / Tame Impala / Bootie Brown / Toro Y Moi",
		"title": "New Gold For Toi Y Moi",
		"image": "1774818563_151148640_1903534064.jpg"
	},
	{
		"id": 43097,
		"file": "955036224_1149084428_1428694315.mp3",
		"producer": "Minor Arth",
		"published": "2023-02-09T21:51:22+00:00",
		"artists": "Moderat / Dave Gahan",
		"title": "Bad Kingdom | Depeche Moderat mix",
		"image": "656944162_266429167_1267466285.jpg"
	},
	{
		"id": 42785,
		"file": "1048091289_1072091325_233005790.mp3",
		"producer": "Minor Arth",
		"published": "2023-02-02T08:13:57+00:00",
		"artists": "The Stone Roses / Nirvana",
		"title": "I Wanna Be Adored By Teen Spirit",
		"image": "1102053957_1666430041_1301556692.jpg"
	},
	{
		"id": 42509,
		"file": "834068300_406682248_1831842867.mp3",
		"producer": "Minor Arth",
		"published": "2023-01-26T16:10:41+00:00",
		"artists": "Everything But The Girl / Faithless / Ultraista",
		"title": "God Is A DJ With Nothing Left To Lose | Dance mix",
		"image": "1079887034_1378878086_1629050623.jpg"
	},
	{
		"id": 42442,
		"file": "1057170295_38601226_1217614601.mp3",
		"producer": "Minor Arth",
		"published": "2023-01-24T07:27:11+00:00",
		"artists": "Everything But The Girl / Faithless / Ultraista / Four Tet",
		"title": "God Is A DJ With Nothing Left To Lose",
		"image": "1430195678_1400801554_67210765.jpg"
	},
	{
		"id": 42157,
		"file": "433600897_151917144_1583310529.mp3",
		"producer": "Minor Arth",
		"published": "2023-01-16T16:27:33+00:00",
		"artists": "Tame Impala / The Beatles",
		"title": "Old Brown Elephant",
		"image": "1784005844_297003993_1115159034.jpg"
	},
	{
		"id": 41926,
		"file": "620088673_1624293685_67726702.mp3",
		"producer": "Minor Arth",
		"published": "2023-01-08T06:51:48+00:00",
		"artists": "David Bowie / My Robot Friend",
		"title": "Dead Lazarus",
		"image": "230173176_1964376101_931889302.jpg"
	},
	{
		"id": 41674,
		"file": "1791767399_899725786_413859771.mp3",
		"producer": "Minor Arth",
		"published": "2022-12-31T19:27:51+00:00",
		"artists": "Miami Horror / New Order",
		"title": "A Bizarre But Sometimes Perfect Love Triangle Kiss | GTA V",
		"image": "1756777588_1390268702_1702518483.jpg"
	},
	{
		"id": 41505,
		"file": "618134551_2099574982_977842570.mp3",
		"producer": "Minor Arth",
		"published": "2022-12-27T06:45:04+00:00",
		"artists": "Radiohead / José González",
		"title": "There, There, In Our Nature",
		"video": "https://youtu.be/rVO3T5eVs2I",
		"image": "1393928144_1361713747_860723147.jpg"
	},
	{
		"id": 41021,
		"file": "1775434590_1673428856_1888620539.mp3",
		"producer": "Minor Arth",
		"published": "2022-12-16T05:57:13+00:00",
		"artists": "Blur / John Lennon / Plastic Ono Band",
		"title": "Happy Universal Xmas",
		"image": "2081374487_327288522_575717561.jpg",
		"links": { "Christmas 2022": "https://audioboots.org/Albums/XM2022" }
	},
	{
		"id": 40384,
		"file": "324915837_547706520_1154582295.mp3",
		"producer": "Minor Arth",
		"published": "2022-11-30T16:44:09+00:00",
		"artists": "Moby / Depeche Mode",
		"title": "Everything Lifts Me Up",
		"image": "471523792_571946680_386698616.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?moby" }
	},
	{
		"id": 40165,
		"file": "651051856_2072834271_446819936.mp3",
		"producer": "Minor Arth",
		"published": "2022-11-24T20:53:34+00:00",
		"artists": "Gorillaz / New Order / Chromatics",
		"title": "Kill Aries For Consent",
		"image": "1945967999_538252972_962037854.jpg"
	},
	{
		"id": 40076,
		"file": "897657808_166821369_1614267601.mp3",
		"producer": "Minor Arth",
		"published": "2022-11-21T18:49:34+00:00",
		"artists": "New Order / Chromatics",
		"title": "Kill For Love In The Age Of Consent",
		"image": "1479035046_1014424457_1434784546.jpg"
	},
	{
		"id": 39926,
		"file": "1449664122_1907649230_1922992677.mp3",
		"producer": "Minor Arth",
		"published": "2022-11-17T07:43:50+00:00",
		"artists": "Dogzilla / Depeche Mode",
		"title": "Alone Again Without You",
		"image": "1827247551_970028026_624848226.jpg"
	},
	{
		"id": 39360,
		"file": "559079241_192255882_1892597048.mp3",
		"producer": "Minor Arth",
		"published": "2022-10-31T19:20:39+00:00",
		"artists": "Marjo / Black Devil Disco Club",
		"title": "Amie Provocante | Anniversaire Marjo",
		"image": "1153938768_867803930_2134834898.jpg"
	},
	{
		"id": 39318,
		"file": "714067885_810409789_302106169.mp3",
		"producer": "Minor Arth",
		"published": "2022-10-31T06:52:03+00:00",
		"artists": "Deadmau5 / Gorillaz / The Clash",
		"title": "Ghosts Should Stay On Cracker Island",
		"video": "https://youtu.be/HfWa-1Tomp0",
		"image": "1067365369_102947727_1041941759.jpg"
	},
	{
		"id": 38905,
		"file": "766630380_971086121_1986754812.mp3",
		"producer": "Minor Arth",
		"published": "2022-10-21T06:36:46+00:00",
		"artists": "Nick Cave / Poni Hoax",
		"title": "Do You Love Me In Budapest ?",
		"image": "592330812_1559704762_1539351823.jpg",
		"links": { "Halloween 2022": "https://audioboots.org/Albums/AH2022" }
	},
	{
		"id": 38657,
		"file": "905552972_713420734_614116627.mp3",
		"producer": "Minor Arth",
		"published": "2022-10-14T16:02:55+00:00",
		"artists": "Tomcraft / Julee Cruise",
		"title": "Into The Night Light | Twin mix",
		"image": "1035664264_1515839882_1206398909.jpg",
		"links": { "Halloween 2022": "https://audioboots.org/Albums/AH2022" }
	},
	{
		"id": 38466,
		"file": "1965036700_416909530_1959983059.mp3",
		"producer": "Minor Arth",
		"published": "2022-10-09T06:00:49+00:00",
		"artists": "PJ Harvey / Joy Division / Kendra Smith",
		"title": "Down By The Water's Heart And Soul",
		"video": "https://youtu.be/DR5d9AUJuWw",
		"image": "683138273_969142924_1776035552.jpg",
		"links": { "Halloween 2024": "https://audioboots.org/Albums/AH2024" }
	},
	{
		"id": 38209,
		"file": "1490358168_1630461828_1177745203.mp3",
		"producer": "Minor Arth",
		"published": "2022-09-30T17:15:22+00:00",
		"artists": "Radiohead / The Districts",
		"title": "Everything Regrets Its Right Place",
		"image": "731721202_1612277415_29434267.jpg"
	},
	{
		"id": 38082,
		"file": "1572265810_225491816_281501467.mp3",
		"producer": "Minor Arth",
		"published": "2022-09-27T06:51:33+00:00",
		"artists": "Peter Gabriel / Depeche Mode",
		"title": "Walking In The Dirt",
		"image": "402550462_1406908505_850076652.jpg"
	},
	{
		"id": 37746,
		"file": "318641716_393814354_1656979292.mp3",
		"producer": "Minor Arth",
		"published": "2022-09-18T19:08:51+00:00",
		"artists": "Gorillaz / Depeche Mode",
		"title": "Lilian | Tranz mix",
		"image": "1222362766_1777548047_1185193249.jpg"
	},
	{
		"id": 37510,
		"file": "805606038_1388356547_693016379.mp3",
		"producer": "Minor Arth",
		"published": "2022-09-12T17:43:35+00:00",
		"artists": "Crazy Marjo",
		"title": "En Direct Du Québec | intro FRL",
		"image": "868824589_810483347_565922770.jpg"
	},
	{
		"id": 37202,
		"file": "1635919363_1391784388_1274229971.mp3",
		"producer": "Minor Arth",
		"published": "2022-09-02T03:00:14+00:00",
		"artists": "Muse / Lizzo / MUZZO",
		"title": "About Damn Time To Panic",
		"image": "299804314_2063381995_127778559.jpg"
	},
	{
		"id": 35944,
		"file": "1800859680_1718637282_2096555379.mp3",
		"producer": "Minor Arth",
		"published": "2022-07-28T03:38:40+00:00",
		"artists": "Chromatics / Amy Winehouse / Depeche Mode",
		"title": "You Know It's No Good",
		"video": "https://youtu.be/WKgYMVw8YIo",
		"image": "963188243_1684664377_1810922753.jpg"
	},
	{
		"id": 35483,
		"file": "259315763_117280260_1864047493.mp3",
		"producer": "Minor Arth",
		"published": "2022-07-15T06:11:41+00:00",
		"artists": "Gorillaz / Grandmaster Flash & The Furious Five",
		"title": "The Message To Dirty Harry",
		"image": "114991946_154100845_1646486748.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement" }
	},
	{
		"id": 35309,
		"file": "1982485505_2101615175_842415416.mp3",
		"producer": "Minor Arth",
		"published": "2022-07-09T01:23:58+00:00",
		"artists": "Killing Joke / Grace Jones / The Sisters Of Mercy",
		"title": "Love Is More A Drug Like Blood",
		"image": "852978860_487611578_1195809628.jpg",
		"links": { "AudioBoots cover mashups": "https://audioboots.org/Albums/TACMA" }
	},
	{
		"id": 34921,
		"file": "1596952250_300739222_1710196335.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-29T20:22:47+00:00",
		"artists": "Blur",
		"title": "The Star Shaped Mr Men Show",
		"video": "https://youtu.be/eKV0HFf7Jq4",
		"image": "1579860114_529437630_732317539.jpg"
	},
	{
		"id": 34811,
		"file": "265535725_945774495_1853965290.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-27T16:46:52+00:00",
		"artists": "Joy Division / Girl In Red / Joy In Red",
		"title": "Shadowplay Was A Bad Idea",
		"image": "256585341_1408944330_1671547054.jpg"
	},
	{
		"id": 34466,
		"file": "880225046_1980996943_302683165.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-20T17:14:06+00:00",
		"artists": "Depeche Mode / Chromatics",
		"title": "Love On The Windscreen",
		"image": "362413417_2117028290_242313076.jpg",
		"video": "https://youtu.be/msqqXcLB5jI",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?chromatics", "Mash Celebration": SITE_URL + "/dmmashcelebration?chromatics" }
	},
	{
		"id": 34091,
		"file": "1925052501_1082957309_712549437.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-13T15:38:01+00:00",
		"artists": "Depeche Mode / Kate Bush",
		"title": "Running Stripped",
		"image": "926543081_862430102_1217434315.jpg",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?kate", "Mash Celebration": SITE_URL + "/dmmashcelebration?kate" }
	},
	{
		"id": 33957,
		"file": "1619475406_207801790_1561721731.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-10T07:02:18+00:00",
		"artists": "Kate Bush / Lazerhawk",
		"title": "Distress Signal On That Hill",
		"image": "48833587_905914335_967296596.jpg"
	},
	{
		"id": 33877,
		"file": "1412695608_1622796642_447282899.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-08T07:25:51+00:00",
		"artists": "Kate Bush / Mike Oldfield",
		"title": "Running Up That North Star",
		"image": "2135287655_1009602573_1694529490.jpg"
	},
	{
		"id": 33654,
		"file": "597802664_707099324_1022394113.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-02T19:06:00+00:00",
		"artists": "New Order / Leonard Cohen",
		"title": "Elegia for the Man with a Hallelujah",
		"image": "1243210496_371056276_1027844060.jpg"
	},
	{
		"id": 33653,
		"file": "1717068136_45458629_426021800.mp3",
		"producer": "Minor Arth",
		"published": "2022-06-02T19:02:15+00:00",
		"artists": "New Order / Jeff Buckley",
		"title": "Elegia for the Man with a Hallelujah",
		"image": "1689113036_1938319037_1090797390.jpg"
	},
	{
		"id": 33470,
		"file": "875637539_427126916_1827363441.mp3",
		"producer": "Minor Arth",
		"published": "2022-05-29T07:31:53+00:00",
		"artists": "Jeff Buckley / Leonard Cohen / New Order / Ennio Morricone",
		"title": "Elegia for the Man with a Hallelujah",
		"image": "831121960_1648839432_1027395601.jpg"
	},
	{
		"id": 33371,
		"file": "659162139_830974977_425686547.mp3",
		"producer": "Minor Arth",
		"published": "2022-05-26T18:03:19+00:00",
		"artists": "Mufti / New Order",
		"title": "As If Faith Was True",
		"image": "1047187555_1280792848_1040739045.jpg"
	},
	{
		"id": 33225,
		"file": "1901799122_641403539_573241316.mp3",
		"producer": "Minor Arth",
		"published": "2022-05-23T06:08:41+00:00",
		"artists": "Mufti / New Order / Sophie Ellis-Bextor",
		"title": "As If Faith Was True",
		"image": "652255470_772308940_1666306162.jpg",
		"links": { "AudioBoots cover mashups": "https://audioboots.org/Albums/TACMA" }
	},
	{
		"id": 33075,
		"file": "1804802820_300716893_1278422992.mp3",
		"producer": "Minor Arth",
		"published": "2022-05-18T18:37:28+00:00",
		"artists": "Gorillaz / The Do",
		"title": "Kids With Guns On Their Shoulders",
		"image": "1101600423_461442029_638406407.jpg"
	},
	{
		"id": 33074,
		"file": "1344756037_42129809_1523962345.mp3",
		"producer": "Minor Arth",
		"published": "2022-05-18T18:30:26+00:00",
		"artists": "Gorillaz / Archive",
		"title": "Kids With Fear There & Everywhere",
		"image": "1281960739_810065411_1295556142.jpg"
	},
	{
		"id": 32429,
		"file": "809728014_1051900646_1255851805.mp3",
		"producer": "Minor Arth",
		"published": "2022-05-06T02:35:04+00:00",
		"artists": "Gorillaz / The Do / Archive",
		"title": "Kids With Fear On Their Shoulders",
		"image": "2106684471_1715066127_591642973.jpg"
	},
	{
		"id": 32097,
		"file": "700949819_290881593_92224287.mp3",
		"producer": "Minor Arth",
		"published": "2022-04-27T18:46:32+00:00",
		"artists": "Animal Collective / Gorillaz / Little Dragon",
		"title": "Prester John's Empire Ants",
		"video": "https://youtu.be/z3Adqe7kvTI",
		"image": "2030100010_1790186703_1233846059.jpg"
	},
	{
		"id": 31855,
		"file": "1528979317_647567027_1189399584.mp3",
		"producer": "Minor Arth",
		"published": "2022-04-21T05:43:40+00:00",
		"artists": "Le Tigre / Wet Leg",
		"title": "Wet Deceptacon Dream",
		"image": "906806569_243302690_666385511.jpg"
	},
	{
		"id": 31759,
		"file": "877849905_25293063_1779185731.mp3",
		"producer": "Minor Arth",
		"published": "2022-04-18T03:03:54+00:00",
		"artists": "Joy Division / Alain Bashung",
		"title": "Exercice 1: Freine | Mashung remix",
		"video": "https://youtu.be/uS9d-9xBuQA",
		"image": "1042880507_550343536_1486875531.jpg"
	},
	{
		"id": 30939,
		"file": "2094030825_839618431_1205816882.mp3",
		"producer": "Minor Arth",
		"published": "2022-03-28T19:08:26+00:00",
		"title": "You Need To Calm Down The House",
		"artists": "Gorillaz / Taylor Swift / M.I.A.",
		"image": "1703065764_1122487973_434949525.jpg"
	},
	{
		"id": 30576,
		"file": "1763934030_1961094580_971784066.mp3",
		"producer": "Minor Arth",
		"published": "2022-03-22T07:15:21+00:00",
		"artists": "Gorillaz / Dave Gahan / Iggy Pop / Grace Jones",
		"title": "Use Every Planet For Nightclubbing",
		"video": "https://youtu.be/dtN6gUHhtlo",
		"image": "2025876028_66837774_151307100.jpg"
	},
	{
		"id": 30255,
		"file": "64565113_740566950_343228787.mp3",
		"producer": "Minor Arth",
		"published": "2022-03-14T06:53:11+00:00",
		"artists": "Massive Attack / John Lennon / Plastic Ono Band",
		"title": "Teardrop, Give Peace A Chance",
		"image": "1196943988_1107264883_2132593004.jpg"
	},
	{
		"id": 100652,
		"file": "1539589170_2044601082_1920790677.mp3",
		"producer": "Minor Arth",
		"published": "2022-03-06T22:07:32+00:00",
		"artists": "The Beatles / Depeche Mode",
		"title": "Peace Across The Universe",
		"image": "1431842700_2044222878_412398067.jpg"
	},
	{
		"id": 29822,
		"file": "603762376_1574176082_1151416963.mp3",
		"producer": "Minor Arth",
		"published": "2022-03-03T07:22:05+00:00",
		"artists": "Cassius / John Lennon / Plastic Ono Band",
		"title": "Instant Toop Toop Karma",
		"image": "284816772_599382899_1720967722.jpg"
	},
	{
		"id": 29114,
		"file": "240896625_1196354146_1178044280.mp3",
		"producer": "Minor Arth",
		"published": "2022-02-14T07:35:46+00:00",
		"artists": "Depeche Mode / Sébastien Tellier",
		"title": "Little 15 | Amour & Violence mix",
		"image": "301411327_792073574_746777260.jpg",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?tellier" }
	},
	{
		"id": 28907,
		"file": "1320671725_591181876_756302291.mp3",
		"producer": "Minor Arth",
		"published": "2022-02-09T06:52:39+00:00",
		"artists": "Herbie Hancock / Gorillaz / Kelis / DJ Mehdi / Chromeo",
		"title": "Somebody's Rockit Milkshake",
		"image": "1329877826_377289408_943211389.jpg"
	},
	{
		"id": 28565,
		"file": "1696782064_1487984656_949013827.mp3",
		"producer": "Minor Arth",
		"published": "2022-02-02T17:04:30+00:00",
		"artists": "Gorillaz / Maxime Le Forestier",
		"title": "Né Désolé",
		"image": "1175633543_30694891_1242462639.jpg"
	},
	{
		"id": 28479,
		"file": "1270746264_662791344_1196707314.mp3",
		"producer": "Minor Arth",
		"published": "2022-02-01T03:26:21+00:00",
		"artists": "Gorillaz / Maxime Le Forestier",
		"title": "Désolé Quelque Part",
		"image": "938603037_2088492973_3372160.jpg"
	},
	{
		"id": 28352,
		"file": "1504794660_2049043336_1255831903.mp3",
		"producer": "Minor Arth",
		"published": "2022-01-27T07:48:18+00:00",
		"artists": "Manu Chao / Gorillaz / De La Soul",
		"title": "Feel Bongo Bong, Inc.",
		"image": "31400758_441426924_977964779.jpg",
		"links": { "Demon Détournement": SITE_URL + "/demondetournement" }
	},
	{
		"id": 28110,
		"file": "1918588891_504763307_1053752852.mp3",
		"producer": "Minor Arth",
		"published": "2022-01-20T21:43:41+00:00",
		"artists": "Gorillaz / The Doors / Doorillaz",
		"title": "My Fire Comes Today",
		"image": "1829069803_360256226_1046587998.jpg"
	},
	{
		"id": 27859,
		"file": "637193292_1054464494_1850584936.mp3",
		"producer": "Minor Arth",
		"published": "2022-01-10T07:12:44+00:00",
		"artists": "Joy Division / U2 / Nirvana",
		"title": "Smells Like Vertigo Exhibition Spirit",
		"image": "664523733_189856263_1774372948.jpg"
	},
	{
		"id": 26770,
		"file": "1395575240_371212507_386245658.mp3",
		"producer": "Minor Arth",
		"published": "2021-12-08T05:20:42+00:00",
		"artists": "Archive / Depeche Mode",
		"title": "Wrong Pulse",
		"image": "1524081444_795137241_1423155769.jpg",
		"video": "https://youtu.be/F2kThJzpBWw",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?wrong" }
	},
	{
		"id": 26504,
		"file": "1856109719_1220381668_1616747896.mp3",
		"producer": "Minor Arth",
		"published": "2021-11-29T07:08:39+00:00",
		"artists": "Neon / Joy Division",
		"title": "Love Will Tear Sky Diver Apart",
		"image": "1558729359_385251295_768655383.jpg"
	},
	{
		"id": 26249,
		"file": "1056111130_651511848_1457512428.mp3",
		"producer": "Minor Arth",
		"published": "2021-11-21T19:19:09+00:00",
		"artists": "Wejdene / The Supremes",
		"title": "Je t'aime de ouf | Supreme mix",
		"image": "379055984_1876365602_981125673.jpg"
	},
	{
		"id": 26077,
		"file": "1905163439_1968940408_1916496748.mp3",
		"producer": "Minor Arth",
		"published": "2021-11-16T07:35:44+00:00",
		"artists": "Joy Division / Alain Bashung",
		"title": "Fantaisie Passover | Mashung mix",
		"video": "https://youtu.be/h73m_G_iWAo",
		"image": "370683841_1549311046_115728844.jpg"
	},
	{
		"id": 25840,
		"file": "1412828874_1695785150_47229392.mp3",
		"producer": "Minor Arth",
		"published": "2021-11-08T17:30:39+00:00",
		"artists": "Oasis / Happy Mondays",
		"title": "Kinky Supersonic Afro",
		"image": "1436690933_1585912070_1702457636.jpg"
	},
	{
		"id": 25505,
		"file": "1892698166_1031479849_9981322.mp3",
		"producer": "Minor Arth",
		"published": "2021-10-31T10:47:55+00:00",
		"artists": "The B-52s / Joy Division",
		"title": "She's Lost Control On Planet Claire",
		"tags": "Halloween",
		"video": "https://youtu.be/AI2UFoZVth0",
		"image": "448849203_222228470_918427451.jpg"
	},
	{
		"id": 24892,
		"file": "763428443_1749002611_912591666.mp3",
		"producer": "Minor Arth",
		"published": "2021-10-15T19:09:32+00:00",
		"artists": "Joy Division / The Temptations",
		"title": "Papa Was A Dead Soul",
		"tags": "Halloween",
		"image": "155295206_1093521939_1001009311.jpg"
	},
	{
		"id": 24450,
		"file": "1609638270_439990521_29611161.mp3",
		"producer": "Minor Arth",
		"published": "2021-10-04T06:51:47+00:00",
		"artists": "Depeche Mode / Massive Attack",
		"title": "Home Protection",
		"video": "https://youtu.be/QoJakNJ5VYg",
		"image": "1154157856_346636675_1320764892.jpg"
	},
	{
		"id": 23459,
		"file": "29346405_787667296_1696670002.mp3",
		"producer": "Minor Arth",
		"published": "2021-09-14T06:10:29+00:00",
		"artists": "Madonna / Archive / Joy Division",
		"title": "Ray Of Light | Numb Isolation mix",
		"image": "178928170_1383429789_1868221635.jpg"
	},
	{
		"id": 23359,
		"file": "1576714134_476251823_1043648648.mp3",
		"producer": "Minor Arth",
		"published": "2021-09-13T05:49:24+00:00",
		"artists": "Archive / Joy Division",
		"title": "Numb Isolation",
		"image": "1123772915_1786734426_1030182623.jpg"
	},
	{
		"id": 23051,
		"file": "361146609_1433645348_1642938968.mp3",
		"producer": "Minor Arth",
		"published": "2021-09-02T20:07:11+00:00",
		"artists": "Bee Gees / Lionel Leroy",
		"title": "Ulysse 31 Is Stayin' Alive",
		"image": "1256471961_1484275392_895951501.jpg"
	},
	{
		"id": 22836,
		"file": "1368789499_706841955_2101582811.mp3",
		"producer": "Minor Arth",
		"published": "2021-08-25T18:06:21+00:00",
		"artists": "Gorillaz / Everything But The Girl",
		"title": "Zurich Missing Wrong Lake",
		"image": "51395357_618332872_251622681.jpg"
	},
	{
		"id": 22765,
		"file": "2020078869_835874201_887153314.mp3",
		"producer": "Minor Arth",
		"published": "2021-08-21T21:22:47+00:00",
		"artists": "Antoni Maiovvi / Everything But The Girl",
		"title": "Missing From The Sky",
		"image": "1588068357_262242836_845969269.jpg"
	},
	{
		"id": 22409,
		"file": "87812575_1648147963_603565814.mp3",
		"producer": "Minor Arth",
		"published": "2021-07-26T06:27:27+00:00",
		"artists": "Nick Cave / Bertrand Burgalat",
		"title": "Red Right Hand | Cyclades mix",
		"video": "https://youtu.be/JIjItf7STOw",
		"image": "96656443_1708642577_526614821.jpg"
	},
	{
		"id": 22346,
		"file": "1795830328_481437784_1647439078.mp3",
		"producer": "Minor Arth",
		"published": "2021-07-20T08:56:54+00:00",
		"artists": "Phoenix / Joy Division",
		"title": "Disorder | 1901 mix",
		"image": "1945778459_599925513_423768102.jpg"
	},
	{
		"id": 21998,
		"file": "837256391_907223552_1867184977.mp3",
		"producer": "Minor Arth",
		"published": "2021-06-28T03:48:58+00:00",
		"artists": "Radiohead / Depeche Mode",
		"title": "I Want All The Numbers",
		"image": "300883607_235451134_1566074380.jpg",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?radiohead" }
	},
	{
		"id": 21884,
		"file": "122331518_765031649_2131110985.mp3",
		"producer": "Minor Arth",
		"published": "2021-06-18T18:44:09+00:00",
		"artists": "Depeche Mode / David Bowie",
		"title": "A Question of Time And Space, Boy",
		"image": "2109137829_1544444479_953500093.jpg",
		"video": "https://youtu.be/Gz4_Tn0pmf0",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?bowie", "Mash Celebration": SITE_URL + "/dmmashcelebration?bowie", "Bowie": SITE_URL + "/bowie" }
	},
	{
		"id": 21713,
		"file": "1952788343_1252032023_385533979.mp3",
		"producer": "Minor Arth",
		"published": "2021-06-03T22:17:18+00:00",
		"artists": "The Doors / Simple Minds",
		"title": "Don't You Forget About Me Two Times",
		"video": "https://youtu.be/OzeIIXp2IxY",
		"image": "188675859_1422273051_2037829216.jpg"
	},
	{
		"id": 21280,
		"file": "1812169889_1444601210_684444154.mp3",
		"producer": "Minor Arth",
		"published": "2021-05-11T04:35:06+00:00",
		"artists": "New Order / David Bowie",
		"title": "Doubts Even In America",
		"image": "1580021039_1097068330_1769703466.jpg",
		"links": { "Bowie": SITE_URL + "/bowie" }
	},
	{
		"id": 20479,
		"file": "21113944_1260303153_1407379333.mp3",
		"producer": "Minor Arth",
		"published": "2021-04-03T05:03:33+00:00",
		"artists": "Joy Division / Fontaines DC",
		"title": "Televised Leaders Of Mind",
		"video": "https://youtu.be/SBX8CCU0hPg",
		"image": "75625813_831851651_1584333195.jpg"
	},
	{
		"id": 20416,
		"file": "1825493367_1644534042_1826265896.mp3",
		"producer": "Minor Arth",
		"published": "2021-03-30T01:11:16+00:00",
		"artists": "R.E.M. / Curses",
		"title": "Puttanesca Religion",
		"image": "856725435_1963062682_81951368.jpg"
	},
	{
		"id": 20119,
		"file": "1558035987_1176676039_2106125569.mp3",
		"producer": "Minor Arth",
		"published": "2021-03-09T19:49:31+00:00",
		"artists": "Wall Of Voodoo / Joy Division / Kat Onoma",
		"title": "The Mexican Radio Transmission",
		"video": "https://youtu.be/hxTGhrSALT4",
		"image": "1263700216_1998650632_883514128.jpg"
	},
	{
		"id": 20026,
		"file": "349679978_609744488_238149414.mp3",
		"producer": "Minor Arth",
		"published": "2021-03-01T21:03:01+00:00",
		"artists": "Depeche Mode / Receiver",
		"title": "Only When I Lose My Useless Ghost Curse",
		"image": "1218727003_1904559271_2105981447.jpg",
		"video": "https://youtu.be/k2Rwdx1zEvU",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?ghost" }
	},
	{
		"id": 19956,
		"file": "714876179_71994319_1510696114.mp3",
		"producer": "Minor Arth",
		"published": "2021-02-24T06:50:41+00:00",
		"artists": "The Cure / Superorganism",
		"title": "Close To Famous",
		"video": "https://youtu.be/5vS_py_0sB4",
		"image": "1754702449_82155195_1270705720.jpg"
	},
	{
		"id": 19836,
		"file": "232555895_1951216380_819161131.mp3",
		"producer": "Minor Arth",
		"published": "2021-02-15T19:24:33+00:00",
		"artists": "Pink Floyd / Depeche Mode",
		"title": "One Of These Clean Days",
		"image": "1355645944_1124524783_860623310.jpg",
		"video": "https://youtu.be/q5U8O7WZkrM",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?clean" }
	},
	{
		"id": 19519,
		"file": "1832084672_1414488712_1344389259.mp3",
		"producer": "Minor Arth",
		"published": "2021-01-26T22:59:59+00:00",
		"artists": "Joy Division / Philip Glass",
		"title": "Koyaanisqatsi Dawn Fades",
		"image": "799248984_183159057_208220589.jpg"
	},
	{
		"id": 19403,
		"file": "1674492422_1306326625_2003354294.mp3",
		"producer": "Minor Arth",
		"published": "2021-01-18T19:17:02+00:00",
		"artists": "Kraftwerk / Depeche Mode",
		"title": "Halo Robots",
		"image": "1517760380_736358051_722969622.jpg",
		"video": "https://youtu.be/m8zUtJlff_g",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?robots" }
	},
	{
		"id": 19402,
		"file": "1508467_1802455964_2010175909.mp3",
		"producer": "Minor Arth",
		"published": "2021-01-18T19:09:13+00:00",
		"artists": "Kraftwerk / Depeche Mode / The Stranglers",
		"title": "Strange Model",
		"image": "31169987_570877271_795201279.jpg",
		"video": "https://youtu.be/pz83tO_aTyM",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?strange" }
	},
	{
		"id": 19401,
		"file": "1992192372_47439495_278507144.mp3",
		"producer": "Minor Arth",
		"published": "2021-01-18T19:01:56+00:00",
		"artists": "Kraftwerk / Depeche Mode",
		"title": "People Are Numbers",
		"image": "1325777255_834725289_978931676.jpg",
		"video": "https://youtu.be/guY627o9bLU",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?people" }
	},
	{
		"id": 18968,
		"file": "1233089028_1581813939_1010589847.mp3",
		"producer": "Minor Arth",
		"published": "2020-12-13T19:26:42+00:00",
		"artists": "Radiohead / Joy Division / New Order",
		"title": "Lotus Heart and Flower Soul | Radiovision mix",
		"video": "https://youtu.be/kOVrJnd669c",
		"image": "112025063_625343468_466302172.jpg"
	},
	{
		"id": 18641,
		"file": "539992854_1095328202_1685599627.mp3",
		"producer": "Minor Arth",
		"published": "2020-11-24T22:02:30+00:00",
		"artists": "The Cure / Depeche Mode",
		"title": "Burn In My Shoes",
		"image": "668219395_1793510442_1524794310.jpg",
		"video": "https://youtu.be/TFOJ7QWNnqw",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?cure" }
	},
	{
		"id": 18502,
		"file": "1377780244_1302095689_714268990.mp3",
		"producer": "Minor Arth",
		"published": "2020-11-17T04:49:26+00:00",
		"artists": "U2 / Depeche Mode",
		"title": "Do I Feel Loved ?",
		"image": "26727816_283974419_476104589.jpg",
		"links": { "DM vol. 3": SITE_URL + "/dmvolume3?U2" }
	},
	{
		"id": 18311,
		"file": "1036391139_1726185446_1785178290.mp3",
		"producer": "Minor Arth",
		"published": "2020-10-30T03:34:31+00:00",
		"artists": "The Rolling Stones / Depeche Mode",
		"title": "Gimme Disease",
		"image": "1601254446_1897991313_212754089.jpg",
		"video": "https://youtu.be/ESx-DHaT7hY",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume1?gimme" }
	},
	{
		"id": 18124,
		"file": "327004920_1108003792_1817607154.mp3",
		"producer": "Minor Arth",
		"published": "2020-10-16T18:25:05+00:00",
		"artists": "Depeche Mode / Curses",
		"title": "Surrender Celebration",
		"image": "538570564_1250100579_1044768237.jpg",
		"video": "https://youtu.be/AHcUZkA1zsE",
		"links": { "DM vol. 1": SITE_URL + "/dmvolume1?curses", "Mash Celebration": SITE_URL + "/dmmashcelebration" }
	},
	{
		"id": 18059,
		"file": "34747308_1944492979_271738510.mp3",
		"producer": "Minor Arth",
		"published": "2020-10-13T00:34:05+00:00",
		"artists": "U2 / Depeche Mode",
		"title": "Lemon In My Eyes",
		"image": "1702650488_1814906009_851725403.jpg",
		"video": "https://youtu.be/W8N-BNBRn00",
		"links": { "DM vol. 2": SITE_URL + "/dmvolume2?U2" }
	},
	{
		"id": 18058,
		"file": "594846112_2103974427_659376619.mp3",
		"producer": "Minor Arth",
		"published": "2020-10-13T00:21:59+00:00",
		"artists": "Lana Del Rey / Bob Moses",
		"title": "Tearing Up Blue Jeans",
		"video": "https://youtu.be/oHFGZXxy-JA",
		"image": "1083971073_1540402542_2056687936.jpg"
	},
	{
		"id": 18056,
		"file": "440126202_751243427_188274085.mp3",
		"producer": "Minor Arth",
		"published": "2020-10-12T22:25:18+00:00",
		"artists": "U2 / David Bowie",
		"title": "With Or Without Heroes",
		"video": "https://youtu.be/4llzRpcHFE0",
		"image": "693927699_560582344_1020182788.jpg"
	}
];

const PLAYER_IMAGE = IMAGE_PATH + items[0].image;

items.forEach(i => i.year = getYear(i));
var years = distinct(items, "year");
loadPlaylist();
makePlaylistLink("all",  () => setPlaylist("all")); 
makeFilters("year");
playlistLinks.append(document.createElement("br"));
makeFilters("artists");

if(isEmpty(window.startItem) || String.includes(window.startItem, "="))
{
	var filterField = substringBefore(window.startItem, "=") || "year";
	var filterValue = substringAfter(window.startItem, "=") || years[years.length - 1];
	filterPlaylist(filterValue, filterField);
	playFile(0, true);
}