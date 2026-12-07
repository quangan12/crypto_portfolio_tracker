# Crypto Portfolio Tracker

Calculate estimated portfolio value using CoinGecko's simple price endpoint.

## Input
Edit `data/holdings.json`:
```json
[{"id":"bitcoin","symbol":"BTC","amount":0.01},{"id":"ethereum","symbol":"ETH","amount":0.2}]
```
Run `npm start -- value`. CoinGecko rate limits and API availability apply. Values are estimates, not exchange execution prices.
