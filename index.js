const LOGO_IMAGE = "./img/mam_white.png";
const LOGO_TITLE = "Minor Arth";
const LOGO_LINK = ".";

const ALBUM_TITLE =  getMeta("og_title");
const ALBUM_DESCRIPTION = getMeta("og_description");
const ALBUM_LINK = "https://minorarth.github.io/";

const ALBUM_ARTIST = "";
const TRACK_LINK_PATH = "https://remix.audio/track/";
const AUDIO_PATH = "https://remix.audio/uploads/tracks/";
const IMAGE_PATH = "https://remix.audio/uploads/media/";
const AUDIO_TYPE = ".mp3";
const IMAGE_TYPE = ".jpg";

var links = {
	"Latest": "latest",
	"remix.audio": "https://remix.audio/profile/minorarth",
	"YouTube": "https://www.youtube.com/@MinorArth",
	"Facebook": "https://www.facebook.com/MinorArthMashup"
};

var items = [
	{ 
		type: "category",
		title: "Latest",
		url: "./latest",
	},
	{
		url: "./dmvolume3",
		title: "Playing Exciting Sounds",
		artists: "Depeche Mode",
		description: "Depeche Mode mashups volume 3",
		producer: "Minor Arth",
		image: "./dmvolume3/artwork/dmmashups-volume3.jpg",
		release: "December 2026",
		nbTracks: 26
	},
	{ 
		title: "Latest Mashups",
		url: "./latest",
		description: "+ by year",
		producer: "Minor Arth",
		image: "1776097760_1594834380_1481839478.jpg",
	},
	{
		url: "./mashmaker4",
		title: "The Mashmaker, volume 4",
		description: "Best of 2024 - 2026",
		image: "./mashmaker4/Mashmaker4.jpg",
		producer: "Minor Arth",
		release: "July 2026",
		nbTracks: 20
	},
	{
		url: "./skibilibop",
		title: "Anniversaire SKiBiLiBoP",
		producer: "Boot Of The Day",
		image: "1170299058_655743859_1059535128.jpg",
		release: "October 2026",
		nbTracks: 8
	},
	{
		url: "./bowie",
		title: "Bowie mashups",
		artists: "David Bowie",
		producer: "Minor Arth",
		image: "230173176_1964376101_931889302.jpg",
		release: "January 2026",
		nbTracks: 11
	},
	{ 
		type: "category",
		title: "Collaborative Albums" 
	},
	{
		url: "./ah2026",
		title: "AudioBoots Halloween 2026",
		description: "28 new Halloween mashups!",
		producer: "AudioBoots",
		// image: "https://audioboots.org/Albums/AH2026/social/AH2026%20coming%20October%2013%20-%20square%201080x1080.jpg",
		release: "October 2026",
		nbTracks: 28
	},
	{
		url: "./sb2026",
		title: "Summer Booty 2026",
		description: "The Eternal Summer Mashup Compilation | 20th edition",
		producer: "AudioBoots",
		// image: "https://audioboots.org/Albums/SB2026/assets/album_cover.jpg",
		release: "June 2026",
		nbTracks: 58
	},
	{
		url: "./m2mtv",
		title: "Mashing Too Much TV",
		description: "The Movie and TV soundtrack compilation",
		producer: "AudioBoots",
		image: "./m2mtv/MashingTooMuchTV.jpg",
		release: "March 2026",
		nbTracks: 35
	},
	{
		url: "./demondetournement",
		artists: "Gorillaz",
		title: "Demon Détournement",
		description: "Demon Days | The 20th Anniversary Mashup Album",
		producer: "Steff St. Moore / Minor Arth / DoM",
		image: "./demondetournement/artwork/DemonDetournement.jpg",
		release: "April 2025",
		nbTracks: 27
	},
	{
		url: "./ah2025",
		title: "AudioBoots Halloween 2025",
		description: "41 new Halloween mashups!",
		producer: "AudioBoots",
		image: "https://i.postimg.cc/kgwYBwwv/audioboots-halloween-2025-front.jpg",
		release: "October 2025",
		nbTracks: 41
	},
	{
		url: "m2kyto2",
		title: "Mashups To Knock Your Teeth Out! The Sequel",
		description: "The raw energy of punk rock, the gritty vibes of grunge, and the powerful riffs of metal in 43 brand-new tracks by 10 producers",
		producer: "AudioBoots",
		// image: "https://audioboots.org/Albums/M2KYTO2/assets/album_cover.jpg",
		release: "March 2025",
		nbTracks: 43
	},
	{
		url: "./acoustic-unplugged",
		title: "AudioBoots Acoustic Unplugged",
		description: "25 acoustic / unplugged mashups by 9 producers",
		producer: "AudioBoots",
		image: "./acoustic-unplugged/assets/AudioBootsUnplugged.jpg",
		release: "June 2023",
		nbTracks: 25
	},
	{ 
		type: "category",
		title: "Solo Albums",
		url: "./mashmaker4",
	},
	{
		url: "./mashmaker3",
		title: "The Mashmaker, volume 3",
		description: "Best of 2023 - 2024",
		image: "./mashmaker3/Mashmaker3.jpg",
		producer: "Minor Arth",
		release: "December 2024",
		nbTracks: 18
	},
	{
		url: "./mashmaker2",
		title: "The Mashmaker, volume 2",
		description: "Best of 2022 - 2023",
		image: "./mashmaker2/Mashmaker2.jpg",
		producer: "Minor Arth",
		release: "January 2024",
		nbTracks: 18
	},
	{
		url: "./mashmaker1",
		title: "The Mashmaker, volume 1",
		description: "Best of 2019 - 2022",
		image: "./mashmaker1/Mashmaker1.jpg",
		producer: "Minor Arth",
		release: "April 2023",
		nbTracks: 16
	},
	{ 
		type: "category",
		title: "Depeche Mode"
	},
	{
		url: "./dmmashcelebration",
		title: "Mash Celebration",
		artists: "Depeche Mode",
		description: "Black Celebration | 40th anniversary mashup album",
		producer: "Minor Arth",
		image: "./dmmashcelebration/artwork/MashCelebration.jpg",
		release: "March 2026",
		nbTracks: 14
	},
	{
		url: "./dmvolume2",
		title: "Ultra Faith And Violation",
		artists: "Depeche Mode",
		description: "Depeche Mode mashups volume 2",
		producer: "Minor Arth",
		image: "./dmvolume2/artwork/dmmashups-volume2.jpg",
		release: "November 2025",
		nbTracks: 24
	},
	{
		url: "./dmvolume1",
		title: "Some Great Music For The Mashes",
		artists: "Depeche Mode",
		description: "Depeche Mode mashups volume 1",
		producer: "Minor Arth",
		image: "./dmvolume1/dmmashups-volume1.jpg",
		release: "June 2024",
		nbTracks: 22
	},
	{
		url: "./kraftmode",
		title: "Kraft Mode EP",
		artists: "Kraftwerk / Depeche Mode",
		producer: "Minor Arth",
		image: "31169987_570877271_795201279.jpg",
		release: "April 2024",
		nbTracks: 4
	},
	{
		url: "./kavinskymode",
		title: "Kavinsky Mode EP",
		artists: "Kavinsky / Depeche Mode",
		producer: "Minor Arth / Instamatic",
		image: "640919013_785528246_1950469825.jpg",
		release: "November 2023",
		nbTracks: 4
	},
	{
		type: "category",
		title: "Friends' Albums" 
	},
	{
		url: "./ziggystardub",
		producer: "DoM",
		artists: "David Bowie / Easy Star All-Stars",
		title: "The Rise And Fall Of Ziggy Stardub",
		description: "Ziggy Stardust | Reggae versions",
		image: "./ziggystardub/ZiggyStardub.jpg",
		release: "April 2023",
		nbTracks: 12
	}
];

loadPlaylist();
