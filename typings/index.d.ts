export const version: string;

export interface ApiOptions {
    timeout?: number;
    baseURL?: string;
    concurrency?: number;
}

export type HashAlgorithm = 'md5' | 'sha1' | 'sha256' | 'sha512';

export interface PasswordOptions {
    length?: number;
    numbers?: boolean;
    uppercase?: boolean;
    symbols?: boolean;
}

export type FunType =
    | 'wasted' | 'rip' | 'jail' | 'wanted' | 'trash' | 'del' | 'delete' | 'gay'
    | 'beautiful' | 'affect' | 'bnw' | 'bolsonaro' | 'circle' | 'comunism'
    | 'dither' | 'facepalm' | 'invert' | 'pixelate' | 'sepia' | 'triggered'
    | 'blur' | 'brightness' | 'color' | 'colorfy' | 'rotate' | 'threshold'
    | 'batslap' | 'kiss' | 'spank' | 'fuse';

export interface FunOptions {
    image2?: string;
    level?: number;
    amount?: number;
    angle?: number;
    color?: string;
    hex?: string;
}

export type HaberKategori =
    | 'son-dakika' | 'ekonomi' | 'guncel' | 'dunya' | 'spor' | 'politika'
    | 'magazin' | 'teknoloji' | 'saglik' | 'otomobil' | 'kultur-sanat';

interface ProxyCheck {
    working: boolean;
    ip: string;
    port: number;
    username: string | null;
    password: string | null;
    protocols: string[];
    latency: number;
    country: string;
    countryEmoji: string | null;
}

interface RateLimitCheck {
    stats: {
        rateLimitedProxies: number;
        notWorkingProxies: number;
        workingProxies: number;
    };
    rateLimitedProxies: string[];
    notWorkingProxies: string[];
    workingProxies: string[];
}

export class Api {
    /**
     * MZR Api Setup
     * @example
     * const { Api } = require('mzr-api');
     * 
     * const mzrapi = new Api('YOUR_API_KEY');
     * @param {string} apiKey - The api key you created from mzrdev.com
     */
    constructor(apiKey: string, options?: ApiOptions);

    /**
     * Only this Country: Turkiye
     * Fetch gold prices data.
     * @example await mzrapi.altin();
     * @return {Promise<Object>} Gold Price Data
     * @async
     */
    altin(): Promise<Object>;

    /**
     * Fetch cryptocurrency prices.
     * @example await mzrapi.crypto(['BTC', 'ETH'], ['USD', 'EUR', 'TRY']);
     * @param {string[]} coins - List of cryptocurrency symbols.
     * @param {string[]} currencies - List of currency symbols.
     * @return {Promise<Object>} Cryptocurrency price data
     * @async
     */
    crypto(coins?: string[], currencies?: string[]): Promise<Object>;

    /**
     * Only this Country: Turkiye
     * Fetch earthquake data.
     * @example await mzrapi.depremler(2);
     * @param {number} limit - Number of earthquake data to fetch (max 500).
     * @return {Promise<Object>} Earthquake data
     * @async
     */
    depremler(limit?: number): Promise<Object>;

    /**
     * Only this Country: Turkiye
     * Fetch currency exchange rates.
     * @example await mzrapi.doviz();
     * @return {Promise<Object>} Currency exchange rate data
     * @async
     */
    doviz(): Promise<Object>;

    /**
     * Generate a fun image.
     * @example await mzrapi.fun('wasted', 'image_url.png');
     * @param {string} type - Type of fun image.
     * @param {string} image - URL of the image.
     * @return {Promise<Uint8Array>} Fun image data
     * @async
     */
    fun(type: FunType, image?: string, options?: FunOptions): Promise<Uint8Array>;

    /**
     * Only this Country: Turkiye
     * Fetch news data.
     * @example await mzrapi.haberler('dunya', 2);
     * @param {string} kategori - News category.
     * @param {number} limit - Number of news articles to fetch (max 20).
     * @return {Promise<Object>} News data
     * @async
     */
    haberler(kategori?: HaberKategori, limit?: number): Promise<Object>;

    /**
     * Fetch Minecraft server data.
     * @example await mzrapi.minecraftServer('mc.hypixel.net');
     * @param {string} ip - IP address of the Minecraft server.
     * @param {number} [port=25565] - Port of the Minecraft server.
     * @return {Promise<Object>} Minecraft server data
     * @async
     */
    minecraftServer(ip: string, port?: number): Promise<Object>;

    /**
     * Only this Country: Turkiye
     * Fetch prayer times.
     * @example await mzrapi.namazVakitleri('İstanbul', 'Esenyurt');
     * @param {string} il - Province name.
     * @param {string} ilce - District name.
     * @return {Promise<Object>} Prayer times data
     * @async
     */
    namazVakitleri(il: string, ilce?: string): Promise<Object>;

    /**
     * Fetch Steam game data.
     * @example await mzrapi.steam('ETS 2');
     * @param {string} game - Name of the game.
     * @return {Promise<Object>} Steam game data
     * @async
     */
    steam(game: string): Promise<Object>;

    /**
     * Translate text.
     * @example await mzrapi.translate('Hello! How are you', 'tr');
     * @param {string} message - Text to be translated.
     * @param {string} to - Target language code.
     * @param {boolean} [autoCorrect=false] - Enable auto-correct.
     * @return {Promise<Object>} Translated text data
     * @async
     */
    translate(message: string, to: string, autoCorrect?: boolean): Promise<Object>;

    /**
     * Fetch Discord user data.
     * @example await mzrapi.users('701518625760346172');
     * @param {string} id - Discord user ID.
     * @return {Promise<Object>} Discord user data
     * @async
     */
    users(id: string): Promise<Object>;

    /**
     * Fetch Wikipedia data.
     * @example await mzrapi.wikipedia('Yusuf Dikeç');
     * @param {string} search - Search term.
     * @return {Promise<Object>} Wikipedia data
     * @async
     */
    wikipedia(search: string): Promise<Object>;

    /**
     * Check proxy status.
     * @example await mzrapi.proxyCheck(['username:password@ip:port', 'username2:password2@ip2:port2']);
     * @param {string[]} proxies - Array of proxy addresses.
     * @return {Promise<ProxyCheck[]>} Proxy check results
     * @async
     */
    proxyCheck(proxies: string[]): Promise<ProxyCheck[]>;

    /**
     * Check rate limit status for proxies.
     * @example await mzrapi.rateLimitCheck(['username:password@ip:port', 'username2:password2@ip2:port2'], 'https://example.com');
     * @param {string[]} proxies - Array of proxy addresses.
     * @param {string} url - URL to check rate limits against.
     * @return {Promise<RateLimitCheck>} Rate limit check results
     * @async
     */
    rateLimitCheck(proxies: string[], url: string): Promise<RateLimitCheck>;

    /** Fetch weather data for a city. */
    weather(city: string): Promise<Object>;

    /** Fetch DNS records for a domain. */
    dnsLookup(domain: string): Promise<Object[]>;

    /** Fetch IP geolocation and network info. */
    ipLookup(address: string): Promise<Object>;

    /** Fetch WHOIS info for a domain. */
    whois(domain: string): Promise<Object>;

    /** Fetch YouTube channel details and recent videos. */
    ytChannel(id: string): Promise<Object>;

    /** Convert an amount between currencies. */
    convertCurrency(from: string, to: string, amount: number): Promise<Object>;

    /** Fetch latest daily close price for a stock symbol. */
    stockPrice(symbol: string): Promise<Object>;

    /** Calculate Simple Moving Average (SMA) for a stock symbol. */
    calculateSMA(symbol: string, period: number): Promise<Object>;

    /** Search and fetch stock price by company name. */
    stock(company: string, currency?: string): Promise<Object>;

    /** Encode plain text to Base64. */
    encodeBase64(text: string): Promise<{ encodedText: string }>;

    /** Decode Base64 text to UTF-8. */
    decodeBase64(encodedText: string): Promise<{ decodedText: string }>;

    /** Generate a random UUID v4. */
    generateUUID(): Promise<{ uuid: string }>;

    /** Fetch a random quote (optionally filtered by language). */
    quotesRandom(language?: string): Promise<Object>;

    /** Fetch quotes by author. */
    quotesAuthor(author: string, lang?: string): Promise<Object>;

    /** Fetch available quote categories and counts. */
    quotesCategories(): Promise<Object>;

    /** Compare similarity between two strings. */
    textSimilarity(text1: string, text2: string): Promise<{ similarity: number }>;

    /** Detect the language of a text. */
    languageDetection(text: string): Promise<Object>;

    /** Summarize a text given a title and body. */
    textSummarization(title: string, text: string): Promise<Object>;

    /** Fetch public GitHub user profile and recent repositories. */
    githubUser(username: string): Promise<Object>;

    /** Fetch npm package metadata and latest version details. */
    npmPackage(packageName: string): Promise<Object>;

    /** Extract OpenGraph and meta tags from a URL. */
    ogMeta(url: string): Promise<Object>;

    /** Inspect SSL/TLS certificate details for a domain. */
    sslCheck(domain: string): Promise<Object>;

    /** Compute a cryptographic hash of a string. */
    hash(text: string, algorithm?: HashAlgorithm): Promise<{ algorithm: string; hash: string }>;

    /** Generate a cryptographically secure random password. */
    generatePassword(options?: PasswordOptions): Promise<{ password: string; length: number; options: Required<PasswordOptions> }>;

    /** Fetch official public holidays for a year and country code. */
    publicHolidays(year?: number, country?: string): Promise<Object>;

    /** Decode a JWT token header, payload, and expiration state. */
    jwtDecode(token: string): Promise<Object>;

    /** Check HTTP reachability, status code, and response time of a URL. */
    httpCheck(url: string): Promise<Object>;

    /** Redact emails, phone numbers, IPs, cards, and tokens from text. */
    redactPII(text: string): Promise<Object>;

    /** Fetch a webpage and convert its main content to Markdown. */
    pageToMarkdown(url: string): Promise<Object>;

    /** Compare two texts line by line and return diff stats and changes. */
    textDiff(text1: string, text2: string): Promise<Object>;

    /** Validate, pretty-print, and minify a JSON string or object. */
    jsonFormat(json: string | Object, indent?: number): Promise<Object>;

    /** Return caller public IP and request metadata. */
    myIp(): Promise<Object>;

    /** Fetch structured RDAP registration data for a domain. */
    rdapLookup(domain: string): Promise<Object>;

    /** Generate a PNG QR code image buffer for text or a URL. */
    qrCode(text: string, size?: number): Promise<Uint8Array>;

    /** Resolve final destination URL after following redirects. */
    unshortenUrl(url: string): Promise<Object>;

    /** Convert HEX color to RGB, HSL, contrast text, and complementary color. */
    colorInfo(hex: string): Promise<Object>;

    /** Calculate character, word, sentence, paragraph counts and reading time. */
    textStats(text: string): Promise<Object>;

    /** Generate realistic mock user profile(s) for testing. */
    fakeUser(count?: number): Promise<Object>;

    /** Convert text into a clean, Turkish-aware URL slug. */
    slugify(text: string): Promise<{ original: string; slug: string }>;

    /** Validate an IBAN (mod-97) and resolve Turkish bank name. */
    validateIban(iban: string): Promise<Object>;

    /** Validate a Turkish Republic ID (TCKN) checksum. */
    validateTckn(no: string): Promise<{ tckn: string; valid: boolean }>;

    /** Fetch Discord server/invite info by invite code or URL. */
    discordInvite(code: string): Promise<Object>;

    /** Fetch public Roblox user profile, followers, and avatar. */
    robloxUser(username: string): Promise<Object>;

    /** Search plain and synced lyrics for a song. */
    lyrics(song: string): Promise<Object>;

    /** Fetch fuel prices in Turkey (optionally filtered by city). */
    akaryakit(il?: string): Promise<Object>;

    /** Calculate distance in km between two cities/locations. */
    mesafe(from: string, to: string): Promise<Object>;

    /** Search recipes or fetch a random recipe. */
    yemekTarifi(query?: string): Promise<Object>;

    /** Fetch country list with phone codes, currencies, languages, and capitals. */
    countries(options?: { search?: string; code?: string }): Promise<Object>;

    /** Fetch historical exchange rates for a given YYYY-MM-DD date. */
    historicalExchange(date: string, from?: string, to?: string, amount?: number): Promise<Object>;

    /** Check TRC20 or ERC20 transaction status and details by TXID hash. */
    txidCheck(network: 'trc20' | 'erc20', hash: string): Promise<Object>;

    /** Search airports worldwide by name, city, country code, IATA, or ICAO. */
    airports(options?: { query?: string; country?: string; limit?: number }): Promise<Object>;

    /** List or search Turkish provinces (il) and IDs. */
    turkiyeProvinces(search?: string): Promise<Object>;
}