---
sidebar_position: 6
title: Your $MAIN on-chain
description: What happens after you claim $MAIN to your World Chain wallet.
---

# Your $MAIN on-chain

Claiming sends the $MAIN you earned in Main's World to your wallet on World
Chain. Main's World cannot take it back, freeze it, or reverse a transaction.
Blockchain actions are public and irreversible. This page is factual guidance,
not financial advice.

## Official addresses

Check these values before using another app.

| Thing | Value |
| --- | --- |
| Network | World Chain, chain ID **480** |
| $MAIN token contract | `0xe734c938260e5E96088EE36110b0dFf1AeFF528e` |
| $MAIN decimals | 18 |
| Bridged USDC token contract (USDC.e) | `0x79A02482A880bCE3F13e09Da970dC34db4CD24d1` |
| USDC decimals | 6 |
| Block explorer | [worldscan.org](https://worldscan.org/token/0xe734c938260e5E96088EE36110b0dFf1AeFF528e) |
| Public RPC endpoint | `https://worldchain-mainnet.g.alchemy.com/public` |

A block explorer lists public blockchain activity. Anyone can look up an address
and its balance.

## Finding your balance

World Money may show claimed $MAIN in its Wallet tab. A new token can appear as
unrecognized or take time to appear in the list. The blockchain records the balance. Search your wallet address on [worldscan.org](https://worldscan.org)
to check the balance directly.

## Swapping $MAIN

A swap trades one token for another through a liquidity pool. A public MAIN / USDC
pool exists on Uniswap v4 on World Chain:

| Pool detail | Value |
| --- | --- |
| Pair | MAIN / USDC |
| Fee tier | 0.038% |
| Pool ID | `0x3bdd52d0f613331250ebedc80746b9f42fe45e0551805443cb487efeace0c45f` |
| Live stats | [GeckoTerminal](https://www.geckoterminal.com/world-chain/pools/0x3bdd52d0f613331250ebedc80746b9f42fe45e0551805443cb487efeace0c45f) |

When liquidity is low, a modest trade can move the price. This is called
price impact. Read the amount you will receive and the price-impact figure
before confirming. You can lose the money you put in.

Third-party swap apps vary in what they support. Check the network and token
contract before every swap. Main's World doesn't operate those apps.

On Uniswap, open [app.uniswap.org](https://app.uniswap.org), choose World Chain,
and paste the $MAIN contract into the token selector. To turn $MAIN into money
you can spend, you generally swap it for USDC and use an off-ramp available in
your country. See [country availability](/country-availability).

## Sending $MAIN

You can send $MAIN to a World Chain address, including another Main, your own
wallet, or an exchange deposit address.

- Send a tiny test amount to each new address first.
- Confirm that the destination supports World Chain.
- A transfer to the wrong address or network usually cannot be recovered.

## External wallets

To use MetaMask, add World Chain manually:

| Field | Value |
| --- | --- |
| Network name | World Chain |
| RPC URL | `https://worldchain-mainnet.g.alchemy.com/public` |
| Chain ID | `480` |
| Currency symbol | `ETH` |
| Block explorer URL | `https://worldscan.org` |

Then import the $MAIN contract address from the official table. Import the USDC
address too if needed. Never copy token addresses from an unsolicited message.

Transactions use ETH on World Chain for gas. World Money may cover this for you.
An external wallet needs a small ETH balance. You can bridge ETH with
[Superbridge](https://superbridge.app/world-chain) or use an exchange that
supports World Chain withdrawals.

## Privacy

Main's World uses a pseudonym. A claim, like any other transfer on World
Chain, leaves a public record. Anyone who connects your address to you can
see your balances and transactions.

## Providing liquidity

Anyone can add $MAIN and USDC to the Uniswap pool and receive a share of the
0.038% swap fees. More liquidity can reduce price movement for trades.

Adding liquidity has risks beyond holding tokens. As prices move, the pool can
leave you with less value than holding both assets separately. This is called
impermanent loss. Fee income depends on trading volume.
Other pools can be created on Uniswap, which divides available trading activity.

To add liquidity, open [app.uniswap.org](https://app.uniswap.org), choose World
Chain and **Pool**, select $MAIN and USDC, use the addresses above, and choose
the 0.038% fee tier.

Main's World does not mint $MAIN for liquidity and does not sell it. Every token
in the pools was first earned by a Main and claimed. The contract's mint history
is public on the explorer.

## Safety checklist

- Your recovery phrase controls the wallet. Never share it. No legitimate app,
  administrator, or support person asks for it.
- Verify contract addresses from this page or the explorer.
- Test every new destination with a small amount.
- Read price impact before swapping in a small pool.
- Treat unsolicited help with claiming, swapping, or verification as a scam.
  Main's World will not contact you about your tokens.
