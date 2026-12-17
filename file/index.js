const { handleError } = require('../utils/handleError');
const axios = require('axios');

const DEFAULT_BASE_URL = 'https://api.mzrdev.com';
const WEBSITE = 'https://mzrdev.com';
const API_VERSION = 'v1';

const FUN_TYPES = [
    'wasted', 'rip', 'jail', 'wanted', 'trash', 'del', 'delete', 'gay',
    'beautiful', 'affect', 'bnw', 'bolsonaro', 'circle', 'comunism',
    'dither', 'facepalm', 'invert', 'pixelate', 'sepia', 'triggered',
    'blur', 'brightness', 'color', 'colorfy', 'rotate', 'threshold',
    'batslap', 'kiss', 'spank', 'fuse'
];

const TWO_IMAGE_FUN_TYPES = ['batslap', 'kiss', 'spank', 'fuse'];

const NEWS_CATEGORIES = [
    'son-dakika', 'ekonomi', 'guncel', 'dunya', 'spor', 'politika',
    'magazin', 'teknoloji', 'saglik', 'otomobil', 'kultur-sanat'
];

class Api {
    /**
     * @param {string} apiKey
     * @param {{ timeout?: number, baseURL?: string, concurrency?: number }} [options]
     */
    constructor(apiKey, options = {}) {
        if (!apiKey || typeof apiKey !== 'string') throw new Error(`[MZR API] This error occurs when the 'apiKey' constructor is left empty. Need help? Go to ${WEBSITE} and read what is written.`);

        this.apiKey = apiKey;
        this.baseURL = (options.baseURL || DEFAULT_BASE_URL).replace(/\/+$/, '');
        this.concurrency = Number.isInteger(options.concurrency) && options.concurrency > 0 ? options.concurrency : 5;
        this.client = axios.create({
            baseURL: `${this.baseURL}/${API_VERSION}`,
            timeout: typeof options.timeout === 'number' ? options.timeout : 15000,
            headers: {
                'content-type': 'application/json',
                'Authorization': this.apiKey
            }
        });
    }

    async _request(method, endpoint, config = {}) {
        try {
            const response = await this.client.request({
                method,
                url: endpoint,
                ...config
            });

            if (config.responseType === 'arraybuffer') {
                if (response?.data) return response.data;

                handleError(response?.data);
            };

            if (response?.data?.success) return response.data.data;

            handleError(response?.data);
        } catch (e) {
            if (e?.response?.data && typeof e.response.data === 'object' && !Buffer.isBuffer(e.response.data)) handleError(e.response.data);

            throw e instanceof Error ? e : new Error(String(e));
        }
    }

    async altin() {
        return this._request('get', '/altin');
    }

    async crypto(coins = ['BTC', 'ETH'], currencies = ['USD', 'TRY', 'EUR', 'GBP']) {
        if (coins && !Array.isArray(coins)) throw new Error(`[MZR API - CRYPTO] The 'coins' field is required to be an array, but the provided value is not an array. Need help? Go to ${WEBSITE} and read what is written.`);
        if (currencies && !Array.isArray(currencies)) throw new Error(`[MZR API - CRYPTO] The 'currencies' field is required to be an array, but the provided value is not an array. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/crypto', { params: { coins, currencies } });
    }

    async depremler(limit = 1) {
        if (parseInt(limit, 10) > 500) throw new Error(`[MZR API - DEPREMLER] The 'limit' field must be a number and this number must not be greater than 500. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/depremler', { params: { limit } });
    }

    async doviz() {
        return this._request('get', '/doviz');
    }

    async fun(type, image, options = {}) {
        if (!type || typeof type !== 'string' || !FUN_TYPES.includes(type)) throw new Error(`[MZR API - FUN] You must choose a type! For example you can choose 'wasted', 'jail'. Need help? Go to ${WEBSITE} and read what is written.`);
        if (type !== 'color' && (!image || typeof image !== 'string')) throw new Error(`[MZR API - FUN] The 'image' parameter is missing. Please provide a valid image URL in the 'image' parameter. Need help? Go to ${WEBSITE} and read what is written.`);
        if (TWO_IMAGE_FUN_TYPES.includes(type) && (!options?.image2 || typeof options.image2 !== 'string')) throw new Error(`[MZR API - FUN] The 'options.image2' parameter is required for type '${type}'. Need help? Go to ${WEBSITE} and read what is written.`);

        const params = { type, ...options };
        if (image) params.image = image;

        return this._request('get', '/fun', {
            params,
            responseType: 'arraybuffer'
        });
    }

    async haberler(kategori = 'dunya', limit = 1) {
        if (!NEWS_CATEGORIES.includes(kategori)) throw new Error(`[MZR API - HABERLER] You must choose a category! For example you can choose 'son-dakika', 'magazin' and 'dunya'. Need help? Go to ${WEBSITE} and read what is written.`);
        if (parseInt(limit, 10) > 20) throw new Error(`[MZR API - HABERLER] The 'limit' field must be a number and this number must not be greater than 20. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/haberler', { params: { kategori, limit } });
    }

    async minecraftServer(ip, port = 25565) {
        if (!ip || typeof ip !== 'string') throw new Error(`[MZR API - MINECRAFT SERVER] The 'ip' parameter is missing. Please type the target minecraft server ip in the 'ip' query parameter. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/minecraftServer', { params: { ip, port } });
    }

    async namazVakitleri(il, ilce) {
        if (!il || typeof il !== 'string') throw new Error(`[MZR API - NAMAZ VAKITLERI] The parameter 'il' is missing. Please type the target province in the 'il' query parameter. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!ilce || typeof ilce !== 'string') ilce = il;

        return this._request('get', '/namazVakitleri', { params: { il, ilce } });
    }

    async steam(game) {
        if (!game || typeof game !== 'string') throw new Error(`[MZR API - STEAM] Need to type a game name in the 'Game' field, but you didn't. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/steam', { params: { game } });
    }

    async translate(message, to, autoCorrect = false) {
        if (!message || typeof message !== 'string') throw new Error(`[MZR API - TRANSLATE] The 'message' parameter is missing. Please provide the text to be translated in the 'message' query parameter. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!to || typeof to !== 'string') throw new Error(`[MZR API - TRANSLATE] The 'to' parameter is missing. Please provide the target language code in the 'to' query parameter. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/translate', { params: { message, to, autoCorrect } });
    }

    async users(id) {
        if (!id || typeof id !== 'string') throw new Error(`[MZR API - USERS] The 'id' parameter is missing. Please enter the discord user ID in the 'id' query parameter. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', `/users/${id}`);
    }

    async wikipedia(search) {
        if (!search || typeof search !== 'string') throw new Error(`[MZR API - WIKIPEDIA] The 'search' parameter is missing. Please type the target wikipedia search content in the 'search' query parameter. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/wikipedia', { params: { search } });
    }

    async proxyCheck(proxies) {
        if (!proxies || !Array.isArray(proxies)) throw new Error(`[MZR API - PROXYCHECK] The 'proxies' field is required to be an array, but the provided value is not an array. Need help? Go to ${WEBSITE} and read what is written.`);

        const CHUNK_SIZE = 50;
        const results = [];

        for (let i = 0; i < proxies.length; i += CHUNK_SIZE) {
            const chunk = proxies.slice(i, i + CHUNK_SIZE);
            const data = await this._request('post', '/proxycheck', {
                data: { proxies: chunk },
                timeout: Math.max(this.client.defaults.timeout || 15000, 45000)
            });

            if (Array.isArray(data)) results.push(...data);
        }

        return results;
    }

    async rateLimitCheck(proxies, url) {
        if (!proxies || !Array.isArray(proxies)) throw new Error(`[MZR API - RATELIMITCHECK] The 'proxies' field is required to be an array, but the provided value is not an array. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!url || typeof url !== 'string' || !url.startsWith('https://')) throw new Error(`[MZR API - RATELIMITCHECK] The parameter 'url' is missing or not valid. Please provide a valid URL starting with 'https://'. Need help? Go to ${WEBSITE} and read what is written.`);

        const rateLimitedProxies = [];
        const notWorkingProxies = [];
        const workingProxies = [];

        for (let i = 0; i < proxies.length; i += this.concurrency) {
            const batch = proxies.slice(i, i + this.concurrency);
            const results = await Promise.allSettled(
                batch.map(async (proxy) => {
                    const response = await this.client.get('/ratelimitcheck', {
                        params: { proxies: [proxy], url }
                    });

                    return { proxy, data: response?.data };
                })
            );

            for (let j = 0; j < results.length; j++) {
                const res = results[j];
                const proxy = batch[j];

                if (res.status === 'fulfilled' && res.value?.data) {
                    const { rateLimited, working } = res.value.data;

                    if (rateLimited) rateLimitedProxies.push(proxy);
                    else if (working) workingProxies.push(proxy);
                    else notWorkingProxies.push(proxy);
                } else {
                    notWorkingProxies.push(proxy);
                };
            }
        }

        return {
            stats: {
                rateLimitedProxies: rateLimitedProxies.length,
                notWorkingProxies: notWorkingProxies.length,
                workingProxies: workingProxies.length
            },
            rateLimitedProxies,
            notWorkingProxies,
            workingProxies
        };
    }

    async weather(city) {
        if (!city || typeof city !== 'string') throw new Error(`[MZR API - WEATHER] The 'city' parameter is missing. Please provide the name of the city. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/weather', { params: { city } });
    }

    async dnsLookup(domain) {
        if (!domain || typeof domain !== 'string') throw new Error(`[MZR API - DNSLOOKUP] The 'domain' parameter is missing. Please provide a domain name. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/dnslookup', { params: { domain } });
    }

    async ipLookup(address) {
        if (!address || typeof address !== 'string') throw new Error(`[MZR API - IPLOOKUP] The 'address' parameter is missing. Please provide an IP address. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/iplookup', { params: { address } });
    }

    async whois(domain) {
        if (!domain || typeof domain !== 'string') throw new Error(`[MZR API - WHOIS] The 'domain' parameter is missing. Please provide a domain name. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/whois', { params: { domain } });
    }

    async ytChannel(id) {
        if (!id || typeof id !== 'string') throw new Error(`[MZR API - YTCHANNEL] The 'id' parameter is missing. Please provide a YouTube channel ID. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/ytchannel', { params: { id } });
    }

    async convertCurrency(from, to, amount) {
        if (!from || typeof from !== 'string') throw new Error(`[MZR API - CONVERTCURRENCY] The 'from' parameter is missing. Please provide the source currency code. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!to || typeof to !== 'string') throw new Error(`[MZR API - CONVERTCURRENCY] The 'to' parameter is missing. Please provide the target currency code. Need help? Go to ${WEBSITE} and read what is written.`);
        if (amount === undefined || amount === null || Number.isNaN(Number(amount))) throw new Error(`[MZR API - CONVERTCURRENCY] The 'amount' parameter is missing or not a valid number. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/convertcurrency', { params: { from, to, amount } });
    }

    async stockPrice(symbol) {
        if (!symbol || typeof symbol !== 'string') throw new Error(`[MZR API - STOCKPRICE] The 'symbol' parameter is missing. Please provide a stock symbol. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/stockprice', { params: { symbol } });
    }

    async calculateSMA(symbol, period) {
        if (!symbol || typeof symbol !== 'string') throw new Error(`[MZR API - CALCULATESMA] The 'symbol' parameter is missing. Please provide a stock symbol. Need help? Go to ${WEBSITE} and read what is written.`);
        if (period === undefined || period === null || Number.isNaN(Number(period))) throw new Error(`[MZR API - CALCULATESMA] The 'period' parameter is missing or not a valid number. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/calculatesma', { params: { symbol, period } });
    }

    async stock(company, currency = 'TRY') {
        if (!company || typeof company !== 'string') throw new Error(`[MZR API - STOCK] The 'company' parameter is missing. Please specify a company name. Need help? Go to ${WEBSITE} and read what is written.`);

        try {
            const response = await this.client.post('/stock', { company, currency });
            if (response?.data?.success === true) return response.data.data;
            if (response?.data && !response.data.error && response.data.success !== false) return response.data;

            handleError(response?.data);
        } catch (e) {
            if (e?.response?.data && typeof e.response.data === 'object') {
                if (e.response.data.error && !e.response.data.errorCode) throw new Error(`[MZR API - STOCK] ${e.response.data.error}`);

                handleError(e.response.data);
            };

            throw e instanceof Error ? e : new Error(String(e));
        }
    }

    async encodeBase64(text) {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - ENCODEBASE64] The 'text' parameter is missing. Please provide text to encode. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/encodebase64', { data: { text } });
    }

    async decodeBase64(encodedText) {
        if (!encodedText || typeof encodedText !== 'string') throw new Error(`[MZR API - DECODEBASE64] The 'encodedText' parameter is missing. Please provide Base64 text to decode. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/decodebase64', { data: { encodedText } });
    }

    async generateUUID() {
        return this._request('get', '/generateuuid');
    }

    async quotesRandom(language) {
        const params = language ? { language } : {};

        return this._request('get', '/quotes/random', { params });
    }

    async quotesAuthor(author, lang = 'tr') {
        if (!author || typeof author !== 'string') throw new Error(`[MZR API - QUOTES] The 'author' parameter is missing. Please provide an author name. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/quotes/author', { params: { author, lang } });
    }

    async quotesCategories() {
        return this._request('get', '/quotes/categories');
    }

    async textSimilarity(text1, text2) {
        if (!text1 || typeof text1 !== 'string') throw new Error(`[MZR API - TEXTSIMILARITY] The 'text1' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!text2 || typeof text2 !== 'string') throw new Error(`[MZR API - TEXTSIMILARITY] The 'text2' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/textsimilarity', { data: { text1, text2 } });
    }

    async languageDetection(text) {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - LANGUAGEDETECTION] The 'text' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/languagedetection', { params: { text } });
    }

    async textSummarization(title, text) {
        if (!title || typeof title !== 'string') throw new Error(`[MZR API - TEXTSUMMARIZATION] The 'title' parameter is missing. Please provide a title for summarization. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - TEXTSUMMARIZATION] The 'text' parameter is missing. Please provide text for summarization. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/textsummarization', { data: { title, text } });
    }

    async githubUser(username) {
        if (!username || typeof username !== 'string') throw new Error(`[MZR API - GITHUB] The 'username' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/github', { params: { username } });
    }

    async npmPackage(packageName) {
        if (!packageName || typeof packageName !== 'string') throw new Error(`[MZR API - NPM] The 'packageName' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/npm', { params: { package: packageName } });
    }

    async ogMeta(url) {
        if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) throw new Error(`[MZR API - OGMETA] The 'url' parameter is missing or invalid (must start with http:// or https://). Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/ogmeta', { params: { url } });
    }

    async sslCheck(domain) {
        if (!domain || typeof domain !== 'string') throw new Error(`[MZR API - SSL] The 'domain' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/ssl', { params: { domain } });
    }

    async hash(text, algorithm = 'sha256') {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - HASH] The 'text' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/hash', { data: { text, algorithm } });
    }

    async generatePassword(options = {}) {
        const params = {};
        if (options.length !== undefined) params.length = options.length;
        if (options.numbers !== undefined) params.numbers = options.numbers;
        if (options.uppercase !== undefined) params.uppercase = options.uppercase;
        if (options.symbols !== undefined) params.symbols = options.symbols;

        return this._request('get', '/password', { params });
    }

    async publicHolidays(year = new Date().getFullYear(), country = 'TR') {
        return this._request('get', '/holidays', { params: { year, country } });
    }

    async jwtDecode(token) {
        if (!token || typeof token !== 'string') throw new Error(`[MZR API - JWTDECODE] The 'token' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/jwtdecode', { data: { token } });
    }

    async httpCheck(url) {
        if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) throw new Error(`[MZR API - HTTPCHECK] The 'url' parameter is missing or invalid (must start with http:// or https://). Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/httpcheck', { params: { url } });
    }

    async redactPII(text) {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - REDACTPII] The 'text' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/redactpii', { data: { text } });
    }

    async pageToMarkdown(url) {
        if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) throw new Error(`[MZR API - MARKDOWN] The 'url' parameter is missing or invalid (must start with http:// or https://). Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/markdown', { params: { url } });
    }

    async textDiff(text1, text2) {
        if (typeof text1 !== 'string' || typeof text2 !== 'string') throw new Error(`[MZR API - DIFF] Both 'text1' and 'text2' string parameters are required. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/diff', { data: { text1, text2 } });
    }

    async jsonFormat(json, indent = 2) {
        if (json === undefined || json === null) throw new Error(`[MZR API - JSONFORMAT] The 'json' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/jsonformat', { data: { json, indent } });
    }

    async myIp() {
        return this._request('get', '/myip');
    }

    async rdapLookup(domain) {
        if (!domain || typeof domain !== 'string') throw new Error(`[MZR API - RDAP] The 'domain' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/rdap', { params: { domain } });
    }

    async qrCode(text, size = 300) {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - QRCODE] The 'text' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/qrcode', {
            params: { text, size },
            responseType: 'arraybuffer'
        });
    }

    async unshortenUrl(url) {
        if (!url || typeof url !== 'string' || !/^https?:\/\//i.test(url)) throw new Error(`[MZR API - UNSHORTEN] The 'url' parameter is missing or invalid (must start with http:// or https://). Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/unshorten', { params: { url } });
    }

    async colorInfo(hex) {
        if (!hex || typeof hex !== 'string') throw new Error(`[MZR API - COLOR] The 'hex' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/color', { params: { hex } });
    }

    async textStats(text) {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - TEXTSTATS] The 'text' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('post', '/textstats', { data: { text } });
    }

    async fakeUser(count = 1) {
        return this._request('get', '/fakeuser', { params: { count } });
    }

    async slugify(text) {
        if (!text || typeof text !== 'string') throw new Error(`[MZR API - SLUGIFY] The 'text' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/slugify', { params: { text } });
    }

    async validateIban(iban) {
        if (!iban || typeof iban !== 'string') throw new Error(`[MZR API - IBAN] The 'iban' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/iban', { params: { iban } });
    }

    async validateTckn(no) {
        if (!no || typeof no !== 'string') throw new Error(`[MZR API - TCKN] The 'no' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/tckn', { params: { no } });
    }

    async discordInvite(code) {
        if (!code || typeof code !== 'string') throw new Error(`[MZR API - DISCORDINVITE] The 'code' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/discordInvite', { params: { code } });
    }

    async robloxUser(username) {
        if (!username || typeof username !== 'string') throw new Error(`[MZR API - ROBLOX] The 'username' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/roblox', { params: { username } });
    }

    async lyrics(song) {
        if (!song || typeof song !== 'string') throw new Error(`[MZR API - LYRICS] The 'song' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/lyrics', { params: { song } });
    }

    async akaryakit(il) {
        const params = il ? { il } : {};

        return this._request('get', '/akaryakit', { params });
    }

    async mesafe(from, to) {
        if (!from || typeof from !== 'string') throw new Error(`[MZR API - MESAFE] The 'from' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!to || typeof to !== 'string') throw new Error(`[MZR API - MESAFE] The 'to' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/mesafe', { params: { from, to } });
    }

    async yemekTarifi(query) {
        const params = query ? { query } : {};

        return this._request('get', '/yemekTarifi', { params });
    }

    async countries(options = {}) {
        const params = {};
        if (options.search) params.search = options.search;
        if (options.code) params.code = options.code;

        return this._request('get', '/countries', { params });
    }

    async historicalExchange(date, from = 'USD', to = 'TRY', amount = 1) {
        if (!date || typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`[MZR API - HISTORICALEXCHANGE] The 'date' parameter must be in YYYY-MM-DD format. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/historicalExchange', { params: { date, from, to, amount } });
    }

    async txidCheck(network, hash) {
        if (!network || !['trc20', 'erc20'].includes(String(network).toLowerCase())) throw new Error(`[MZR API - TXID] The 'network' parameter must be 'trc20' or 'erc20'. Need help? Go to ${WEBSITE} and read what is written.`);
        if (!hash || typeof hash !== 'string') throw new Error(`[MZR API - TXID] The 'hash' parameter is missing. Need help? Go to ${WEBSITE} and read what is written.`);

        return this._request('get', '/txid', { params: { network: String(network).toLowerCase(), hash } });
    }

    async airports(options = {}) {
        const params = {};

        if (options.query) params.query = options.query;
        if (options.country) params.country = options.country;
        if (options.limit !== undefined) params.limit = options.limit;

        return this._request('get', '/airports', { params });
    }

    async turkiyeProvinces(search) {
        const params = search ? { search } : {};

        return this._request('get', '/turkiye', { params });
    }
}

module.exports = { Api };