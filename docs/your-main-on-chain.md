---
sidebar_position: 6
title: Your $MAIN on-chain
description: Claim earned $MAIN from the Vault, check a pending claim and verify the official World Chain addresses.
---

import CopyValue from '@site/src/components/CopyValue';

# Your $MAIN on-chain

Claiming moves earned $MAIN from Main's World to your World Money wallet on
World Chain. You can keep it there. Selling it or withdrawing local currency
takes separate steps and may be unavailable where you live.

Once issued, the transfer is public and permanent. You can't deposit the
tokens back into your in-app balance. [Check the official addresses](#official-addresses)
before using another app.

## How to claim

1. Open Main's World in [World Money](/how-it-works/signing-in) on your phone.
   In **Backstage**, find **Your Energy** and choose **The Vault**.
2. If prompted, choose **Unlock the Vault**. You need Orb verification on the
   wallet you signed in with. If the check fails, confirm your verification in
   World Money and reopen the Vault.
3. Choose a whole amount of at least 1 earned $MAIN. **Max** selects all
   available whole units. If you have 2.5 $MAIN and claim 2, you keep 0.5 in
   the app. [Energy credits](/the-economy#two-balances) stay in the app.
4. Choose **Claim to Wallet**. Each unit you claim becomes one $MAIN in your
   own wallet. Main's World charges no claim fee. You never need to enter a
   destination address to claim.

## Finding your balance

If your in-app balance went down, reopen **The Vault** and check the
**Claim Log** before submitting another claim.

- **Queued** means the amount has left your in-app balance and is waiting
  to be issued. While it's queued, you can tap the **×** beside the claim
  to cancel it.
- **Cancelled** means that amount went back to your earned balance.
- **Minted** means the Vault has marked the claim as sent. You can no
  longer cancel it. World Chain may still be confirming the transaction.
  If **Minted** has a link, tap it to check the status on Worldscan, a
  public record of activity on World Chain.

A wallet can take time to show a new token or label it unrecognized.
If there's no transaction link, search for your own wallet address on
[Worldscan](https://worldscan.org) and compare the token's contract address
with the [official $MAIN contract](#official-addresses).

If the transaction failed or you can't account for a claim, contact
[Main's World support](mailto:hello@mains.world) with the date, amount and
status. Never send your recovery phrase.

## Can I turn $MAIN into cash?

Main's World doesn't buy back $MAIN or offer bank withdrawals. A **swap**
trades $MAIN for another token. A **withdrawal** to a bank requires a
provider that accepts the asset on that network and serves your account.
Check [country availability](/country-availability) first.

## Swapping $MAIN

The [Uniswap pool on World Chain](https://app.uniswap.org/explore/pools/worldchain/0x3bdd52d0f613331250ebedc80746b9f42fe45e0551805443cb487efeace0c45f)
pairs $MAIN with bridged USD Coin (USDC.e). Uniswap displays it as **USDC**.
Check both contracts below. Another token with the same name can have a
different address.

A pool holds tokens available for trades. When it has little to offer, even
a small trade can change the price sharply. This is called **price impact**.
A displayed price doesn't guarantee you can sell your balance. Check the
minimum you'll receive, fees and price impact before confirming. You can
lose money.

## Sending $MAIN

**Never send funds to a token contract or pool ID.** Use the recipient's
wallet or deposit address.

- Confirm the recipient accepts **$MAIN on World Chain**. For an exchange,
  check that its deposit screen explicitly lists both. If either is missing
  or unclear, stop. The same check applies to USDC.e.
- Check the address, network and any deposit minimum. Send a small test
  amount that meets the minimum and confirm it arrived before sending more.
- Sending the wrong asset or using the wrong address or network can lead
  to permanent loss.

## Official addresses

Use **World Chain** (network ID **480**). A contract address identifies a
token. Compare the entire value, even when a wallet shows a familiar symbol.

<CopyValue label="$MAIN contract" value="0xe734c938260e5E96088EE36110b0dFf1AeFF528e" />

[$MAIN on Worldscan](https://worldscan.org/token/0xe734c938260e5E96088EE36110b0dFf1AeFF528e) · 18 decimal places

<CopyValue label="Bridged USDC (USDC.e) contract" value="0x79A02482A880bCE3F13e09Da970dC34db4CD24d1" />

[USDC.e on Worldscan](https://worldscan.org/token/0x79A02482A880bCE3F13e09Da970dC34db4CD24d1) · 6 decimal places

## Privacy

Main's World uses a pseudonym. Anyone who connects your wallet address to
you can see its public balances and transactions. Deleting an account
can't remove a blockchain record. Avoid posting your address or transaction
link in public support threads.

## Safety checklist

- Keep your recovery phrase private. Nobody needs it to help with a claim.
- Ignore unsolicited offers to help you verify, claim or trade.
- Verify the exact asset, network and recipient before sending anything.

## External wallets

If your wallet needs manual network settings, use **World Chain**, chain
ID **480**, currency symbol **ETH** (ether) and [Worldscan](https://worldscan.org)
as the block explorer. The remote procedure call (RPC) endpoint lets your
wallet connect to the network.

<CopyValue label="Public RPC endpoint" value="https://worldchain-mainnet.g.alchemy.com/public" />

Import the [official contract](#official-addresses) to display the balance
at that wallet address. Importing a token doesn't move funds between wallets.
Sending or trading from an external wallet may require ETH on World Chain
for network fees, also called gas.

## Providing liquidity

The [Uniswap v4 pool](https://app.uniswap.org/explore/pools/worldchain/0x3bdd52d0f613331250ebedc80746b9f42fe45e0551805443cb487efeace0c45f)
uses a **0.0375%** swap fee. Some services round this figure. Use the pool
identifier to check that you're looking at the same market.

<CopyValue label="Uniswap v4 pool ID" value="0x3bdd52d0f613331250ebedc80746b9f42fe45e0551805443cb487efeace0c45f" />

Supplying tokens to a pool can earn a share of trading fees. Earnings
depend on trading volume and your share of active liquidity. A position
[outside its price range](https://support.uniswap.org/hc/en-us/articles/32514988932877-What-does-out-of-range-liquidity-mean)
earns no fees. Price changes can leave you with less value than holding
the two tokens separately, a risk called impermanent loss.

Main's World doesn't sell $MAIN or mint it to fund liquidity. Third-party
services set their own terms. This guide is for information only and does
not provide financial advice.
