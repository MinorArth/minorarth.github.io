const metas = Array.from(document.getElementsByTagName('meta'));
var meta = {};
const audioPlayer = document.querySelector("audio#audioPlayer");
const hiddenPlayer = document.querySelector("audio#hiddenPlayer");
var playlistLinks = document.querySelector("#playlist-links");
var playlists = document.querySelectorAll("p.playlist-text");
var playlist = document.querySelector("p.playlist-text");
var playlistName = "all";
var imageList = document.querySelector("p.images");
var trackList = document.querySelector("p.tracks");
const playerImage = document.querySelector(".player-image");
const playerLabel = document.querySelector(".player-label");
const linkContainers = document.querySelectorAll(".links");
const logoLinks = document.querySelectorAll("a.logo");
const logoImages = document.querySelectorAll(".logo img");
const repeater = document.querySelector("div.repeater");
const albumTitle = document.querySelector(".album-title");
const albumDescription = document.querySelector(".album-description");
const albumLinks = document.querySelectorAll(".album-link");
const totalDuration = document.querySelector(".total-duration");
const viewMode = document.querySelector("select#view-mode");
const categoryTemplate = document.querySelector(".category-template");
const icons = document.querySelectorAll("img.icon");
const DL_MESSAGE = "Download Album";
var ICON_PATH = "../img/";

var template;
var currentItem = preloadItem = null;
var currentItemElement = null;
var currentItemIndex = preloadItemIndex = null;
var allPlaylists = {};
var producers = [];
var items = [];
var startItem = null;
//window.onresize = () => albumTitle.innerText = innerWidth + " px / ";
//onresize();

const isEmpty = arr => !arr || !arr.length;
const isNotEmpty = arr => arr && arr.length;
const isNumber = v => typeof v == 'number';
const isString = v => typeof v == 'string';
const isFunction = v => typeof v == 'function';
const isUrl = s => s && s.includes && s.includes("://");
const useRemoteAudioFiles = () =>  isUrl(AUDIO_PATH);
const useLocalAudioFiles  = () => !isUrl(AUDIO_PATH);
const isObject = o => o && typeof(o) == 'object' && !Array.isArray(o);
const getQueryString = () => substringBefore( substringAfter(document.location.href, "?"), "#");
const getHash = () => substringAfter(document.location.hash, "#");
const getFieldValue = (obj, field) => isFunction(field) ? field(obj) : isNotEmpty(field) ? obj[field] : obj;
const getYear = i => i.published?.substring(0,4);

String.equals   = (a,b) => (a ?? "").toString().toLowerCase() == (b ?? "").toString().toLowerCase();
String.includes = (a,b) => (a ?? "").toString().toLowerCase().includes((b ?? "").toString().toLowerCase());

function loadPlaylist()
{
	albumTitle.innerText = ALBUM_ARTIST ? ALBUM_ARTIST + " - " + ALBUM_TITLE : ALBUM_TITLE;
	albumDescription.innerHTML = ALBUM_DESCRIPTION;
	albumLinks.forEach(a => a.href = ALBUM_LINK);
	displayIcons();
	
	if(!LOGO_IMAGE)
		logoLinks.forEach(l => l.remove())
	else {
		logoImages.forEach(i => setImage(i, LOGO_IMAGE));
		if(LOGO_TITLE) logoLinks.forEach(l => l.title = LOGO_TITLE);
		logoLinks.forEach(l => l.href = LOGO_LINK);
	}
	
	displayLinks(linkContainers);
	
	// Audio has ended when this function is executed
	audioPlayer?.addEventListener('ended', playNext, false);
	
	audioPlayer?.addEventListener('loadedmetadata', () => {
		if(currentItem.duration) return;
	
		currentItem.duration = audioPlayer.duration;
	
		if(currentItem.duration && currentItemElement && currentItemElement.querySelector(".duration"))	
			currentItemElement.querySelector(".duration").innerHTML = formatTime(currentItem.duration);
			
		console.log("audioPlayer loadedmetadata", currentItem.n, currentItem.duration);
	});
	
	hiddenPlayer?.addEventListener('loadedmetadata', () => {
		if(!preloadItem) return;
		preloadItem.duration = hiddenPlayer.duration;	
		console.log("hiddenPlayer loadedmetadata", preloadItem.n, preloadItem.duration);
		if(preloadItemIndex < items.length)	preloadFile(items[preloadItemIndex++]);
		else refreshList();
	});

	if(isObject(items))
	{
		allPlaylists.all = [];
		for(var key in items) {
			allPlaylists[key] = items[key];
			items[key].forEach(makeLocalPlaylistItem);
			allPlaylists.all.push({ type: "category", title: key });
			allPlaylists.all = allPlaylists.all.concat(items[key]);
		}
		allPlaylists.stream = allPlaylists.all.filter(i => i.file);
	}
	else if(items.length)
	{
		items.forEach(makeLocalPlaylistItem);
		allPlaylists.all = items;
		refreshList();
	}
	else {
		var pl = Array.from(playlists).map(makePlaylist);

		if(pl.length > 1) {
			allPlaylists.all = [].concat(...pl);
			allPlaylists.all.id = "all";
			allPlaylists.all.title = "All";
		}

		pl.forEach((p, i) => allPlaylists[p.title || p.id] = p);
	}

	if(isEmpty(producers)) {
		producers = allPlaylists.all.map(i => i.producer && i.producer.split(/\/|&/).map(i => i && i.trim()) ); //.filter(p => p && !p.includes("&")).sort();
		var prod = [];
		producers.forEach(p => p && (prod = prod.concat(...p)));
		producers = Array.from(new Set(prod)); //.sort();
	}

	if(producers.length > 1)
		producers.forEach(p => { 
			allPlaylists[p] = allPlaylists.all.filter(i => (i.producer || "").includes(p));
			allPlaylists[p].title = p;
		});

	var plLinks = Object.keys(allPlaylists);
	if(plLinks.length > 1)
		plLinks.forEach( v => makePlaylistLink(v,  () => setPlaylist(v) ));

	setPlaylist();
	if(playerImage) {
		setImage(playerImage, PLAYER_IMAGE);
		playerImage.onclick = togglePlay;
	}

	window.startItem = decodeURI(getQueryString() || getHash()).trim().toLowerCase();
	if(startItem) {
		var item = items?.find(i => i.n == startItem || String.includes(i.songTitle || i.title, startItem) || String.includes(i.artists, startItem));
		if(item) playFile(item, true);
		refreshList();
	}
}

function getMeta(key)
{
	if(!meta) meta = {};
	metas.forEach(m => { if(m.attributes.length > 1) meta[m.attributes[0].value.replace(/[-:]/g,"_") ] = m.attributes[1].value });
	return key ? meta[key] || "" : meta;
}

function setImage(img, src) {
	if(!img || !src) return;
	return img.src = (isUrl(src) || src.includes("/")) ? src : IMAGE_PATH + src;
}

function setPlaylist(index) {
	// console.log("setPlaylist", index);
	if(!index) index = 0;
	if(isNumber(index)) index = Object.keys(allPlaylists)[index];
	if(!index) index = "all";
	playlistName = index;

	if(playerImage && PLAYER_IMAGE) {
		playerImage.style.display = "inline";
		setImage(playerImage, PLAYER_IMAGE);
		hideBrokenImage(playerImage);
	}

	if(playlists && playlists.length)
		playlist = playlists[index];

	items = allPlaylists[index];
	refreshList();
	return items;
}

function makeFilters(field)
{
	var counts = countBySplit(items, field);
	var keys = Object.keys(counts).filter(k => counts[k] > 1).sort(); // (a,b) => counts[b] > counts[a] ? 1 : counts[b] < counts[a] ? -1 : 0);
	if(keys.length == 1) return;

	if(!window.filters) filters = {};
	filters[field] = keys;

	keys.forEach(k => {
		let linkText = `${k} (${counts[k]})`;
		makePlaylistLink(linkText, evt => filterPlaylist(k, field, evt.target) );
	});
}

function filterPlaylist(value, field, element) {
	removeClass(window.selectedFilter, "active");
	addClass(element, "active");
	if(element) window.selectedFilter = element;

	items = allPlaylists.all?.filter(i => {
		var v = getFieldValue(i, field);
		return String.includes(v, value);
	});
	refreshList();
}

function makePlaylist(playlist) {
	var items = playlist? playlist.innerText.trim().split("\n\n") : [];
	if(items.length == 1) items = playlist.innerText.trim().split("\n");
	items = items.filter(l => l && l.length);
	items = items.map(makePlaylistItem);
	if(playlist.id) items.id = playlist.id;

	if(playlist.title) {
		items.title = playlist.title;
		items.unshift({ type: "category", title: playlist.title });
	}
	return items;
}

function hideBrokenImages() {
	document.querySelectorAll("img.artwork").forEach(hideBrokenImage);
}

function hideBrokenImage(img) {
	img.onerror = () => {
		img.onerror = () => img.style.display = "none";
		if(PLAYER_IMAGE)
			setImage(img, PLAYER_IMAGE);
	}
}

function addClass(el, cls) {
	if(el?.classList)
		el.classList.add(cls);
}

function removeClass(el, cls) {
	if(el?.classList)
		el.classList.remove(cls);
}

function shuffle() {
	items = items.filter(i => i.file);
	items.sort(i => Math.random() - .5);
	refreshList();
	return items;
}

function reverse() {
	items = items.slice().sort(i => -1);
	refreshList();
	return items;
}

function reorder() {
	return setPlaylist(playlistName);
}

function distinctSplit(arr, field) 
{
		var values = arr.map(i => getFieldValue(i, field)?.split(/\/|&/).map(i => i && i.trim()) ); //.filter(p => p && !p.includes("&")).sort();
		var result = [];
		values.forEach(p => p && (result = result.concat(...p)));
		return distinct(result);
}

function distinct(arr, field)
{
	if(isEmpty(arr)) return [];
	var values = arr.filter(i => getFieldValue(i, field)).map(i => getFieldValue(i, field));
	var obj = {};
	values.forEach(v => obj[v] = v);
	return Object.keys(obj);
}

function countBySplit(arr, field) 
{
		var values = arr.map(i => getFieldValue(i, field)?.split(/\/|&/).map(i => i && i.trim()) ); //.filter(p => p && !p.includes("&")).sort();
		var result = [];
		values.forEach(p => p && (result = result.concat(...p)));
		return countBy(result);
}

function countBy(arr, field)
{
	if(isEmpty(arr)) return [];
	var values = arr.filter(i => getFieldValue(i, field)).map(i => getFieldValue(i, field));
	var obj = {};
	values.forEach(v => obj[v] = obj[v] ? obj[v] + 1 : 1);
	return obj;
}

function plural(nb, word, pluralWord, none)
{
	if(nb===true && pluralWord) return pluralWord;
	if(nb===true)  return word + "s";
	if(nb===false) return word;
	if(!nb) return none || "";
	
	if(nb > 1 && pluralWord)
		word = pluralWord;
	else if(nb > 1 && word[word.length-1] != "s") 
		word += "s";

	return nb + " " + word;
}

function substringBefore(s, sub, last, stringOrEmpty, include, ignoreCase)
{
	if(!s) return s;

	var lstr = s;
	var lsub = sub;
	if(ignoreCase) {
		lstr = lstr.toLowerCase();
		lsub = lsub.toLowerCase();
	}

	var pos = last ? lstr.lastIndexOf(lsub) : lstr.indexOf(lsub);
	if(pos < 0)
		return stringOrEmpty ? "" : s;

	if(include)
		pos += sub.length;
	return s.substring(0, pos);
}

function substringAfter(s, sub, last, stringOrEmpty, include, ignoreCase)
{
	if(!s) return s;

	var lstr = s;
	var lsub = sub;
	if(ignoreCase) {
		lstr = lstr.toLowerCase();
		lsub = lsub.toLowerCase();
	}

	var pos = last ? lstr.lastIndexOf(lsub) : lstr.indexOf(lsub);
	if(pos < 0)
		return stringOrEmpty ? s : "";

	if(!include)
		pos += sub.length;

	return s.substring(pos);
}

function displayIcons()
{
	if(isNotEmpty(icons) && isNotEmpty(window.ICON_PATH))
		icons.forEach(i  => i.src = ICON_PATH + substringAfter(i.src, "/", true, true));	
}

function displayLinks(containers)
{
	var linkTemplate = document.querySelector("a.link-template");
	if(links && containers && containers.length)
		containers.forEach( container => { 
			for(var key in links) {
				var link = cloneTemplate(linkTemplate, container);
				link.innerText = key;
				link.href = links[key];
			}
		});
}

function makePlaylistLink(pl, click) {
	if(!pl) return;
	var linkTemplate = document.querySelector("a.play-link-template");
	var link = cloneTemplate(linkTemplate, playlistLinks);
	link.innerText = pl;
	if(click)
		link.onclick = click;
}

function refreshList() {
	repeater.innerHTML = "";
	template = document.querySelector("div." + viewMode.value);
	items.forEach(displayPlaylistItem);
	totalDuration.innerText = plural(items?.filter(i => i.file).length, " Track");
	if(totalDuration) {
		var total = getTotalDuration(items);
		totalDuration.innerText += total ?  " | " + formatTime(total) : "";
	}
}

function makeLocalPlaylistItem(item, i) {
	item.n = i + 1;
	if(!item.image && item.localFile)
		item.image = item.localFile + IMAGE_TYPE;

	if(useLocalAudioFiles() && item.localFile)
		item.file  = item.localFile + AUDIO_TYPE;
	else if(useRemoteAudioFiles() && !item.file && !item.type && !item.url && ALBUM_LINK) {
		item.links = item.links || {};
		item.links[DL_MESSAGE] = ALBUM_LINK;
	}

	if(!item.title && !item.songTitle)
		parseTitle(item.localFile, item);

}

function makePlaylistItem(item, i) {
	var lines = item.split("\n").filter(l => l && l.length);
	var item = {};
	item.n = i + 1;
	item.title = lines.shift().trim();
	item.image = item.title + IMAGE_TYPE;
	item.file = item.title + AUDIO_TYPE;
	item.sources = lines;

	var n = Number(substringBefore(item.title, " - "));
	if(n && !isNaN(n)) {
		item.n = n;
		item.title = substringAfter(item.title, " - ");
	}

	var parts = item.title.split(" - ");
	item.songTitle = parts.pop() || "";
	item.songTitle = item.songTitle.replace(" -- ", " | ");
	if(!ALBUM_ARTIST) item.producer = parts.shift();
	item.artists = parts.join(" / ");

	if(!item.artists && item.songTitle.includes("(")) {
		item.artists = substringAfter(item.songTitle, "(", true);
		item.artists = substringBefore(item.artists, ")", true);
	}

	return item;
}

function parseTitle(title, item)
{
	if(!title) return item;

	var n = Number(substringBefore(title, " - "));
	if(n && !isNaN(n)) {
		item.n = n;
		title = substringAfter(title, " - ");
	}
	
	if(!item.title) item.title = title;

	var parts = title.split(" - ");
	item.title = parts.pop() || "";
	item.title = item.title.replace(" -- ", " | ");
	if(!ALBUM_ARTIST) item.producer = parts.shift();
	item.artists = parts.join(" / ");

	if(!item.artists && item.title.includes("(")) {
		item.artists = substringAfter(item.title, "(", true);
		item.artists = substringBefore(item.artists, ")", true);
		item.title = substringBefore(item.title, "(", true);
	}

	return item;
}

function displayPlaylistItem(item, i) {
	//if(!item.n) item.n = i + 1;

	el = cloneTemplate(item.type == "category" ? categoryTemplate : template, repeater);
	if(el.querySelector(".number"))
		el.querySelector(".number").innerHTML = item.n;
	if(window.audioPlayer)
		el.onclick = () => playFile(i);

	var title = el.querySelector(".title");
	var separator = viewMode.value == "playlist-template0" ? "  -  " : "\n";
	if(item.producer == ALBUM_ARTIST) item.producer = "";
	var itemTitle = [ item.artists, item.songTitle || item.title, item.producer ].filter(s => s).join(separator);
	if(title) title.innerHTML = itemTitle;

	var description = el.querySelector(".description");
	var itemDescription = [ item.description, (item.release || "") + " | " + (item.nbTracks ? item.nbTracks + " tracks" : "") ].filter(s => s).join(separator);
	if(description) description.innerHTML = itemDescription;

	var link = el.querySelectorAll("a.url");
	link.forEach(l => {
		if(item.url) l.href = item.url;
		l.id = item.title?.toLowerCase().replace(" ", "-");
	});

	var img = el.querySelector("img.artwork");
	if(img && item.image) {
		hideBrokenImage(img);
		img.title = itemTitle;
		setImage(img, item.image);
	}

	//highlight current item
	if(item == currentItem) {
		el.classList.add("active");
		currentItemIndex = items.indexOf(currentItem);
		currentItemElement = repeater.childNodes[currentItemIndex];
	}
	else if(!item.file)
		el.classList.add("inactive");

	if(item.duration && el.querySelector(".duration"))
		el.querySelector(".duration").innerHTML = formatTime(item.duration);
	if(item.sources)
		item.sources.forEach( (s, j) => isUrl(s) && (item.video = s) );

	if(item.sources && el.querySelector(".sources"))
		item.sources.forEach( (s, j) => el.querySelector(".sources").innerHTML += isUrl(s)? "" : (j ? "\n+ " : "= ") + s );

	if(title && item.video)
		title.innerHTML += `\n<a onclick="stopPropagation(event)" target="video" href="${item.video}">VIDEO</a>`;

	if(title && item.links) {
		var html = "";
		for(var key in item.links) {
			var target = isUrl(item.links[key]) ? "video" : "";
			html += `<a onclick="stopPropagation(event)" target="${target}" href="${item.links[key]}">${key}</a> `;
		}
		title.innerHTML+= "\n" + html;
	}

	var trackLink = el.querySelector("a.remix-audio");
	if(trackLink && item.id)
		trackLink.href = TRACK_LINK_PATH + item.id;
	else if(trackLink)
		trackLink.remove();
}

function formatTime(duration)
{
	duration = Math.round(duration); 
	var hour = Math.floor(duration / 3600);
	var min = Math.floor(duration / 60) % 60;
	if(hour > 0 && min < 10) min = "0" + min;
	var sec = duration % 60;
	if(sec < 10) sec = "0" + sec;
	return hour > 0 ?  hour + ":" + min + ":" + sec : min + ":" + sec;
}

function cloneTemplate(node, parent)
{
	var clone = node.cloneNode();
	clone.innerHTML = node.innerHTML;
	if(parent) parent.append(clone);
	return clone;
}

function togglePlay()
{
	if(!currentItem) playNext();
	else if(audioPlayer.paused) audioPlayer.play()
	else audioPlayer.pause();
}

function playFile(item, manual)
{
	if(typeof item == "number") {
		currentItemIndex = item;
		item = items[item];
	}
	if(!item) return;
	if(!item.file) return playNext();

	currentItem = item;
	playerImage.style.display = "inline";
	setImage(playerImage, item.image);
	var producer = item.author || item.producer;
	if(producer == ALBUM_ARTIST) producer = "";
	playerLabel.innerText = playerImage.title = [item.artists,  item.songTitle || item.title, producer].filter(s => s).join("\n");

	if(isUrl(item.file) || item.file.includes("/"))
		audioPlayer.src = item.file;
	else {
		var subdir = playlist ? playlist.dataset.path || playlist.getAttribute("path") : item.subdir || "";
		subdir = subdir ? subdir = subdir + "/" : "";
		audioPlayer.src = AUDIO_PATH + subdir + item.file;
	}

	audioPlayer.controls = true;
	if(!manual)
		audioPlayer.play();

	//highlight current playlist item
	if(currentItemElement)
		currentItemElement.classList.remove("active");
	currentItemElement = repeater.childNodes[currentItemIndex];
	if(currentItemElement)
		currentItemElement.classList.add("active");
	if(item.duration && currentItemElement.querySelector(".duration"))	currentItemElement.querySelector(".duration").innerHTML = formatTime(item.duration);
	return currentItem;
}

function playNext() {
	if(currentItemIndex === null) currentItemIndex = -1;
	return playFile(++currentItemIndex % items.length || 0);
}

function playPrevious() {
	if(currentItemIndex === null) currentItemIndex = 0;
	var previousIndex = (--currentItemIndex + items.length) % items.length || 0;
	return playFile(previousIndex);
}

//load audio file metadata without playing
function preloadFile(item)
{
	if(!item) return refreshList();
	if(!item.file) return preloadFile(items[preloadItemIndex++]);

	preloadItem = item;
	var subdir = playlist ? playlist.dataset.path || playlist.getAttribute("path") : item.subdir || "";
	subdir = subdir ? subdir = subdir + "/" : "";
	hiddenPlayer.src = AUDIO_PATH + subdir + item.file;
}

function loadDurations()
{
	preloadItemIndex = 0;
	preloadFile(items[preloadItemIndex]);
}

function getTotalDuration(items)
{
	return items.reduce( (a,i) => a += i.duration || 0, 0);
}

function stopPropagation(event) {
	event.stopPropagation();
}

function playlistToText(num) {
	var format = num ? (i => (i.n < 10 ? " " : "") + i.n + ". " + i.file) : i => i.file ;
	return items.map(format).join("\n").replace(/\.mp3/g, "");
}

function m3uPlaylist()
{
	return "#EXTM3U\n" + items.map(i => i.file).join("\n");
}

function fetchJsonData(url, variable, funct) {
	fetch(url)
	.then(response => {
		if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
		return response.json();
	})
	.then(data => {
		console.log(data);
		if(variable) window[variable] = data;
		if(funct) funct(data);
	})
	.catch(error => console.error('Failed to fetch data:', error)); 
}
