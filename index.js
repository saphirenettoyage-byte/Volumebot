import 'dotenv/config'
import { Telegraf, Markup } from 'telegraf'

const bot = new Telegraf(process.env.BOT_TOKEN)
const OWNER_WALLET = process.env.OWNER_WALLET

// 🏁 MAIN MENU
bot.start((ctx) => {
  ctx.reply(
    `👋 Welcome to *Volume Bot Store!*\n\n` +
    `🚀 Choose an option below to get started:`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('📊 Volume Boost', 'volume_menu')],
        [Markup.button.callback('🔥 Trending', 'trending')],
        [Markup.button.callback('💻 Buy the Full Bot – 1 SOL', 'buy_fullbot')]
      ])
    }
  )
})

// 📊 VOLUME BOOST MENU
bot.action('volume_menu', async (ctx) => {
  await ctx.editMessageText(
    `📈 *Choose your Volume Boost package:*\n\n` +
    `• 25K Boost → 0.3 SOL\n` +
    `• 50K Boost → 0.5 SOL\n` +
    `• 100K Boost → 0.6 SOL\n` +
    `• 250K Boost → 1 SOL\n` +
    `• 1M Boost → 1.5 SOL\n\n` +
    `Select one below 👇`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('25K - 0.3 SOL', 'buy_25k')],
        [Markup.button.callback('50K - 0.5 SOL', 'buy_50k')],
        [Markup.button.callback('100K - 0.6 SOL', 'buy_100k')],
        [Markup.button.callback('250K - 1 SOL', 'buy_250k')],
        [Markup.button.callback('1M - 1.5 SOL', 'buy_1m')],
        [Markup.button.callback('⬅️ Back', 'home')]
      ])
    }
  )
})

// 🔥 TRENDING OPTION
bot.action('trending', async (ctx) => {
  await ctx.editMessageText(
    `🔥 *Trending Boost Selected*\n\n` +
    `Price: *1 SOL*\n\n` +
    `Send payment to:\n\`${OWNER_WALLET}\`\n\n` +
    `➡️ After payment, press the yellow button below to confirm.`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('🟡 Confirm Payment (1 SOL)', 'confirm_trending')],
        [Markup.button.callback('⬅️ Back', 'home')]
      ])
    }
  )
})

// 💻 BUY FULL BOT OPTION
bot.action('buy_fullbot', async (ctx) => {
  await ctx.editMessageText(
    `💻 *Buy the Full Volume Bot*\n\n` +
    `Price: *1 SOL*\n\n` +
    `Send *1 SOL* to:\n\`${OWNER_WALLET}\`\n\n` +
    `After payment, click the yellow button below to confirm your purchase.`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('🟡 Confirm Payment (1 SOL)', 'confirm_fullbot')],
        [Markup.button.callback('⬅️ Back', 'home')]
      ])
    }
  )
})

// 📦 BOOST OPTIONS
const options = {
  'buy_25k': { name: '25K Volume Boost', price: 0.3 },
  'buy_50k': { name: '50K Volume Boost', price: 0.5 },
  'buy_100k': { name: '100K Volume Boost', price: 0.6 },
  'buy_250k': { name: '250K Volume Boost', price: 1.0 },
  'buy_1m': { name: '1M Volume Boost', price: 1.5 }
}

for (const [key, { name, price }] of Object.entries(options)) {
  bot.action(key, async (ctx) => {
    await ctx.editMessageText(
      `🛒 *${name}*\n\n` +
      `Price: *${price} SOL*\n\n` +
      `Send payment to:\n\`${OWNER_WALLET}\`\n\n` +
      `After sending *${price} SOL*, click the yellow button below to confirm.`,
      {
        parse_mode: 'Markdown',
        ...Markup.inlineKeyboard([
          [Markup.button.callback(`🟡 Confirm Payment (${price} SOL)`, `confirm_${key}`)],
          [Markup.button.callback('⬅️ Back', 'volume_menu')]
        ])
      }
    )
  })
}

// 🟡 CONFIRMATIONS
for (const [key, { name, price }] of Object.entries(options)) {
  bot.action(`confirm_${key}`, async (ctx) => {
    await ctx.reply(
      `🟡 *Payment Confirmation Pending*\n\n` +
      `Selected: *${name}*\n` +
      `Amount: *${price} SOL*\n\n` +
      `Please send your *transaction hash* (Solscan link or hash code) here.`,
      { parse_mode: 'Markdown' }
    )
  })
}

// 🔥 Confirm Trending
bot.action('confirm_trending', async (ctx) => {
  await ctx.reply(
    `🟡 *Payment Confirmation Pending*\n\n` +
    `Selected: *Trending Boost*\n` +
    `Amount: *1 SOL*\n\n` +
    `Please send your *transaction hash* (Solscan link or hash code) here.`,
    { parse_mode: 'Markdown' }
  )
})

// 💻 Confirm Full Bot
bot.action('confirm_fullbot', async (ctx) => {
  await ctx.reply(
    `🟡 *Payment Confirmation Pending*\n\n` +
    `Selected: *Full Volume Bot*\n` +
    `Amount: *1 SOL*\n\n` +
    `Please send your *transaction hash* (Solscan link or hash code) here.`,
    { parse_mode: 'Markdown' }
  )
})

// 🧾 TRANSACTION HASH
bot.on('text', async (ctx) => {
  const tx = ctx.message.text.trim()
  if (tx.length > 40) {
    await ctx.reply(
      `✅ Transaction received:\n${tx}\n\n` +
      `🟡 Your payment will be verified soon.\nOnce confirmed, your order will be activated.`
    )
  } else {
    await ctx.reply(`Please paste your *Solscan link* or *transaction hash* here.`)
  }
})

// 🏠 BACK TO HOME
bot.action('home', async (ctx) => {
  await ctx.editMessageText(
    `🏠 *Main Menu*\n\nChoose an option below:`,
    {
      parse_mode: 'Markdown',
      ...Markup.inlineKeyboard([
        [Markup.button.callback('📊 Volume Boost', 'volume_menu')],
        [Markup.button.callback('🔥 Trending', 'trending')],
        [Markup.button.callback('💻 Buy the Full Bot – 1 SOL', 'buy_fullbot')]
      ])
    }
  )
})

// 🚀 LAUNCH BOT
bot.launch()
console.log('🤖 Telegram Solana Volume Bot is running.')
