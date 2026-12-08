// Type definitions for @coinpaprika/api-nodejs-client
// Project: https://github.com/coinpaprika/coinpaprika-api-nodejs-client

declare namespace CoinpaprikaAPI {
  type Scalar = string | number | boolean
  type QueryValue = Scalar | Scalar[]
  interface QueryParams {
    [key: string]: QueryValue | undefined
  }

  interface FetchResponseLike {
    status?: number
    json(): Promise<any>
  }

  type Fetcher = (url: string, config?: any) => Promise<FetchResponseLike>

  interface RetryOptions {
    /** Max attempts (including the first). Default 3 when `retry` is set. */
    attempts?: number
    /** Base delay in ms; doubled on each subsequent attempt (exponential backoff). Default 300. */
    delay?: number
  }

  interface Options {
    /** API version path segment. Defaults to 'v1'. */
    version?: string
    /** Base URL. Defaults to 'https://api.coinpaprika.com'. Set to 'https://api-pro.coinpaprika.com' for Pro plans, or use `pro: true`. */
    baseUrl?: string
    /** Shortcut for baseUrl = 'https://api-pro.coinpaprika.com'. */
    pro?: boolean
    /** Base fetch config merged into every request (headers, signal, agent, ...). */
    config?: Record<string, any>
    /** Coinpaprika API key. Sent as `Authorization: <key>` (matches Coinpaprika docs — no Bearer prefix). */
    apiKey?: string
    /** Opt-in retry policy; retries on 408/425/429/5xx and network errors. */
    retry?: RetryOptions
    /** Override the underlying fetch implementation. */
    fetcher?: Fetcher
  }

  interface HistoricalParams {
    start: string
    end?: string
    limit?: number
    quote?: string
    interval?: string
  }

  interface OHLCVHistoricalParams {
    coinId: string
    start: string
    end?: string
    quote?: string
  }

  interface OHLCVQueryParams {
    quote?: string
  }

  interface MarketsParams {
    quotes?: string | string[]
  }

  /** Query params for `getCoinsMappings` — pass any subset of other-provider IDs to map. */
  interface MappingsParams {
    coinpaprika?: string
    coinmarketcap?: string
    coingecko?: string
    cryptocompare?: string
    isin?: string
    dti?: string
  }

  interface ChangelogIdsParams {
    /** 1-based page number; 100 records per page. */
    page?: number
  }

  interface TagsParams {
    additional_fields?: string
  }

  interface ExchangesParams {
    quotes?: string | string[]
  }

  interface SearchParams {
    q: string
    c?: string | string[]
    modifier?: string
    limit?: number
  }

  interface PriceConverterParams {
    base_currency_id: string
    quote_currency_id: string
    amount?: number
  }
}

declare class CoinpaprikaAPI {
  constructor (options?: CoinpaprikaAPI.Options)

  /** Return a new client that attaches the given AbortSignal to every request it makes. */
  withSignal (signal: AbortSignal): CoinpaprikaAPI

  getGlobal (): Promise<any>

  getCoins (): Promise<any>
  getCoin (coinId: string, params?: CoinpaprikaAPI.QueryParams): Promise<any>

  getCoinsOHLCVHistorical (params: CoinpaprikaAPI.OHLCVHistoricalParams): Promise<any>
  getCoinsOHLCVLatest (coinId: string, params?: CoinpaprikaAPI.OHLCVQueryParams): Promise<any>
  getCoinsOHLCVToday (coinId: string, params?: CoinpaprikaAPI.OHLCVQueryParams): Promise<any>

  getCoinTwitter (coinId: string): Promise<any>
  getCoinEvents (coinId: string): Promise<any>
  getCoinExchanges (coinId: string): Promise<any>
  getCoinMarkets (coinId: string, params?: CoinpaprikaAPI.MarketsParams): Promise<any>
  getCoinsMappings (params?: CoinpaprikaAPI.MappingsParams): Promise<any>

  /**
   * @deprecated The CoinPaprika API no longer serves GET /v1/people/{id}, so this call fails
   * with a 404. It will be removed in the next major version.
   */
  getPeople (personId: string): Promise<any>

  getTags (params?: CoinpaprikaAPI.TagsParams): Promise<any>
  getTag (tagId: string, params?: CoinpaprikaAPI.TagsParams): Promise<any>

  getExchanges (params?: CoinpaprikaAPI.ExchangesParams): Promise<any>
  getExchange (exchangeId: string, params?: CoinpaprikaAPI.ExchangesParams): Promise<any>
  getExchangeMarkets (exchangeId: string, params?: CoinpaprikaAPI.ExchangesParams): Promise<any>

  search (params: CoinpaprikaAPI.SearchParams): Promise<any>
  priceConverter (params: CoinpaprikaAPI.PriceConverterParams): Promise<any>

  getPlatforms (): Promise<any>
  getContracts (platformId: string): Promise<any>
  getTickerByContract (platformId: string, contractAddress: string): Promise<any>
  getHistoricalByContract (platformId: string, contractAddress: string, params?: CoinpaprikaAPI.HistoricalParams): Promise<any>

  getKeyInfo (): Promise<any>
  getChangelogIds (params?: CoinpaprikaAPI.ChangelogIdsParams): Promise<any>
}

export = CoinpaprikaAPI
